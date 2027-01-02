/* Cover: a black box falls, its lid bursts open, and the orange dot jumps out to become the dot of the i. */
import { createCoverSound } from './cover-sound.js';

const $=id=>document.getElementById(id),{PI,sin,cos,min,max,abs,hypot,atan2,sqrt}=Math;
const clamp=v=>min(1,max(0,v)),mix=(a,b,k)=>a+(b-a)*k,out=k=>1-(1-k)**3;
const still=e=>{console.warn('still version:',e);$('page').classList.remove('wait','three')};

/* Loads the 3D libraries and returns { play, rest, stop, relabel }. Without WebGL it shows the still drawing. */
const idle={play(){},rest(){},stop(){},relabel(){}};
/* `rested(played)` is called when the picture has come to rest, `moving()` when it starts */
export async function createCover({rested=()=>{},moving=()=>{},atCover=()=>true}={}){
let THREE,CANNON;
try{[THREE,CANNON]=await Promise.all([
  import('../vendor/three.module.min.js'),
  import('../vendor/cannon-es.js'),
  Promise.race([Promise.all([document.fonts.load('600 20px "Open Sans"'),document.documentElement.lang.startsWith('zh')&&document.fonts.load('600 20px "Noto Sans SC Site"',$('h1').textContent)]).then(()=>document.fonts.ready),new Promise(r=>setTimeout(r,1500))])])}
catch(e){still(e);rested();return idle}

/* ───────── What to tune ───────── */
const G=45;                 // gravity, in box widths per second²; the box, the dot and the sparks all use it
const BOX={bounce:.38,grip:.6,mass:1};
const DROP={at:.15,height:10,speed:6};
const DOT={bounce:.5,flight:[.62,.66]};        // seconds in the air: desktop, phone. Longer = higher arc
const TRAIL={head:9,tail:1,color:'#e8662f',fade:.6,rest:.15}; // px, px, colour, seconds after the dot settles, opacity it keeps
const WORDS={fade:.8,step:.055,rise:.1,intro:1.05,more:1.7}; // after the dot lands: seconds per letter, delay per letter outwards, em; then start of intro, "check it out"
const LID={kick:19,stop:112,rest:20.5};        // rad/s, degrees, degrees (rest = Figma drawing)
const RATTLE=[[1.66,2.2,2],[1.84,2.7,-2.6],[2.03,3.2,2.8]]; // time, hop speed, tilt speed
const POP=2.3,LEN=5.7,DT=1/240,N=Math.round(LEN/DT);
const FALLS=[99,355,21,162,143],NEAR=[250,6,83];             // starting throws; each replay uses the next one. NEAR: steeper falls for narrow screens
/* ──────────────────────────────── */

/* World: X runs down-right, Y up-right, Z up; 1 unit = 1 Figma px along the axes / ISO. Camera is isometric. */
const S=82.64,H=77.95,ISO=sqrt(2/3),PX=1/ISO;
const random=seed=>()=>(seed=seed*16807%2147483647)/2147483647;

/* A damped spring, stepped with the rest; kick() adds speed */
const spring=(hz,damp)=>{const k=(2*PI*hz)**2;let x=0,v=0;return{kick:a=>v+=a,step:()=>{v+=(-k*x-damp*v)*DT;x+=v*DT;return x}}};

/* Lid: a hinged plate with gravity, a hard stop at the back and a soft support where it rests */
const simLid=()=>{
  const d=PI/180,rest=LID.rest*d,stop=LID.stop*d,a=new Float32Array(N+1);let th=0,w=0,hit=0;
  for(let n=0;n<=N;n++){const t=n*DT;
    if(t>=POP){if(!w&&!th)w=LID.kick;
      w+=(-1.5*G*cos(th)*clamp((th-rest)/.35)-150*(th-rest)*(th<1?1:.15)-4.2*w)*DT;th+=w*DT;
      if(th>stop){th=stop;if(!hit)hit=t;w*=-.4}
      if(th<.03&&w<0){th=.03;w*=-.45}}
    a[n]=th}
  return{a,hit}};

/* The physics run: rigid box and sparks in cannon-es, recorded step by step.
   The ground is flat and the body is a cube, so the finished run can be turned and shifted
   as a whole, and the logo put on whichever side ends up in front. That is how every
   honest fall still ends exactly on the drawn position. */
const simulate=(seed,lid)=>{
  const rnd=random(seed*7919+13),world=new CANNON.World({gravity:new CANNON.Vec3(0,0,-G)});
  world.solver.iterations=20;world.defaultContactMaterial.contactEquationStiffness=5e6;world.defaultContactMaterial.contactEquationRelaxation=3;
  const mBox=new CANNON.Material(),mFloor=new CANNON.Material(),mBit=new CANNON.Material();
  world.addContactMaterial(new CANNON.ContactMaterial(mBox,mFloor,{restitution:BOX.bounce,friction:BOX.grip,contactEquationStiffness:5e6,contactEquationRelaxation:3}));
  world.addContactMaterial(new CANNON.ContactMaterial(mBit,mFloor,{restitution:.5,friction:.3}));
  world.addBody(new CANNON.Body({type:CANNON.Body.STATIC,material:mFloor,shape:new CANNON.Plane(),collisionFilterGroup:1,collisionFilterMask:6}));
  const b=new CANNON.Body({mass:BOX.mass,material:mBox,shape:new CANNON.Box(new CANNON.Vec3(.5,.5,.5)),collisionFilterGroup:2,collisionFilterMask:1,linearDamping:.02,angularDamping:.12});
  b.position.set(0,0,DROP.height);b.velocity.set(3+rnd()*2.5,0,-DROP.speed);
  b.quaternion.setFromEuler(rnd()*6.28,rnd()*6.28,rnd()*6.28);
  b.angularVelocity.set((rnd()-.5)*6,5+rnd()*7,(rnd()-.5)*6);
  world.addBody(b);
  const box=new Float32Array((N+1)*7),bits=[],hits=[];let kicks=RATTLE.slice(),kicked=0,popped=0,last=-1;
  const throwBits=(count,t,at,make)=>{for(let i=0;i<count;i++){const r=.022+rnd()*.03,c=new CANNON.Body({mass:.01,material:mBit,shape:new CANNON.Sphere(r),collisionFilterGroup:4,collisionFilterMask:1,angularDamping:.5,linearDamping:.05});
    const {p,v,col}=make(i,at);c.position.set(...p);c.velocity.set(...v);world.addBody(c);bits.push({body:c,r,col,t0:t,path:[]})}};
  const start=Math.round(DROP.at/DT);
  for(let n=0;n<=N;n++){const t=n*DT;
    if(n>=start){
      if(kicks.length&&t>=kicks[0][0]){const [,v,w]=kicks.shift();b.velocity.z+=v;b.angularVelocity.x+=w;b.angularVelocity.y-=w*.7}
      if(!popped&&t>=POP+.02){popped=1;const o=b.position.vadd(new CANNON.Vec3(0,0,.35));
        throwBits(18,t,o,(i,o)=>{const a=rnd()*6.28,s=1+rnd()*4;return{p:[o.x+cos(a)*.2,o.y+sin(a)*.2,o.z],v:[cos(a)*s,sin(a)*s,6+rnd()*6.5],col:['#e05b32','#e87330','#f69922','#ffad49'][i%4]}})}
      if(!kicked&&lid.hit&&t>=lid.hit){kicked=1;b.velocity.z+=4.6;b.angularVelocity.x+=1.8;b.angularVelocity.y-=1.8}
      const vz=b.velocity.z;world.step(DT);
      const dv=b.velocity.z-vz+G*DT;
      if(dv>1.2){ // a collision: remember how hard it was
        const h=hits[hits.length-1];
        if(h&&t-h.t<.03)h.v+=dv;else hits.push({t,v:dv});
        if(t<1.2&&dv>5&&t-last>.1){last=t;throwBits(min(10,dv*.5|0),t,b.position,(i,o)=>{const a=rnd()*6.28,s=2+rnd()*dv*.3;return{p:[o.x+cos(a)*.6,o.y+sin(a)*.6,.06],v:[cos(a)*s,sin(a)*s,1.5+rnd()*dv*.34],col:i%3?'#2a2a2a':'#a5a5a5'}})}}
      for(const c of bits)c.path.push(c.body.position.x,c.body.position.y,c.body.position.z);
    }
    box.set([b.position.x,b.position.y,b.position.z,b.quaternion.x,b.quaternion.y,b.quaternion.z,b.quaternion.w],n*7)}
  /* turn + shift so the last pose is the drawn one, arriving from the left */
  const q=b.quaternion,axes=[[1,0,0],[0,1,0],[0,0,1]].map(v=>q.vmult(new CANNON.Vec3(...v))),side=axes.find(v=>abs(v.z)<.5),from=[b.position.x,b.position.y];
  const yaw=[0,1,2,3].map(k=>-atan2(side.y,side.x)+k*PI/2).sort((p,r)=>{const f=w=>{const x=box[start*7]-from[0],y=box[start*7+1]-from[1];return x*cos(w)-y*sin(w)+x*sin(w)+y*cos(w)};return f(p)-f(r)})[0];
  const c=cos(yaw),s=sin(yaw),place=(x,y)=>[((x-from[0])*c-(y-from[1])*s)*S,((x-from[0])*s+(y-from[1])*c)*S];
  const tq=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),yaw),qq=new THREE.Quaternion(),face=new THREE.Quaternion(q.x,q.y,q.z,q.w).premultiply(tq).invert();
  for(let n=0;n<=N;n++){const o=n*7,[x,y]=place(box[o],box[o+1]);box[o]=x;box[o+1]=y;box[o+2]*=S;qq.fromArray(box,o+3).premultiply(tq).multiply(face).toArray(box,o+3)}
  for(const e of bits){for(let i=0;i<e.path.length;i+=3){const [x,y]=place(e.path[i],e.path[i+1]);e.path[i]=x;e.path[i+1]=y;e.path[i+2]*=S}delete e.body;e.r*=S}
  return{box,bits,hits}};

