// For the sketches that use the webcam: the picture stays on this computer, and a refusal gets a sentence instead of a black frame
const openCamera = (w, h, ready) => {
  const say = () => {
    noLoop();
    document.querySelector('canvas')?.remove();
    const p = document.createElement('p');
    p.className = 'gone';
    p.textContent = new URLSearchParams(location.search).get("lang") === "zh" ? '没有拿到摄像头画面。允许使用摄像头后，再点一次“重新开始”。' : 'No camera picture. Allow the camera, then press “Restart”.';
    document.body.append(p);
  };
  if (!navigator.mediaDevices?.getUserMedia) { say(); return null; }
  navigator.mediaDevices.getUserMedia({ video: true }).then(s => { for (const t of s.getTracks()) t.stop(); }).catch(say);
  const cam = createCapture(VIDEO, ready);
  cam.elt.muted = true; // silent video may start without another click
  cam.size(w, h);
  cam.hide();
  return cam;
};
