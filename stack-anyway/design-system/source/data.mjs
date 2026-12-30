// node source/data.mjs <StackAnyway folder>: reads the icons, characters and logo from the product into data.js
import fs from 'fs'
const S=process.argv[2]+'/Stack-Anyway-Studio/'
let g=fs.readFileSync(S+'src/lib/glyphs.js','utf8').replace(/export const glyphs/,'var glyphs').replace(/export /g,'')
const glyphs=new Function(g+';return glyphs')()
const want='House Whiteboard Bench Carton Device GitBranch Cpu CodeXml Compass Monitor Package Battery Factory Axis3d Overlap WallThick Lasso Explode Gauge Flask Route ListTree Clapperboard PartsList ArrowUp Plus X Check Play SlidersHorizontal Search ChevronDown Share2 MousePointer2 Paperclip Undo2 Trash2'.split(' ')
const icons=Object.fromEntries(want.filter(k=>glyphs[k]||console.error('missing',k)).map(k=>[k,glyphs[k]]))
const c=fs.readFileSync(S+'cast.js','utf8')
const m=c.match(/const base = (\[[\s\S]*?\n  \])/)
const faces=new Function('return '+m[1])().map(x=>x.replace(/rx="15"/,'rx="23"'))
const mark=fs.readFileSync(S+'assets/stack-anyway-icon-ink.svg','utf8').replace(/<\?xml.*?\?>/,'').replace('#181b22','currentColor')
fs.writeFileSync(new URL('data.js',import.meta.url),'const ICONS='+JSON.stringify(icons)+';\nconst FACES='+JSON.stringify(faces)+';\nconst MARK='+JSON.stringify(mark)+';\nconst ICON_TOTAL='+Object.keys(glyphs).length+';')
console.log(Object.keys(icons).length,faces.length,fs.statSync(new URL('data.js',import.meta.url)).size)