try{
/* ───────── Scene ───────── */
THREE.ColorManagement.enabled=false;
const renderer=new THREE.WebGLRenderer({canvas:$('gl'),alpha:true,antialias:true});
renderer.outputColorSpace=THREE.LinearSRGBColorSpace;renderer.setClearColor(0,0);
$('page').classList.add('three');
const scene=new THREE.Scene(),cam=new THREE.OrthographicCamera(-1,1,1,-1,1,6000);
cam.up.set(0,0,1);cam.position.set(1,-1,1).multiplyScalar(1500);cam.lookAt(0,0,0);cam.updateMatrixWorld();
const toward=new THREE.Vector3(1,-1,1).normalize();
const paint=(c,side=THREE.FrontSide)=>new THREE.MeshBasicMaterial({color:c,side});
const quad=(pts,mat)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pts.flat(),3));g.setIndex([0,1,2,0,2,3]);const m=new THREE.Mesh(g,mat);m.frustumCulled=false;return m};
const a=S/2,h=H/2;

const boxG=new THREE.Group();boxG.matrixAutoUpdate=false;scene.add(boxG);
const sides=[ // outer faces: normal + corners
  [[1,0,0],[[a,-a,-h],[a,a,-h],[a,a,h],[a,-a,h]]],[[-1,0,0],[[-a,a,-h],[-a,-a,-h],[-a,-a,h],[-a,a,h]]],
  [[0,-1,0],[[-a,-a,-h],[a,-a,-h],[a,-a,h],[-a,-a,h]]],[[0,1,0],[[a,a,-h],[-a,a,-h],[-a,a,h],[a,a,h]]],
  [[0,0,-1],[[-a,a,-h],[a,a,-h],[a,-a,-h],[-a,-a,-h]]]].map(([n,p])=>{const m=quad(p,paint(0));boxG.add(m);return{n:new THREE.Vector3(...n),m}});
