// node source/build.mjs joins page.html, data.js and the two screenshots into ../index.html
import fs from 'fs'
const here=p=>new URL(p,import.meta.url)
let h=fs.readFileSync(here('page.html'),'utf8')
const get=n=>new Function('return '+h.match(new RegExp('const '+n+'=(\\{.*?\\});'))[1])()
const vars=o=>Object.entries(o).map(([k,v])=>`--${k}:${v}`).join(';')
const shared='--font:"Segoe UI",system-ui,"PingFang SC","Microsoft YaHei UI","Noto Sans SC",sans-serif;--mono:"Cascadia Mono",Consolas,"SF Mono",Menlo,monospace;--r-small:6px;--r-control:10px;--r-panel:14px;--fast:150ms;--mid:240ms;--slow:460ms;--ease:cubic-bezier(.2,.7,.2,1);'
const tok=`:root{${shared}${vars(get('L'))};--lift:0 0 0 1px #1b22331a,0 2px 6px #1b223312;--pop:0 0 0 1px #1b22331a,0 12px 32px #1b22332e}\nbody.dark .lightbox{color:var(--ink);color-scheme:light;${vars(get('L'))};--lift:0 0 0 1px #1b22331a,0 2px 6px #1b223312}\nbody.dark{${vars(get('D'))};--lift:0 0 0 1px #ffffff1f,0 2px 6px #0004;--pop:0 0 0 1px #ffffff26,0 12px 32px #0008}`
h=h.replace('/*TOKENS*/',()=>tok)
const img=l=>'data:image/jpeg;base64,'+fs.readFileSync(here(`before-${l}.jpg`),'base64')
h=h.replace('/*DATA*/',()=>fs.readFileSync(here('data.js'),'utf8')+`\nconst BEFORE_EN='${img('en')}';\nconst BEFORE_ZH='${img('zh')}';`)
fs.writeFileSync(here('../index.html'),h);console.log(h.length)
