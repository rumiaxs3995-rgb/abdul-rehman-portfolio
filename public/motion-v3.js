// Progressive enhancement: content stays readable without IntersectionObserver or reduced-motion.
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const selector='.rootmap-header,.rootmap-card,.skills-header,.skill-chip,.projects-header,.project-card';
const seen=new WeakSet();
const observer='IntersectionObserver' in window ? new IntersectionObserver(entries=>{
 for(const entry of entries){if(!entry.isIntersecting)continue;observer.unobserve(entry.target);if(!reduced.matches&&!entry.target.closest('[data-motion-disabled="true"]'))entry.target.classList.add('v3-enter');}
},{threshold:.05,rootMargin:'0px 0px 10% 0px'}):null;
function scan(){document.querySelectorAll(selector).forEach(el=>{if(seen.has(el))return;seen.add(el);el.dataset.v3Motion='';const index=[...el.parentElement.children].indexOf(el);el.style.setProperty('--motion-delay',`${Math.min(index%6,4)*65}ms`);if(observer&&!reduced.matches)observer.observe(el);});}
const root=document.getElementById('root');let scheduled=false;const schedule=()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;scan();});}};
if(root){new MutationObserver(schedule).observe(root,{childList:true,subtree:true});scan();}
let scrollScheduled=false;function updateRoad(){scrollScheduled=false;const line=document.querySelector('.roadmap-track'),section=document.querySelector('.rootmap-section');if(!line||!section)return;const rect=section.getBoundingClientRect();let p=Math.max(0,Math.min(1,(innerHeight*.92-rect.top)/(innerHeight*.64)));line.style.setProperty('--road-progress',reduced.matches?1:p);}
addEventListener('scroll',()=>{if(!scrollScheduled){scrollScheduled=true;requestAnimationFrame(updateRoad);}},{passive:true});addEventListener('resize',updateRoad);addEventListener('load',updateRoad);
if(matchMedia('(hover: hover) and (pointer: fine)').matches){document.addEventListener('pointermove',event=>{if(reduced.matches)return;const card=event.target.closest?.('.rootmap-card,.skill-chip,.project-card');if(!card)return;const r=card.getBoundingClientRect();card.style.setProperty('--mx',`${(event.clientX-r.left)/r.width*100}%`);card.style.setProperty('--my',`${(event.clientY-r.top)/r.height*100}%`);},{passive:true});}