const inside=new THREE.Group();boxG.add(inside);
[[63.65,'#d0633e'],[56.28,'#d97941'],[40.16,'#e99d41'],[25.27,'#f3b15c']].forEach(([d,c],i)=>{const e=a-.2-i*.15,z=h-d*PX,m=paint(c);
  inside.add(quad([[-e,-a,z],[-e,a,z],[-e,a,h],[-e,-a,h]],m),quad([[a,e,z],[a,e,h],[-a,e,h],[-a,e,z]],m))});
inside.add(quad([[-a,-a,-h+.3],[a,-a,-h+.3],[a,a,-h+.3],[-a,a,-h+.3]],paint('#d0633e')));
/* logo on the right face: the Figma mark, its strokes 27% thinner (Kevin, 2026-12-30) */
const logo=new THREE.Group();boxG.add(logo);
logo.matrixAutoUpdate=false;logo.matrix.makeBasis(new THREE.Vector3(0,PX,0),new THREE.Vector3(0,0,-PX),new THREE.Vector3(1,0,0)).setPosition(a+.3,-a+6.88*PX,h-4.45*PX);
const k=new THREE.Shape([[0,55.54],[0,0],[13.4,0],[13.4,34.69],[42.5,0],[52.77,8.62],[13.4,55.54]].map(p=>new THREE.Vector2(...p)));
logo.add(new THREE.Mesh(new THREE.ShapeGeometry(k),paint('#fff',THREE.DoubleSide)));
const rings=list=>{const g=new THREE.Group();list.forEach(([r,c],i)=>{const m=new THREE.Mesh(new THREE.CircleGeometry(r,40),paint(c,THREE.DoubleSide));m.position.z=i*.25;g.add(m)});return g};
const eye=rings([[9.45,'#e05b32'],[7.67,'#e87330'],[5.61,'#f69922'],[3.74,'#ffad49']]);eye.position.set(43.32,46.01,.2);logo.add(eye);
/* lid: hinged on the back-left edge, plus its front lip */
const hinge=new THREE.Group();hinge.position.set(-a,0,h);boxG.add(hinge);
const lidTop=quad([[0,-a,0],[S,-a,0],[S,a,0],[0,a,0]],paint('#151515')),lidUnder=quad([[0,a,-.1],[S,a,-.1],[S,-a,-.1],[0,-a,-.1]],paint('#2b170f'));
const lip=quad([[S,-a,-8.87],[S,a,-8.87],[S,a,0],[S,-a,0]],paint(0,THREE.DoubleSide));hinge.add(lidTop,lidUnder,lip);
/* shadow: the box flattened onto the ground along the light, direction measured on the business card */
const shadow=new THREE.Mesh(new THREE.BoxGeometry(S,S,H),paint('#b5b5b5',THREE.DoubleSide));shadow.matrixAutoUpdate=false;shadow.renderOrder=-1;shadow.material.depthWrite=false;shadow.frustumCulled=false;scene.add(shadow);
const flatten=new THREE.Matrix4().set(1,0,-.273,0, 0,1,-.235,0, 0,0,0,-.5, 0,0,0,1);
const paper=new THREE.Color('#f8f8f8'),grey=new THREE.Color('#b5b5b5');
/* dot, line, sparks */
const dot=rings([[5.5,'#e05b32'],[4.5,'#e87330'],[3,'#f69922'],[2,'#ffe7cb']]);scene.add(dot);
const NODES=96,line=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:THREE.DoubleSide}));line.frustumCulled=false;scene.add(line);
line.geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(NODES*6),3));
line.geometry.setAttribute('color',new THREE.BufferAttribute(new Float32Array(NODES*8),4));
line.geometry.setIndex(Array.from({length:NODES-1},(_,i)=>[2*i,2*i+1,2*i+2,2*i+1,2*i+3,2*i+2]).flat());
{const c=new THREE.Color(TRAIL.color),A=line.geometry.attributes.color;for(let i=0;i<2*NODES;i++)A.setXYZW(i,c.r,c.g,c.b,0)}
const ball=new THREE.CircleGeometry(1,18),bitG=new THREE.Group();scene.add(bitG);

