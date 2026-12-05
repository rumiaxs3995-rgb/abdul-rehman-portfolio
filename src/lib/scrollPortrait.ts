// Scroll-only photographic turntable. The images are estimated views, not a 3D mesh.
export const FRAME_COUNT = 180;
const SIZE = 512, PER_ATLAS = 12;
export const ANGLE_URLS = Array.from({length:15},(_,i)=>`/images/portrait/scroll-turntable/atlas-${String(i).padStart(2,'0')}.webp`);
let loading: Promise<HTMLImageElement[]> | undefined;
export function warmTurntable() {
  if (!loading) loading = Promise.all(ANGLE_URLS.map(async url=>{
    const image = new Image(); image.decoding='async'; image.src=url;
    await image.decode(); if (image.naturalWidth!==SIZE*4||image.naturalHeight!==SIZE*3) throw new Error(`Invalid portrait atlas: ${url}`);
    return image;
  })).catch(error=>{loading=undefined;throw error;});
  return loading;
}
export function createScrollPortrait(canvas: HTMLCanvasElement) {
  const context=canvas.getContext('2d');
  let sheets:HTMLImageElement[]|undefined, disposed=false, raf=0, current=0, target=0, lastTime=0, lastFrame=-1;
  canvas.dataset.frame='0'; canvas.dataset.ready='false'; canvas.dataset.active='false';
  function draw(frame:number) {
    if(!context||!sheets||frame===lastFrame)return;
    const idx=frame%FRAME_COUNT, local=idx%PER_ATLAS;
    // One already-interpolated image per repaint. No live crossfade/dual silhouettes.
    context.globalCompositeOperation='copy';
    context.drawImage(sheets[Math.floor(idx/PER_ATLAS)],(local%4)*SIZE,Math.floor(local/4)*SIZE,SIZE,SIZE,0,0,SIZE,SIZE);
    context.globalCompositeOperation='source-over';
    lastFrame=frame; canvas.dataset.frame=String(frame);
    canvas.dataset.active=String(frame!==0 && frame!==FRAME_COUNT);
  }
  function tick(now:number) {
    raf=0; if(disposed||!sheets)return;
    const dt=lastTime ? Math.min((now-lastTime)/1000,.04) : 1/60; lastTime=now;
    const delta=target-current;
    // Time-correct smoothing with a travel limit: even a large scroll traverses the ordered arc.
    const step=Math.sign(delta)*Math.min(Math.abs(delta)*(1-Math.exp(-dt*10)),dt*60);
    current=Math.abs(delta)<.12 ? target : current+step;
    draw(Math.round(current));
    if(Math.abs(target-current)>.01)raf=requestAnimationFrame(tick); else lastTime=0;
  }
  function kick(){if(!raf&&sheets&&!disposed&&Math.abs(target-current)>.01)raf=requestAnimationFrame(tick);}
  warmTurntable().then(images=>{if(disposed)return;sheets=images;canvas.dataset.ready='true';draw(0);kick();}).catch(()=>{if(!disposed)canvas.dataset.ready='error';});
  return {
    setProgress(progress:number){target=Math.max(0,Math.min(1,progress))*FRAME_COUNT;kick();},
    dispose(){disposed=true;if(raf)cancelAnimationFrame(raf);},
  };
}
