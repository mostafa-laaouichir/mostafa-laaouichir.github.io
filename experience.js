(() => {
  'use strict';
  const root=document.documentElement;
  const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
  const motion=()=>!root.classList.contains('motion-paused');
  root.dataset.theme='light';

  const projects=window.PORTFOLIO_PROJECTS,visual=$('.hero-visual'),image=$('#featured-image'),open=$('#featured-open');
  let active=0,changing=false,featuredRevision=0;
  projects.forEach(p=>{const preload=new Image();preload.src=`assets/${p.slug}-${p.cover}.webp`;});
  function updateFeatured(index,animate=true,direction=1){
    const revision=++featuredRevision;
    image.getAnimations().forEach(animation=>animation.cancel());
    const p=projects[index];active=index;
    const paint=()=>{
      image.src=`assets/${p.slug}-${p.cover}.webp`;image.alt=`${p.name} — ${p.domain} dashboard`;
      $('#featured-name').textContent=p.name;$('#featured-window-title').textContent=p.name.toUpperCase()+' / OVERVIEW';
      open.dataset.open=p.slug;open.setAttribute('aria-label',`Open featured ${p.name} project brief`);
      $('#featured-status').textContent='Featured project: '+p.name;
      $$('.showcase-selector [data-featured]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.featured===p.slug)));

    };
    if(!animate||!motion()){paint();changing=false;return;}
    changing=true;
    const out=image.animate([{opacity:1,transform:'translateY(0) scale(1)'},{opacity:0,transform:`translateX(${-direction*30}px) scale(.98)`}],{duration:160,easing:'ease-in',fill:'forwards'});
    out.finished.then(()=>{if(revision!==featuredRevision)return;paint();out.cancel();const enter=image.animate([{opacity:0,transform:`translateX(${direction*30}px) scale(1.02)`},{opacity:1,transform:'none'}],{duration:450,easing:'cubic-bezier(.2,.7,.2,1)'});return enter.finished;}).catch(()=>{}).finally(()=>{if(revision===featuredRevision)changing=false;});
  }
  $$('[data-featured]').forEach(b=>b.addEventListener('click',()=>{const index=projects.findIndex(p=>p.slug===b.dataset.featured);if(index>=0)updateFeatured(index);}));
  visual.addEventListener('pointerleave',()=>{visual.style.setProperty('--pointer-x','0px');visual.style.setProperty('--pointer-y','0px');visual.style.setProperty('--pointer-rx','0deg');visual.style.setProperty('--pointer-ry','0deg');});
  function step(direction){updateFeatured((active+direction+projects.length)%projects.length,true,direction);}
  $('#featured-prev').addEventListener('click',()=>step(-1));
  $('#featured-next').addEventListener('click',()=>step(1));
  $('.showcase-selector').addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();step(event.key==='ArrowLeft'?-1:1);}});
  if(matchMedia('(pointer:fine)').matches)visual.addEventListener('pointermove',event=>{
    if(!motion())return;const r=visual.getBoundingClientRect(),x=(event.clientX-r.left)/r.width-.5,y=(event.clientY-r.top)/r.height-.5;
    visual.style.setProperty('--pointer-x',`${x*15}px`);visual.style.setProperty('--pointer-y',`${y*12}px`);visual.style.setProperty('--pointer-rx',`${-y*3}deg`);visual.style.setProperty('--pointer-ry',`${x*4}deg`);
  });
  updateFeatured(0,false);

  let queued=false;
  function updateScene(){
    queued=false;if(!motion())return;
    const hero=$('#home'),rect=hero.getBoundingClientRect(),amount=Math.min(1,Math.max(0,-rect.top/Math.max(1,rect.height)));
    visual.style.setProperty('--scene-spread',`${amount*43}px`);visual.style.setProperty('--scene-rise',`${-amount*24}px`);
    const chapter=$('.approach-chapter'),bounds=chapter.getBoundingClientRect(),progress=Math.max(0,Math.min(1,(innerHeight-bounds.top)/(innerHeight+bounds.height)));
    chapter.style.setProperty('--chapter-glow',String(.4+Math.sin(progress*Math.PI)*.55));
  }
  addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(updateScene);}},{passive:true});
  document.addEventListener('portfolio:motionchange',event=>{
    if(!event.detail.enabled){if(changing)updateFeatured(active,false);for(const [key,val] of Object.entries({'--pointer-x':'0px','--pointer-y':'0px','--pointer-rx':'0deg','--pointer-ry':'0deg','--scene-spread':'0px','--scene-rise':'0px'}))visual.style.setProperty(key,val);}
    else updateScene();
  });
  updateScene();
})();