/* screen point (Figma px from the ground point under the box) -> world, `near` px towards the viewer */
const right=new THREE.Vector3(1,0,0).applyQuaternion(cam.quaternion),upv=new THREE.Vector3(0,1,0).applyQuaternion(cam.quaternion);
const lift=(x,y,near)=>new THREE.Vector3().addScaledVector(right,x).addScaledVector(upv,-y).addScaledVector(toward,near);

/* ───────── Page: letters and positions ───────── */
const text=$('h1').firstElementChild,letters=[];
const split=()=>{ // one span per letter, keeping the original kerning
  if(letters.length)return;
  const em=parseFloat(getComputedStyle($('h1')).fontSize),x0=text.getBoundingClientRect().left,want=[];
  for(const node of [...text.childNodes])if(node.nodeType===3){
    const xs=[...node.data].map((c,n)=>{const g=document.createRange();g.setStart(node,n);g.setEnd(node,n+1);return g.getBoundingClientRect().left-x0});
    node.replaceWith(...[...node.data].map((c,n)=>{const e=document.createElement('span');e.className='c';e.textContent=c;want.push([e,xs[n]]);return e}))}
  for(const [e,x] of want)e.style.marginLeft=(x-(e.getBoundingClientRect().left-x0))/em+'em';
  letters.push(...text.children)};
