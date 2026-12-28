// Loads the Unity web export and hands its canvas to the cabinet as the table screen.
// The cabinet sends controller input to the WebBridge object that was added to the export.
const KEY = { joystick: 'K', drum: 'D', yellow: 'E', green: 'U' } // the keys the real controllers send
export const SIZE_MB = 19 // filled in by pack_game.py

export async function loadGame(onProgress = () => {}) {
  const base = new URL('game/', import.meta.url).href
  const canvas = Object.assign(document.createElement('canvas'), { width: 1280, height: 720, id: 'unity-canvas' })
  canvas.setAttribute('aria-hidden', 'true')
  canvas.style.cssText = 'position:fixed;left:-3000px;top:0;width:1280px;height:720px;pointer-events:none'
  document.body.append(canvas)
  try {
    if (!self.createUnityInstance) await new Promise((ok, no) => {
      const s = document.createElement('script'); s.src = base + 'loader.js'; s.onload = ok; s.onerror = () => no(new Error('loader')); document.head.append(s)
    })
    const unity = await self.createUnityInstance(canvas, {
      dataUrl: base + 'data.bin', frameworkUrl: base + 'framework.js', codeUrl: base + 'wasm.bin', streamingAssetsUrl: base,
      companyName: 'Fall', productName: 'Fall', productVersion: '1', devicePixelRatio: 1, matchWebGLToCanvasSize: false,
      webglContextAttributes: { preserveDrawingBuffer: true }, showBanner: (m, t) => { if (t === 'error') console.error(m) },
    }, onProgress)
    canvas.width = 1280; canvas.height = 720
    return {
      canvas, unity,
      press(name) { unity.SendMessage('WebBridge', 'Press', KEY[name]) },
      volume(v) { unity.SendMessage('WebBridge', 'Volume', v) },
    }
  } catch (e) { canvas.remove(); throw e }
}
