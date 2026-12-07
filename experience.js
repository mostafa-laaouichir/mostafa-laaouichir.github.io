(() => {
  'use strict';
  const root=document.documentElement;
  const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
  const motion=()=>!root.classList.contains('motion-paused');
  const button=$('#theme-toggle');
  const icons={
    light:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></svg>',
    dark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M20 15.7A8.5 8.5 0 0 1 8.3 4a8.5 8.5 0 1 0 11.7 11.7Z"/></svg>'
  };
  function applyTheme(theme,persist=true){
    root.dataset.theme=theme;
    $('.theme-icon').innerHTML=icons[theme];
    $('.theme-label').textContent=theme==='light'?'Light':'Dark';
    const label=`Switch to ${theme==='light'?'dark':'light'} theme`;
    button.setAttribute('aria-label',label);button.title=label;
    $('meta[name="theme-color"]').content=theme==='light'?'#f7f9f5':'#0c1117';
    if(persist)try{localStorage.setItem('portfolio-theme',theme);}catch(_){}
    document.dispatchEvent(new CustomEvent('portfolio:themechange',{detail:{theme}}));
  }
  applyTheme(root.dataset.theme==='dark'?'dark':'light',false);
  let themeChanging=false;
  button.addEventListener('click',()=>{
    if(themeChanging)return;
    const next=root.dataset.theme==='light'?'dark':'light',rect=button.getBoundingClientRect();
    if(!document.startViewTransition||!motion()){applyTheme(next);return;}
    themeChanging=true;root.style.setProperty('--theme-x',`${rect.left+rect.width/2}px`);root.style.setProperty('--theme-y',`${rect.top+rect.height/2}px`);root.classList.add('theme-transition');
    const transition=document.startViewTransition(()=>applyTheme(next));
    transition.finished.catch(()=>{}).finally(()=>{root.classList.remove('theme-transition');themeChanging=false;});
  });

  const projects=window.PORTFOLIO_PROJECTS,visual=$('.hero-visual'),image=$('#featured-image'),open=$('#featured-open');
  const facts={
    velacare:{value:'44',label:'NETWORK COVERAGE',insight:'7 facilities',detail:'Below both targets',priority:'REVIEW PRIORITY'},
    foliopulse:{value:'83.0%',label:'BUDGET REACHED',insight:'3 products',detail:'Demand without stock',priority:'FULFILMENT'},
    circulens:{value:'+6.2%',label:'REVENUE YOY',insight:'32.9% unsold',detail:'Of supplied copies',priority:'CIRCULATION'},
    'capital-atlas':{value:'853.6K',label:'FACT OBSERVATIONS',insight:'$631.8M',detail:'Morocco · 2023',priority:'NET INVESTMENT'}
  };
  let active=0,changing=false,userSelected=false,hovering=false,focused=false,inView=true,featuredRevision=0;
  projects.forEach(p=>{const preload=new Image();preload.src=`assets/${p.slug}-${p.cover}.webp`;});
  function updateFeatured(index,animate=true){
    const revision=++featuredRevision;
    image.getAnimations().forEach(animation=>animation.cancel());
    const p=projects[index],fact=facts[p.slug];active=index;
    const paint=()=>{
      image.src=`assets/${p.slug}-${p.cover}.webp`;image.alt=`${p.name} — ${p.domain} dashboard`;
      $('#featured-name').textContent=p.name;$('#featured-window-title').textContent=p.name.toUpperCase()+' / OVERVIEW';
      open.dataset.open=p.slug;open.setAttribute('aria-label',`Open featured ${p.name} project brief`);
      $('#featured-metric').textContent=fact.value;$('#featured-metric-label').textContent=fact.label;
      $('#featured-insight').textContent=fact.insight;$('#featured-insight-label').textContent=fact.priority;$('#featured-insight-detail').textContent=fact.detail;
      $$('.showcase-selector [data-featured]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.featured===p.slug)));
      const others=projects.filter(x=>x.slug!==p.slug);
      $$('.back-report').forEach((card,i)=>{card.dataset.featured=others[i].slug;card.setAttribute('aria-label',`Preview ${others[i].name}`);card.querySelector('img').src=`assets/${others[i].slug}-${others[i].cover}.webp`;});
    };
    if(!animate||!motion()){paint();changing=false;return;}
    changing=true;
    const out=image.animate([{opacity:1,transform:'translateY(0) scale(1)'},{opacity:0,transform:'translateY(-12px) scale(.98)'}],{duration:160,easing:'ease-in',fill:'forwards'});
    out.finished.then(()=>{if(revision!==featuredRevision)return;paint();out.cancel();const enter=image.animate([{opacity:0,transform:'translateY(12px) scale(1.02)'},{opacity:1,transform:'none'}],{duration:450,easing:'cubic-bezier(.2,.7,.2,1)'});return enter.finished;}).catch(()=>{}).finally(()=>{if(revision===featuredRevision)changing=false;});
  }
  $$('[data-featured]').forEach(b=>b.addEventListener('click',()=>{userSelected=true;const index=projects.findIndex(p=>p.slug===b.dataset.featured);if(index>=0)updateFeatured(index);}));
  visual.addEventListener('pointerenter',()=>hovering=true);
  visual.addEventListener('pointerleave',()=>{hovering=false;visual.style.setProperty('--pointer-x','0px');visual.style.setProperty('--pointer-y','0px');visual.style.setProperty('--pointer-rx','0deg');visual.style.setProperty('--pointer-ry','0deg');});
  visual.addEventListener('focusin',()=>focused=true);
  visual.addEventListener('focusout',event=>{focused=visual.contains(event.relatedTarget);});
  if(matchMedia('(pointer:fine)').matches)visual.addEventListener('pointermove',event=>{
    if(!motion())return;const r=visual.getBoundingClientRect(),x=(event.clientX-r.left)/r.width-.5,y=(event.clientY-r.top)/r.height-.5;
    visual.style.setProperty('--pointer-x',`${x*15}px`);visual.style.setProperty('--pointer-y',`${y*12}px`);visual.style.setProperty('--pointer-rx',`${-y*3}deg`);visual.style.setProperty('--pointer-ry',`${x*4}deg`);
  });
  new IntersectionObserver(entries=>inView=entries[0].isIntersecting,{threshold:.1}).observe(visual);
  const cycle=setInterval(()=>{if(motion()&&inView&&!document.hidden&&!hovering&&!focused&&!userSelected&&!changing&&!themeChanging&&!$('#case-dialog').open)updateFeatured((active+1)%projects.length);},6500);
  updateFeatured(0,false);
  addEventListener('pagehide',()=>clearInterval(cycle),{once:true});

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
