from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,json,mimetypes
root=Path(__file__).resolve().parents[1]/'dist';assets=root/'assets'
files={}
for f in (root/'images').rglob('*'):
 if f.is_file() and f.suffix in ['.png','.webp','.jpg','.jpeg','.svg'] and ('scroll-turntable' in str(f) or 'front.png' in str(f) or not any(x in str(f) for x in ['/turntable/','/angles/'])):
  files['/'+str(f.relative_to(root))]='data:'+mimetypes.guess_type(f.name)[0]+';base64,'+base64.b64encode(f.read_bytes()).decode()
mods={f.name:f.read_text() for f in [assets/'three-BFCJb2mv.js',assets/'motion-BZ3SF4kR.js',assets/'scroll-portrait-v3.js',assets/'index-DwHntMfL.js']}
with sync_playwright() as p:
 b=p.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 for size in [(1366,768),(390,844)]:
  page=b.new_page(viewport={'width':size[0],'height':size[1]}); errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.set_content('<html><head></head><body><div id="root"></div></body></html>')
  page.evaluate('''(files)=>{const d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');Object.defineProperty(HTMLImageElement.prototype,'src',{...d,set(v){d.set.call(this,files[v]||v)}});const orig=Element.prototype.setAttribute;Element.prototype.setAttribute=function(k,v){return orig.call(this,k,(k==='src'&&files[v])||v)};}''',files)
  for f in [assets/'index-Bjoo4BLf.css',root/'motion-v3.css']:page.add_style_tag(content=f.read_text())
  page.evaluate('''async(mods)=>{const u={};for(const [name,body] of Object.entries(mods)){let s=body;for(const [k,v] of Object.entries(u))s=s.split('./'+k).join(v);u[name]=URL.createObjectURL(new Blob([s],{type:'text/javascript'}));}await import(u['index-DwHntMfL.js']);}''',mods)
  page.add_script_tag(content=(root/'motion-v3.js').read_text(),type='module')
  page.wait_for_selector('.hero-sticky',timeout=12000);page.wait_for_function("document.querySelector('canvas.portrait-turntable-canvas')?.dataset.ready==='true'",timeout=25000);page.wait_for_timeout(3200)
  page.screenshot(path=str(root.parent/'verification'/f'front-{size[0]}.png'))
  result=page.evaluate('''async()=>{const c=document.querySelector('.portrait-turntable-canvas'),r=document.querySelector('.hero-runway');const max=r.offsetHeight-innerHeight;const frames=[],blanks=[];const sample=()=>{const f=+c.dataset.frame;frames.push(f);const el=(f===0||f===180)?document.querySelector('.portrait-base'):c;if(getComputedStyle(el).opacity!=='1')blanks.push(f)};async function travel(from,to){const start=performance.now();await new Promise(resolve=>{function tick(t){const f=Math.min(1,(t-start)/4200);window.scrollTo(0,max*(from+(to-from)*f));sample();if(f<1)requestAnimationFrame(tick);else resolve()}requestAnimationFrame(tick)});await new Promise(r=>setTimeout(r,1400));sample();}await travel(0,1);const mid=frames.length;await travel(1,0);return {samples:frames.length,forwardStart:frames[0],forwardEnd:frames[mid-1],reverseEnd:frames.at(-1),forwardMonotonic:frames.slice(0,mid).every((v,i,a)=>!i||v>=a[i-1]),reverseMonotonic:frames.slice(mid).every((v,i,a)=>!i||v<=a[i-1]),blankSamples:blanks.length,uniqueFrames:new Set(frames).size}}''')
  print(size,json.dumps(result),'pageErrors',errors,flush=True);assert result['forwardEnd']==180 and result['reverseEnd']==0 and result['forwardMonotonic'] and result['reverseMonotonic'] and result['blankSamples']==0 and not errors
  page.close()
 b.close()