let m;
const measure=()=>{
  split();for(const e of letters)e.style.transform='none';
  const P=$('page').getBoundingClientRect(),b=$('box').getBoundingClientRect(),d=$('idot').getBoundingClientRect(),k=b.width/116.87;
  const ox=(b.left-P.left)/k+58.44,oy=(b.top-P.top)/k+97.39; // ground point under the box
  m={x:(d.left+d.width/2-P.left)/k-ox,y:(d.top+d.height/2-P.top)/k-oy,r:d.width/k/11,falls:ox<330?NEAR:FALLS,phone:innerWidth<900};
  renderer.setPixelRatio(2);renderer.setSize(P.width,P.height,false);
  Object.assign(cam,{left:-ox,right:P.width/k-ox,top:oy,bottom:oy-P.height/k});cam.updateProjectionMatrix()};

/* ───────── One take: every motion is simulated once, then played back ───────── */
const lid=simLid();let take;
const record=seed=>{
  const phys=simulate(seed,lid),{hits}=phys,g=G*S*ISO; // the same gravity, seen on screen
  /* dot: a true projectile. Launch speed is solved so it meets the i, then it bounces */
  const T0=POP+.03,F=DOT.flight[+m.phone],P0=m.phone?[22,-34]:[36,-30],vx=(m.x-P0[0])/F,vy=(m.y-P0[1])/F-g*F/2,HIT=T0+F;
  const bounces=[];{let v=(vy+g*F)*DOT.bounce,t=HIT;while(v>28){const d=2*v/g;bounces.push({t,v,d});t+=d;v*=DOT.bounce}bounces.end=t}
  const fly=t=>{const s=t-T0;if(s<F)return[P0[0]+vx*s,P0[1]+vy*s+g*s*s/2,vx,vy+g*s];
    const b=bounces.find(b=>t<b.t+b.d);if(!b)return[m.x,m.y,0,0];const q=t-b.t;return[m.x,m.y-b.v*q+g*q*q/2,0,-b.v+g*q]};
  const first=hits[0],hard=first.v; // the first impact sets the scale for the others
  /* elastic parts, all driven by the recorded collisions */
  const squash=new Float32Array(N+1),press=new Float32Array(N+1),dotS=new Float32Array(N+1);
  const sq=spring(4.2,15),pr=spring(4,13),ds=spring(6,24);
  const events=new Map(),on=(t,f)=>{const n=Math.round(t/DT);(events.get(n)||events.set(n,[]).get(n)).push(f)};
  for(const e of hits)on(e.t,()=>sq.kick(9.5*min(1.1,e.v/hard)));
  on(POP,()=>sq.kick(6));
  on(lid.hit,()=>sq.kick(-7));
  bounces.forEach(b=>on(b.t,()=>{const f=b.v/bounces[0].v;pr.kick(14*f);ds.kick(17*f)}));
  for(let n=0;n<=N;n++){
    for(const f of events.get(n)||[])f();
    squash[n]=sq.step();press[n]=pr.step();dotS[n]=ds.step();}
  /* spark meshes */
  bitG.clear();for(const b of phys.bits){b.mesh=new THREE.Mesh(ball,paint(b.col));b.mesh.quaternion.copy(cam.quaternion);bitG.add(b.mesh)}
  let leave=0;while(fly(T0+leave*F)[1]>-58)leave+=.002; // where the dot clears the opening
  take={...phys,leave,T0,F,HIT,bounces,fly,squash,press,dotS,first}};

