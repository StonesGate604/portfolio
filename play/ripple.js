// Pixel Ripple. Zekai Wang, It's Shader Time, NYU ITP. Based on the course example "st-index-extent" by Elias Zananiri.
import { THREE, stage, run } from './three-stage.js';

const surfaceVertex = `
precision highp float;
uniform mat4 projectionMatrix,viewMatrix,modelMatrix;uniform float uTime,uStartTime;uniform vec3 uClickPos;attribute vec3 position;attribute vec2 uv;attribute float extent;varying vec2 vUv;varying float vDisplacement;
void main(){vec4 modelPos=vec4(position,1.);float baseNoise=sin(uTime*(1.+extent*.1))*extent*.02;float dist=distance(position.xyz,uClickPos);float t=uTime-uStartTime;float ripple=0.;
if(t>0.&&t<8.){float currentRadius=t*.2;float wave=sin((dist-currentRadius)*5.);ripple=wave*exp(-t*1.2)*exp(-pow(dist-currentRadius,2.)*2.)*.6;}
float finalDisp=baseNoise+ripple;modelPos.z+=finalDisp;gl_Position=projectionMatrix*viewMatrix*modelMatrix*modelPos;vUv=uv;vDisplacement=finalDisp;}

`;
const surfaceFragment = `
precision mediump float;

varying vec2 vUv;
varying float vDisplacement; 

void main() {

    vec3 lowColor = vec3(0.05, 0.1, 0.4);  
    vec3 highColor = vec3(0.0, 1.0, 1.0); 

    float strength = clamp((vDisplacement*2.0 + 0.5), 0.0, 1.0);
    vec3 color = mix(lowColor, highColor, strength);


    color.r += vUv.x * 0.1; 

    gl_FragColor = vec4(color, 1.0);
}
`;
const pixelVertex = `
varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}

`;
const pixelFragment = `
uniform sampler2D tDiffuse;uniform vec2 uResolution;uniform float uPixelSize;varying vec2 vUv;
void main(){vec2 dxy=uPixelSize/uResolution;vec2 coord=dxy*floor(vUv/dxy);gl_FragColor=texture2D(tDiffuse,coord);}

`;

const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
scene.background = new THREE.Color(0x292f33);
camera.position.z = 5;
const renderer = stage(camera, { ratio: 1 });

// Every point of the surface gets its own random number, `extent`
const n = 128, geometry = new THREE.PlaneGeometry(4, 4, n, n);
geometry.setAttribute('extent', new THREE.Float32BufferAttribute(Array.from({ length: (n + 1) ** 2 }, Math.random), 1));
const uniforms = { uTime: { value: 0 }, uClickPos: { value: new THREE.Vector3() }, uStartTime: { value: -10 } };
const surface = new THREE.Mesh(geometry, new THREE.RawShaderMaterial({ uniforms, vertexShader: surfaceVertex, fragmentShader: surfaceFragment, side: THREE.DoubleSide }));
scene.add(surface);

// Second pass: the finished picture, in large pixels
const target = new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType });
const pixels = new THREE.ShaderMaterial({
  uniforms: { tDiffuse: { value: target.texture }, uResolution: { value: new THREE.Vector2(innerWidth, innerHeight) }, uPixelSize: { value: 8 } },
  vertexShader: pixelVertex, fragmentShader: pixelFragment,
});
const flat = new THREE.Scene(), flatCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
flat.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), pixels));
addEventListener('resize', () => { target.setSize(innerWidth, innerHeight); pixels.uniforms.uResolution.value.set(innerWidth, innerHeight); });

const ray = new THREE.Raycaster();
addEventListener('pointerdown', e => {
  ray.setFromCamera(new THREE.Vector2(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2), camera);
  const hit = ray.intersectObject(surface)[0];
  if (hit) { uniforms.uClickPos.value.copy(hit.point); uniforms.uStartTime.value = uniforms.uTime.value; }
});

run(t => {
  uniforms.uTime.value = t * 3;
  renderer.setRenderTarget(target); renderer.render(scene, camera);
  renderer.setRenderTarget(null); renderer.render(flat, flatCamera);
});
