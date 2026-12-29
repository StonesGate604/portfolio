// Particle Galaxy. Zekai Wang, It's Shader Time, NYU ITP. Based on the course example "particles instanced" by Elias Zananiri.
// 128 x 128 particles. Two textures hold their positions and speeds; a shader works out the next step from the last one.
import { THREE, stage, run } from './three-stage.js';

const SIDE = 128, COUNT = SIDE * SIDE, STEP = 1 / 60;
const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000), scene = new THREE.Scene();
scene.background = new THREE.Color(0x292f33);
camera.position.set(0, 2.6, 4.3);
camera.lookAt(0, 0, 0);
const renderer = stage(camera);

// A flat disc, every particle already moving sideways around the centre
const place = new Float32Array(COUNT * 4), speed = new Float32Array(COUNT * 4);
for (let i = 0; i < COUNT; i++) {
  const a = Math.random() * Math.PI * 2, R = Math.random() * 2.5, x = Math.cos(a) * R, z = Math.sin(a) * R;
  const s = R > 0.1 ? 4 / Math.sqrt(R) : 1.2;
  place.set([x, (Math.random() - 0.5) * 0.5, z, 1], i * 4);
  speed.set([-Math.sin(a) * s, 0, Math.cos(a) * s, 1], i * 4);
}
const texture = data => { const t = new THREE.DataTexture(data, SIDE, SIDE, THREE.RGBAFormat, THREE.FloatType); t.needsUpdate = true; return t; };

const type = renderer.extensions.has('EXT_color_buffer_float') ? THREE.FloatType : THREE.HalfFloatType;
const pair = first => {
  const make = () => new THREE.WebGLRenderTarget(SIDE, SIDE, { type, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false });
  return { now: { texture: texture(first) }, a: make(), b: make() };
};
const places = pair(place), speeds = pair(speed);

const vertexShader = 'void main() { gl_Position = vec4(position.xy, 0., 1.); }';
const head = 'uniform highp sampler2D tPlace, tSpeed; uniform float uGravity, uStep;';
const pass = fragmentShader => new THREE.ShaderMaterial({
  uniforms: { tPlace: { value: null }, tSpeed: { value: null }, uGravity: { value: 18 }, uStep: { value: STEP } }, vertexShader, fragmentShader: head + fragmentShader, depthTest: false,
});
const pull = pass(`void main() {
  ivec2 id = ivec2(gl_FragCoord.xy);
  vec3 p = texelFetch(tPlace, id, 0).xyz, v = texelFetch(tSpeed, id, 0).xyz;
  float d = length(p);
  v -= p * uGravity / (d * d + .5) / (d + .1) * uStep;
  gl_FragColor = vec4(v, 1.);
}`);
const move = pass(`void main() {
  ivec2 id = ivec2(gl_FragCoord.xy);
  gl_FragColor = vec4(texelFetch(tPlace, id, 0).xyz + texelFetch(tSpeed, id, 0).xyz * uStep, 1.);
}`);
const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)), flat = new THREE.Scene(), flatCamera = new THREE.Camera();
quad.frustumCulled = false;
flat.add(quad);
const compute = (material, store) => {
  const to = store.now === store.a ? store.b : store.a;
  material.uniforms.tPlace.value = places.now.texture; material.uniforms.tSpeed.value = speeds.now.texture;
  quad.material = material;
  renderer.setRenderTarget(to); renderer.render(flat, flatCamera); renderer.setRenderTarget(null);
  store.now = to;
};

const dots = new THREE.InstancedBufferGeometry().copy(new THREE.SphereGeometry(0.02, 8, 6));
dots.instanceCount = COUNT;
const look = new THREE.ShaderMaterial({
  uniforms: { tPlace: { value: null } },
  vertexShader: `uniform highp sampler2D tPlace; varying float b;
    void main() {
      vec3 o = texelFetch(tPlace, ivec2(gl_InstanceID % ${SIDE}, gl_InstanceID / ${SIDE}), 0).xyz;
      b = 1. / (length(o) + .5);
      gl_Position = projectionMatrix * viewMatrix * vec4(position + o, 1.);
    }`,
  fragmentShader: 'varying float b; void main() { gl_FragColor = vec4(vec3(b), 1.); }',
});
const galaxy = new THREE.Mesh(dots, look);
galaxy.frustumCulled = false;
scene.add(galaxy);

const zh = new URLSearchParams(location.search).get('lang') === 'zh';
const label = document.createElement('label'), slider = document.createElement('input');
Object.assign(slider, { type: 'range', min: 0, max: 40, step: 0.5, value: 18 });
slider.addEventListener('input', () => { pull.uniforms.uGravity.value = +slider.value; });
label.append(zh ? '引力' : 'Gravity', slider);
document.body.append(label);

let owed = 0;
run((t, dt) => {
  for (owed += dt; owed >= STEP; owed -= STEP) { compute(pull, speeds); compute(move, places); }
  look.uniforms.tPlace.value = places.now.texture;
  renderer.render(scene, camera);
});