/* ───────── Draw the take at time t ───────── */
const V=new THREE.Vector3(),Q=new THREE.Quaternion(),Q2=new THREE.Quaternion(),M=new THREE.Matrix4(),SQ=new THREE.Matrix4(),nrm=new THREE.Vector3(),one=new THREE.Vector3(1,1,1);
const depth=u=>mix(18,150,clamp(u*2));
const render=t=>{
  t=min(t,LEN);const n=min(N,t/DT|0),n2=min(N,n+1),f=clamp(t/DT-n),K=take,S1=(arr)=>mix(arr[n],arr[n2],f);
  /* box */
  const B=K.box,o=n*7,o2=n2*7;
  V.set(mix(B[o],B[o2],f),mix(B[o+1],B[o2+1],f),mix(B[o+2],B[o2+2],f));Q.fromArray(B,o+3).slerp(Q2.fromArray(B,o2+3),f);
  M.compose(V,Q,one).multiply(SQ.makeTranslation(0,0,(H-S)/2)); // the drawn box is a little lower than a cube
  const q=S1(K.squash)*(1-clamp((V.z-S)/S)),z=1-q,xy=1+q*.5;
  SQ.makeScale(xy,xy,z);SQ.elements[12]=V.x*(1-xy);SQ.elements[13]=V.y*(1-xy);
  boxG.matrix.multiplyMatrices(SQ,M);boxG.visible=t>=DROP.at;
  const moving=1-abs(nrm.set(0,0,1).applyQuaternion(Q).z);
  for(const e of sides){nrm.copy(e.n).applyQuaternion(Q);const c=max(max(0,nrm.z)*.082,moving>.002?max(0,-nrm.y)*.05*clamp(moving*6):0);e.m.material.color.setRGB(c,c,c)}
  nrm.set(0,0,1).applyQuaternion(Q);{const c=mix(.03,.082,max(0,nrm.z));lidTop.material.color.setRGB(c,c,c)}
  /* lid; before the pop it only gapes when the box is rattled */
  const rattle=t>RATTLE[0][0]&&t<POP?max(0,V.z-a)*.018:0,th=max(S1(lid.a),rattle),open=clamp(th/(LID.rest*PI/180));
  hinge.rotation.y=-th;lidTop.scale.x=lidUnder.scale.x=1+.1*open;lip.position.x=.1*S*open;lip.scale.z=max(.001,open);inside.visible=th>.008;
  /* shadow */
  const near=clamp(1-(V.z-a)/330);shadow.matrix.multiplyMatrices(flatten,boxG.matrix);shadow.material.color.lerpColors(paper,grey,near*near);shadow.visible=near>0&&t>=DROP.at;
  /* dot */
  const home=t>=K.bounces.end,u=clamp((t-K.T0)/K.F),[x,y,vx,vy]=K.fly(max(t,K.T0));
  dot.visible=t>=K.T0&&!home;$('idot').style.visibility=home?'visible':'hidden';
  if(dot.visible){const sp=hypot(vx,vy),st=1+min(.55,sp/2600)*(u<1?1:.5),sz=mix(1.75,m.r,out(u))+1.4*sin(PI*u),d=S1(K.dotS);
    dot.position.copy(lift(x,y,depth(u)));dot.quaternion.copy(cam.quaternion);
    dot.rotateZ(-atan2(vy,vx)*(sp>1?1:0));dot.scale.set(sz*st*(1-d),sz/st*(1+d*.8),1)}
  /* trail: exactly where the dot has flown. Orange and thick at the dot, thin and clear at the box.
     It stops just short of the i; once the dot has settled it fades, ease-out, to a faint trace (to nothing on phones, as in Figma) */
  const from=K.leave,to=min(u,.955),fade=out(clamp((t-K.bounces.end)/TRAIL.fade));
  line.visible=from<to;line.material.opacity=mix(1,m.phone?0:TRAIL.rest,fade);
  if(line.visible){const A=line.geometry.attributes.position,C=line.geometry.attributes.color,TIP=14,p=[];
    let len=0;for(let i=0;i<NODES;i++){ // the last nodes are packed at the tip to round it
      const k=i<NODES-TIP?.97*i/(NODES-TIP):.97+.03*sin((i-NODES+TIP+1)/TIP*PI/2),v=mix(from,to,k),e=K.fly(K.T0+min(.9999,v)*K.F);
      if(i)len+=hypot(e[0]-p[i-1][0],e[1]-p[i-1][1]);p.push([e[0],e[1],k,len])}
    const px=m.phone?.8:1;
    p.forEach(([X,Y,k,l],i)=>{const a=p[max(0,i-1)],b=p[min(NODES-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],d=hypot(dx,dy)||1;
      let w=mix(TRAIL.tail,TRAIL.head,k**1.2)/2*px;const tip=TRAIL.head/2*px,left=len-l;if(left<tip)w*=sqrt(max(0,1-(1-left/tip)**2));
      const nx=-dy/d*w,ny=dx/d*w;A.setXYZ(2*i,...lift(X+nx,Y+ny,147));A.setXYZ(2*i+1,...lift(X-nx,Y-ny,147));
      C.setW(2*i,k**1.3);C.setW(2*i+1,k**1.3)});A.needsUpdate=C.needsUpdate=true}
  /* sparks and chips */
  for(const b of K.bits){const s=t-b.t0,life=b.t0>POP?1.15:.75,i=(s/DT|0)*3;b.mesh.visible=s>0&&s<life&&i+2<b.path.length;if(b.mesh.visible){b.mesh.position.set(b.path[i],b.path[i+1],b.path[i+2]);b.mesh.scale.setScalar(max(.01,b.r*(1-(s/life)**3)))}}
  /* page */
  /* words: nothing until the dot is in place, then they surface slowly from the i outwards */
  const soft=(at,len)=>{const k=clamp((t-K.HIT-at)/len);return k*k*(3-2*k)};
  letters.forEach((e,i)=>{const d=abs(i-1),k=soft(d*WORDS.step,d?WORDS.fade:WORDS.fade*.45),p=d?0:S1(K.press);
    e.style.opacity=k;e.style.transform=`translateY(${(d?WORDS.rise*(1-k):0).toFixed(4)}em) scale(${1+p*.45},${1-p})`});
  for(const [id,at] of [['p',WORDS.intro],['go',WORDS.more]])$(id).style.opacity=soft(at,WORDS.fade);
  renderer.render(scene,cam)};

/* ───────── Playback ───────── */
const sound=createCoverSound(atCover);
let t=0,last=0,raf=0,rate=1,hold=0,turn=0;
const tick=now=>{let d=min(.05,(now-last)/1000)*rate;last=now;const w=min(hold,d);hold-=w;d-=w;
  for(const [at,len] of [[take.first.t+.02,.045],[take.HIT+.015,.035]])if(t<at&&t+d>=at){d=at-t;hold=len} // a blink of stillness on the hits
  t+=d;sound.tick(t,take.first.t,POP,take.HIT);render(t);
  raf=t<LEN?requestAnimationFrame(tick):0;if(!raf){sound.stop();rested(true)}};
const play=()=>{moving();cancelAnimationFrame(raf);measure();record(m.falls[turn++%m.falls.length]);t=hold=0;render(0);last=performance.now();raf=requestAnimationFrame(tick)};
let wide=0,active=false;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const settle=()=>{sound.stop();cancelAnimationFrame(raf);raf=0;measure();if(!take)record(m.falls[0]);t=LEN;render(t);rested()};
addEventListener('resize',()=>{if(!active)return;measure();if(innerWidth!==wide){wide=innerWidth;record(m.falls[max(0,turn-1)%m.falls.length])}render(t)});
const begin=(withSound=false)=>{
  wide=innerWidth;active=true;$('page').classList.remove('wait');
  if(reduced.matches)return settle();
  if(withSound)sound.start();else sound.stop();
  play()};
$('box').onclick=()=>begin(true);
return{
  play:begin,
  rest(){if(!take)return begin();active=true;settle()},      // last frame, no replay
  stop(){sound.stop();moving();active=false;cancelAnimationFrame(raf);raf=0},
  relabel(){letters.length=0;if(active&&take){measure();render(t);if(t>=LEN)rested()}}, // the words changed language
};
}catch(e){still(e);rested();return idle}
}
