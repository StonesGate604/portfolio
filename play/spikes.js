// Spiky Ball. Zekai Wang, It's Shader Time, NYU ITP. Based on the course example "blob portal" by Elias Zananiri.
import { THREE, stage, run } from './three-stage.js';

const vertexShader = `
precision highp float;
uniform mat4 projectionMatrix,viewMatrix,modelMatrix;attribute vec3 position,normal;attribute vec2 uv;uniform float uOffsetScale;varying float vOffset;
float map(float v,float a,float b,float c,float d){return ((v-a)/(b-a)*(d-c)+c);}
void main(){vec4 modelPos=vec4(position,1.);vec4 worldPos=modelMatrix*modelPos;float centerDist=distance(worldPos.xyz,vec3(0.));
float offsetAmount=clamp(map(centerDist,.5,6.,0.,uOffsetScale),0.,uOffsetScale);vec2 virtualID=uv*100.;
float spikeSwitch=(1.-step(.1,mod(virtualID.x,1.)))*(1.-step(.1,mod(virtualID.y,1.)));
modelPos.xyz+=normal*spikeSwitch*offsetAmount*5.;gl_Position=projectionMatrix*viewMatrix*modelMatrix*modelPos;vOffset=map(offsetAmount,0.,uOffsetScale,1.,0.);}
`;
const fragmentShader = `
precision mediump float;
varying float vOffset;
void main() { gl_FragColor = vec4(vec3(vOffset * vOffset), 1.); }
`;

const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
scene.background = new THREE.Color(0x292f33);
camera.position.z = -5;
camera.lookAt(0, 0, 0);
const renderer = stage(camera);

const ring = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 16, 64), new THREE.MeshBasicMaterial({ color: 0xffffff }));
ring.rotateX(Math.PI / 2);
const ball = new THREE.Mesh(new THREE.SphereGeometry(0.5, 128, 128), new THREE.RawShaderMaterial({ uniforms: { uOffsetScale: { value: 0.4 } }, vertexShader, fragmentShader }));
scene.add(ring, ball);

run(t => {
  ball.position.y = Math.sin(t) * 5;
  ball.rotation.x = 1.8 * t;
  renderer.render(scene, camera);
});
