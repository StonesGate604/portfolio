# Usage: python3 tools/zh-font.py NotoSansSC[wght].ttf .   (needs: pip install fonttools brotli; the font: github.com/google/fonts, ofl/notosanssc)
# Chinese web font: Noto Sans SC (OFL), weights 400-700, only the characters the site needs.
import re,sys,glob,subprocess,os
src,root=sys.argv[1:3]
used=set()
for f in glob.glob(root+'/js/*.js')+glob.glob(root+'/play/**/*.js',recursive=True)+[root+'/index.html']:
    used|=set(open(f,encoding='utf8').read())
cjk=lambda c:0x3000<=ord(c)<=0x9fff or 0xff00<=ord(c)<=0xffef
marks=set('·—“”…')  # not ‘ ’: they are apostrophes here (F’all), Open Sans draws them
used={c for c in used if cjk(c)}|marks|set('，。、；：？！（）《》「」『』【】～')
common={bytes([a,b]).decode('gb2312') for a in range(0xb0,0xd8) for b in range(0xa1,0xff) if not(a==0xd7 and b>0xf9)}
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
f=TTFont(src);instancer.instantiateVariableFont(f,{'wght':(400,700)},inplace=True);f.save('/tmp/v.ttf')
def rng(s):
    o=sorted(map(ord,s));r=[]
    for x in o:
        if r and x==r[-1][1]+1:r[-1][1]=x
        else:r.append([x,x])
    return ','.join('U+%X'%a if a==b else 'U+%X-%X'%(a,b) for a,b in r)
css=''
for name,s in(('noto-sans-sc-site',used),('noto-sans-sc-more',common-used)):
    out=f'{root}/assets/fonts/{name}.woff2';os.makedirs(os.path.dirname(out),exist_ok=True)
    subprocess.check_call(['pyftsubset','/tmp/v.ttf','--unicodes='+rng(s),'--layout-features=*','--flavor=woff2','--no-hinting','--output-file='+out])
    css+=f'@font-face{{font-family:"Noto Sans SC Site";src:url(../assets/fonts/{name}.woff2) format("woff2");font-weight:400 700;font-display:swap;unicode-range:{rng(s)}}}\n'
    print(name,len(s),os.path.getsize(out))
open(root+'/css/zh-font.css','w').write('/* Made by tools/zh-font.py. Run it again after adding Chinese text with new characters; until then they come from the second file or the system font. */\n'+css)
