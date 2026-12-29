// What the three.js works share: a renderer that fills the frame, and a clock that waits while nobody looks
import * as THREE from '../vendor/three.module.min.js';

export const stage = (camera, { ratio = Math.min(devicePixelRatio, 2) } = {}) => {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(ratio);
  document.body.append(renderer.domElement);
  const size = () => {
    renderer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  };
  size();
  addEventListener('resize', size);
  return renderer;
};

/* step(t, dt) gets seconds */
export const run = step => {
  let last, t = 0;
  const loop = now => {
    const dt = last === undefined ? 0 : Math.min((now - last) / 1000, 0.1);
    last = now; t += dt;
    step(t, dt);
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
};
export { THREE };
