(() => {
  'use strict';
  const projects = window.PORTFOLIO_PROJECTS;
  const $ = (q, root = document) => root.querySelector(q);
  const $$ = (q, root = document) => [...root.querySelectorAll(q)];
  const escape = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const asset = (p, name) => `assets/${p.slug}-${name}.webp`;
  const repo = p => `https://github.com/mostafa-laaouichir/${p.slug}`;
  const mediaQuery = matchMedia('(prefers-reduced-motion: reduce)');
  let motionEnabled = !mediaQuery.matches;
  try { if (localStorage.getItem('portfolio-motion')) motionEnabled = localStorage.getItem('portfolio-motion') === 'on'; } catch (_) {}
  document.documentElement.classList.add('motion-ready');

  const grid = $('#projects-grid');
  grid.innerHTML = projects.map(p => `<article class="project-card reveal" data-category="${p.category}" style="--project-color:${p.color}">
    <button class="project-media" data-open="${p.slug}" aria-label="Open ${escape(p.name)} project brief"><img src="${asset(p,p.cover)}" alt="${escape(p.name)} Power BI overview" width="1600" height="900" loading="lazy"><span class="media-label">Explore project</span></button>
    <div class="project-meta"><h3>${escape(p.name)}</h3><span class="project-domain">${escape(p.domain)}</span></div>
    <p class="project-question">${escape(p.question)}</p>
    <div class="project-insight"><b>${escape(p.metric)}</b><span>${escape(p.metricLabel)}</span></div>
    <div class="project-actions"><button class="case-button" data-open="${p.slug}">Read case study</button><a class="repo-link" href="${repo(p)}" target="_blank" rel="noopener noreferrer" aria-label="${escape(p.name)} repository">Repository</a></div>
  </article>`).join('');

  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); revealObserver.unobserve(entry.target); }
  }), {threshold: .08});
  $$('.reveal').forEach(el => revealObserver.observe(el));

  $$('.project-filters button').forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    const update = () => {
      $$('.project-filters button').forEach(b => { const selected = b === button; b.classList.toggle('active',selected); b.setAttribute('aria-pressed',String(selected)); });
      let count = 0;
      $$('.project-card').forEach(card => { card.hidden = filter !== 'all' && card.dataset.category !== filter; if (!card.hidden) { count++; card.classList.add('visible'); } });
      $('#filter-status').textContent = `Showing ${count} project${count === 1 ? '' : 's'}`;
    };
    if (document.startViewTransition && motionEnabled) document.startViewTransition(update); else update();
  }));

  const dialog = $('#case-dialog');
  let previousFocus = null;
  function openCase(slug, updateHash = true) {
    const p = projects.find(p => p.slug === slug); if (!p) return;
    previousFocus = document.activeElement;
    dialog.style.setProperty('--project-color', p.color);
    $('#case-content').innerHTML = `<div class="case-header"><p class="case-domain">${escape(p.domain)}</p><h2 id="case-title">${escape(p.name)}</h2><p class="case-question">${escape(p.question)}</p><p class="case-period">${escape(p.period)}</p>
    <div class="case-links"><a href="${repo(p)}" target="_blank" rel="noopener noreferrer">Explore repository</a>${p.pdf ? `<a href="https://raw.githubusercontent.com/mostafa-laaouichir/${p.slug}/main/docs/${p.pdf}" target="_blank" rel="noopener noreferrer">Dashboard PDF</a>` : ''}<a href="${repo(p)}/blob/main/docs/methodology.md" target="_blank" rel="noopener noreferrer">Technical methodology</a></div></div>
    <div class="case-findings">${p.findings.map(([value,text])=>`<div class="case-finding"><strong>${escape(value)}</strong><p>${escape(text)}</p></div>`).join('')}</div>
    <div class="gallery-preview"><img id="gallery-image" src="${asset(p,p.gallery[0][0])}" alt="${escape(p.name)} — ${escape(p.gallery[0][1])}" width="1600" height="900"></div>
    <div class="gallery-buttons" role="group" aria-label="${escape(p.name)} dashboard views">${p.gallery.map(([file,label],i)=>`<button data-gallery="${file}" aria-pressed="${i===0}">${escape(label)}</button>`).join('')}</div>
    <div class="case-narrative"><div><h3>The business question</h3><p>${escape(p.problem)}</p></div><div><h3>How I approached it</h3><p>${escape(p.approach)}</p></div><div><h3>The decision it supports</h3><p>${escape(p.decision)}</p></div><div><h3>Tools & architecture</h3><p>${p.tools.map(escape).join(' · ')}</p></div><div class="technical"><h3>Preparation, modeling & validation</h3><p>${escape(p.method)}</p></div></div>
    <p class="case-footnote">Metrics refer to the reporting snapshot above. Source definitions, assumptions, validation and limitations are documented in the linked repository.</p>`;
    $$('[data-gallery]',dialog).forEach(button => button.addEventListener('click', () => {
      $$('[data-gallery]',dialog).forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      const image = $('#gallery-image'); image.src=asset(p,button.dataset.gallery); image.alt=`${p.name} — ${button.textContent}`;
    }));
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop=0; $('#close-case').focus({preventScroll:true});
    if (updateHash) history.pushState(null,'',`#project/${slug}`);
  }
  $$('[data-open]').forEach(button=>button.addEventListener('click',()=>openCase(button.dataset.open)));
  $('#close-case').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=> { if (event.target===dialog) { const r=dialog.getBoundingClientRect(); if (event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom) dialog.close(); } });
  dialog.addEventListener('close',()=> { if (location.hash.startsWith('#project/')) history.replaceState(null,'','#work'); if (previousFocus?.isConnected) previousFocus.focus({preventScroll:true}); });
  window.addEventListener('hashchange',()=> { const slug=location.hash.match(/^#project\/(.+)$/)?.[1]; if (slug) openCase(slug,false); else if (dialog.open) dialog.close(); });
  const initialSlug=location.hash.match(/^#project\/(.+)$/)?.[1]; if (initialSlug) openCase(initialSlug,false);

  const steps = {
    prepare:{kicker:'BUILD A RELIABLE BASE',title:'Clean inputs. Clear definitions.',text:'Load ERP extracts with BULK INSERT, consolidate sources in SQL views, and check keys, types and totals before the data reaches Power BI.',tags:['SQL Server','BULK INSERT','Power Query'],node:1},
    model:{kicker:'GIVE THE DATA STRUCTURE',title:'Connected facts. Consistent measures.',text:'Define table grain, shared dimensions and relationships. Keep sales, balances, stock and targets distinct, and choose Import or DirectQuery for the reporting context.',tags:['Dimensional modeling','DAX','Import / DirectQuery'],node:2},
    analyze:{kicker:'MAKE THE COMPARISON MEANINGFUL',title:'Ask what changed—and why it matters.',text:'Investigate variance, seasonality, concentration and aging. Align cutoff dates, units and target bases, then reconcile the headline measures to independent controls.',tags:['Variance analysis','Comparable periods','Reconciliation'],node:2},
    decide:{kicker:'CLOSE THE LOOP',title:'Turn a finding into a next step.',text:'State the observation, its business implication and a practical follow-up. Keep assumptions visible and distinguish a recommendation from a measured business outcome.',tags:['Business context','Priorities','Actionable reporting'],node:3}
  };
  function setStep(button) {
    const step=steps[button.dataset.step];
    $$('.process-tabs button').forEach(b=> { const chosen=b===button; b.setAttribute('aria-selected',String(chosen)); b.tabIndex=chosen?0:-1; });
    const panel=$('#process-panel'); panel.setAttribute('aria-labelledby',button.id);
    panel.innerHTML=`<p class="process-kicker">${step.kicker}</p><h3>${step.title}</h3><p>${step.text}</p><div class="process-tags">${step.tags.map(tag=>`<span>${tag}</span>`).join('')}</div>`;
    $$('.flow-node').forEach((node,i)=>node.classList.toggle('active',i===step.node));
    if (motionEnabled) panel.animate([{opacity:.25,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'});
  }
  const tabs=$$('.process-tabs button');
  tabs.forEach((button,index)=> { button.addEventListener('click',()=>setStep(button)); button.addEventListener('keydown',event=> {
    let next; if (event.key==='ArrowRight') next=(index+1)%tabs.length; if(event.key==='ArrowLeft') next=(index+tabs.length-1)%tabs.length;
    if(event.key==='Home') next=0; if(event.key==='End') next=tabs.length-1;
    if(next!==undefined){event.preventDefault();tabs[next].focus();setStep(tabs[next]);}
  }); });

  const menu=$('.menu-toggle'), navigation=$('#navigation');
  function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');navigation.classList.remove('open');}
  menu.addEventListener('click',()=> {const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');navigation.classList.toggle('open',open);});
  $$('a',navigation).forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',event=> {if(event.key==='Escape') closeMenu();});
  document.addEventListener('click',event=> {if(!$('.site-header').contains(event.target))closeMenu();});
  const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=> {if(entry.isIntersecting)$$('nav a').forEach(a=>a.classList.toggle('active',a.hash===`#${entry.target.id}`));}),{rootMargin:'-15% 0px -65% 0px'});
  $$('main section[id]').forEach(s=>sectionObserver.observe(s));
  let scrollQueued=false;
  function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;$('.reading-progress').style.transform=`scaleX(${max>0?scrollY/max:0})`;scrollQueued=false;}
  addEventListener('scroll',()=>{if(!scrollQueued){scrollQueued=true;requestAnimationFrame(updateProgress);}},{passive:true}); updateProgress();
  $('#year').textContent=new Date().getFullYear();
  if(matchMedia('(pointer:fine)').matches) $$('.project-media').forEach(card=> {
    card.addEventListener('pointermove',event=>{if(!motionEnabled)return;const r=card.getBoundingClientRect(),x=(event.clientX-r.left)/r.width-.5,y=(event.clientY-r.top)/r.height-.5;card.style.transform=`perspective(1100px) rotateX(${-y*4}deg) rotateY(${x*4}deg) translateY(-3px)`;});
    card.addEventListener('pointerleave',()=>card.style.transform='');
  });

  // An original, lightweight 3D point-network illustration, drawn in Canvas.
  // It is decorative rather than a representation of project data.
  const canvas=$('#data-orb'),ctx=canvas.getContext('2d');
  const pointCount=innerWidth<600?290:580,points=[],edges=[];
  for(let i=0;i<pointCount;i++){const y=1-2*(i+.5)/pointCount,r=Math.sqrt(1-y*y),angle=i*Math.PI*(3-Math.sqrt(5));points.push([Math.cos(angle)*r,y,Math.sin(angle)*r]);}
  for(let i=0;i<points.length;i++)for(const n of [1,13,21,34]){const j=i+n;if(j>=points.length)continue;const a=points[i],b=points[j],d=(a[0]-b[0])**2+(a[1]-b[1])**2+(a[2]-b[2])**2;if(d<.12)edges.push([i,j]);}
  let w=0,h=0,frame=0,last=0,time=0,orbVisible=true,pointerX=0,pointerY=0;
  const project=(p,angle,tilt)=> {const c=Math.cos(angle),s=Math.sin(angle),x=p[0]*c+p[2]*s,z=-p[0]*s+p[2]*c;const y=p[1]*Math.cos(tilt)-z*Math.sin(tilt),zz=p[1]*Math.sin(tilt)+z*Math.cos(tilt);const perspective=3.5/(3.5-zz*.35),radius=Math.min(w*.385,h*.365);return [w*.51+x*radius*perspective,h*.49+y*radius*perspective,zz];};
  function draw(){
    if(!ctx||!w||!h)return;ctx.clearRect(0,0,w,h);
    const dark=document.documentElement.dataset.theme==='dark';
    const lineRGB=dark?'177,205,210':'45,83,61', dotRGB=dark?'222,236,236':'35,72,52', accentRGB=dark?'204,250,131':'67,107,37';
    const angle=time*.115+pointerX*.1,tilt=.24+pointerY*.08;
    const projected=points.map(p=>project(p,angle,tilt));
    // The orbital curves add a spatial frame around the point network.
    for(let ring=0;ring<3;ring++){
      ctx.beginPath();
      for(let k=0;k<=160;k++){const a=k/160*Math.PI*2,inc=[.31,1.22,-.93][ring],r=1.17,p=[Math.cos(a)*r,Math.sin(a)*Math.sin(inc)*r,Math.sin(a)*Math.cos(inc)*r],v=project(p,angle*.45,tilt);if(k===0)ctx.moveTo(v[0],v[1]);else ctx.lineTo(v[0],v[1]);}
      ctx.strokeStyle=`rgba(${ring===0?accentRGB:lineRGB},${dark?.22:.3})`;ctx.lineWidth=.7;ctx.stroke();
      const a=time*.28+ring*2,inc=[.31,1.22,-.93][ring],v=project([Math.cos(a)*1.17,Math.sin(a)*Math.sin(inc)*1.17,Math.sin(a)*Math.cos(inc)*1.17],angle*.45,tilt);
      ctx.beginPath();ctx.arc(v[0],v[1],ring===0?3:2,0,Math.PI*2);ctx.fillStyle=`rgb(${ring===0?accentRGB:dotRGB})`;ctx.shadowColor=`rgb(${accentRGB})`;ctx.shadowBlur=ring===0?14:0;ctx.fill();ctx.shadowBlur=0;
    }
    for(const [i,j] of edges){const a=projected[i],b=projected[j],depth=(a[2]+b[2])/2;ctx.strokeStyle=`rgba(${lineRGB},${.04+(depth+1)*.065})`;ctx.lineWidth=.55;ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.lineTo(b[0],b[1]);ctx.stroke();}
    projected.map((p,i)=>[...p,i]).sort((a,b)=>a[2]-b[2]).forEach(([x,y,z,i])=>{const green=i%19===0;ctx.beginPath();ctx.arc(x,y,(green?1.65:.6)+(z+1)*.55,0,Math.PI*2);ctx.fillStyle=`rgba(${green?accentRGB:dotRGB},${.15+(z+1)*.3})`;ctx.fill();});
    const center=project([0,0,0],angle,tilt);ctx.strokeStyle=`rgba(${accentRGB},.4)`;ctx.lineWidth=.8;ctx.beginPath();ctx.moveTo(center[0]-7,center[1]);ctx.lineTo(center[0]+7,center[1]);ctx.moveTo(center[0],center[1]-7);ctx.lineTo(center[0],center[1]+7);ctx.stroke();
  }
  function loop(stamp){frame=0;if(!motionEnabled||!orbVisible||document.hidden)return;if(stamp-last>31){time+=Math.min((stamp-last)/1000,.05);last=stamp;draw();}frame=requestAnimationFrame(loop);}
  function syncOrb(){if(frame)cancelAnimationFrame(frame);frame=0;last=performance.now();if(motionEnabled&&orbVisible&&!document.hidden)frame=requestAnimationFrame(loop);else draw();}
  const resizeObserver=new ResizeObserver(()=>{const r=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,1.75);w=r.width;h=r.height;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx?.setTransform(dpr,0,0,dpr,0,0);draw();});resizeObserver.observe(canvas);
  new IntersectionObserver(entries=>{orbVisible=entries[0].isIntersecting;syncOrb();},{threshold:.02}).observe(canvas);
  $('.data-sculpture').addEventListener('pointermove',event=>{const r=canvas.getBoundingClientRect();pointerX=(event.clientX-r.left)/r.width-.5;pointerY=(event.clientY-r.top)/r.height-.5;if(!motionEnabled)draw();});
  $('.data-sculpture').addEventListener('pointerleave',()=>{pointerX=0;pointerY=0;});
  document.addEventListener('visibilitychange',syncOrb);
  document.addEventListener('portfolio:themechange',syncOrb);
  function applyMotion(){document.documentElement.classList.toggle('motion-paused',!motionEnabled);const toggle=$('#motion-toggle');toggle.textContent=motionEnabled?'Pause motion':'Enable motion';toggle.setAttribute('aria-pressed',String(!motionEnabled));syncOrb();document.dispatchEvent(new CustomEvent('portfolio:motionchange',{detail:{enabled:motionEnabled}}));}
  $('#motion-toggle').addEventListener('click',()=>{motionEnabled=!motionEnabled;try{localStorage.setItem('portfolio-motion',motionEnabled?'on':'off');}catch(_){}applyMotion();});
  mediaQuery.addEventListener('change',event=>{motionEnabled=!event.matches;applyMotion();});applyMotion();
})();
