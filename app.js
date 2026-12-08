(() => {
  'use strict';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const escape = (value) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const projects = window.PORTFOLIO_PROJECTS;
  const repoUrl = p => `https://github.com/takitamim/${encodeURIComponent(p.repo)}${p.branch ? '/tree/' + encodeURIComponent(p.branch) : ''}`;
  const visual = p => {
    const caption = `<div class="visual-caption"><span>${escape(p.name.toUpperCase())}</span><span></span></div>`;
    const bars = [32,60,44,78,55,88,68].map(h=>`<i style="height:${h}%"></i>`).join('');
    const waves = Array.from({length:33},(_,i)=>`<i style="--i:${i};--h:${Math.round(18+68*Math.abs(Math.sin(i*.63))*Math.sin(Math.PI*i/33))}"></i>`).join('');
    const art = {
      compression:'<div class="frame-stack"><div class="video-frame"></div><div class="video-frame"></div><div class="video-frame">▷</div></div>',
      census:`<div class="mini-window"><div class="mini-window-bar"><span>● ● ●</span><span>CENSUS / OVERVIEW</span></div><div class="mini-dashboard"><div class="mini-sidebar"><i></i><i></i><i></i><i></i></div><div class="mini-bars">${bars}</div></div></div>`,
      eve:'<div class="fusion-art"><div class="stream-boxes"><span>ENTITY</span><span>IMAGE + TEXT</span><span>EVIDENCE</span></div><span class="fusion-arrow">→</span><div class="fusion-core">FUSION</div></div>',
      mage:'<div class="mage-art"><span>IMAGE + CAPTION</span><div class="mage-pair"><span>CLIP</span><span>88 FEATURES</span><span>FUSION</span></div><strong>Context, without retrieval.</strong></div>',
      aero:'<img src="assets/aero-quadcopter.jpg" alt="Aero-Venom quadcopter on the ground" loading="lazy" width="1200" height="900">',
      patunet:'<div class="segmentation-art"></div>',
      audio:`<div class="wave-art">${waves}</div>`,
      mango:'<div class="leaf-art">❧<span>OBSERVE. RECORD. UNDERSTAND.</span></div>',
      beamforming:'<div class="beam-art"></div>'
    };
    return `<div class="project-visual visual-${p.visual}" aria-hidden="true">${caption}${art[p.visual]}<span class="visual-foot">${p.visual === 'aero' ? 'TEAM AIRCRAFT · AERO-VENOM' : 'CONCEPT ILLUSTRATION'}</span></div>`;
  };
  let filter = 'all';
  function renderProjects() {
    const query = $('#project-search').value.trim().toLowerCase();
    const shown = projects.filter(p => (filter==='all'||p.category===filter) && [p.title,p.name,p.summary,...p.stack].join(' ').toLowerCase().includes(query));
    $('#project-grid').innerHTML=shown.map(p=>`<article class="project-card"><button data-project="${p.id}" aria-label="Explore ${escape(p.name)}">${visual(p)}<div class="project-meta">${escape(p.label)}<span>·</span>${escape(p.year)}</div><h3 class="project-title">${escape(p.name)}<span class="arrow" aria-hidden="true">+</span></h3><p>${escape(p.summary)}</p><div class="project-stack">${p.stack.map(s=>`<span>${escape(s)}</span>`).join('')}</div></button></article>`).join('');
    $('#empty-state').hidden=shown.length>0;
    $('#project-status').textContent=`${shown.length} project${shown.length===1?'':'s'} shown.`;
  }
  $$('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
    filter=button.dataset.filter;
    $$('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    renderProjects();
  }));
  $('#project-search').addEventListener('input',renderProjects);
  renderProjects();
  $('.work-toolbar').hidden=false;
  $('#archive-list').innerHTML=window.PORTFOLIO_ARCHIVE.map(p=>`<article class="archive-row"><div><h3>${escape(p.name)}</h3><p>${escape(p.description)}</p></div><a href="${repoUrl(p)}" target="_blank" rel="noopener noreferrer">View code </a></article>`).join('');

  function renderCertificates(filter='all') {
    const shown=window.PORTFOLIO_CERTIFICATES.filter(c=>filter==='all'||c.category===filter);
    $('#certificate-grid').innerHTML=shown.map(c=>`<article class="certificate-card"><a class="certificate-preview" href="${c.pdf}" target="_blank" rel="noopener noreferrer" aria-label="Open ${escape(c.title)} certificate PDF"><img src="${c.image}" alt="${escape(c.title)} certificate awarded to Taki Tamim" loading="lazy" width="600" height="440"></a><div class="certificate-copy"><p class="certificate-issuer">${escape(c.issuer)}</p><h3>${escape(c.title)}</h3><p class="certificate-date">${escape(c.date)}</p><div class="certificate-links"><a href="${c.pdf}" target="_blank" rel="noopener noreferrer">View PDF</a>${c.verify?`<a href="${c.verify}" target="_blank" rel="noopener noreferrer">Verify credential</a>`:''}</div></div></article>`).join('');
    $('#certificate-status').textContent=`${shown.length} certificate${shown.length===1?'':'s'}`;
  }
  $$('[data-certificate-filter]').forEach(button=>button.addEventListener('click',()=>{
    $$('[data-certificate-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    renderCertificates(button.dataset.certificateFilter);
  }));
  renderCertificates();

  const dialog=$('#project-dialog');
  let returnFocus;
  function openProject(id,trigger) {
    const p=projects.find(p=>p.id===id); if(!p)return;
    returnFocus=trigger;
    const metrics=p.metrics?`<div class="case-metrics">${p.metrics.map(([v,l])=>`<div><strong>${escape(v)}</strong><span>${escape(l)}</span></div>`).join('')}</div>`:'';
    const link=p.repo?`<a class="button button-primary" href="${repoUrl(p)}" target="_blank" rel="noopener noreferrer">Explore repository </a>`:p.url?`<a class="button button-primary" href="${p.url}" target="_blank" rel="noopener noreferrer">${escape(p.linkLabel)} </a>`:`<a class="button button-primary" href="mailto:takitamim.12@gmail.com?subject=${encodeURIComponent(p.emailSubject)}">Discuss this project </a>`;
    $('#dialog-content').innerHTML=`<span class="eyebrow section-number">${escape(p.label)}</span><h2 id="dialog-title">${escape(p.name)}</h2><p>${escape(p.problem)}</p>${metrics}${p.contribution?`<h3>My contribution</h3><p>${escape(p.contribution)}</p>`:''}<h3>Method &amp; implementation</h3><ul>${p.approach.map(s=>`<li>${escape(s)}</li>`).join('')}</ul><div class="project-stack">${p.stack.map(s=>`<span>${escape(s)}</span>`).join('')}</div><div class="case-evidence"><p>${escape(p.evidence)}</p></div>${p.sources?`<div class="proof-links">${p.sources.map(s=>`<a href="${escape(s.url)}" target="_blank" rel="noopener noreferrer">${escape(s.label)}</a>`).join('')}</div>`:''}<div class="dialog-links">${link}<a class="text-link" href="assets/Taki_Tamim_Academic_Resume.pdf" target="_blank" rel="noopener noreferrer">View résumé</a></div>`;
    dialog.showModal();dialog.scrollTop=0;document.body.classList.add('modal-open');$('#close-dialog').focus();
  }
  document.addEventListener('click',event=>{const trigger=event.target.closest('[data-project]');if(trigger)openProject(trigger.dataset.project,trigger);});
  $('#close-dialog').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
  dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');returnFocus?.focus({preventScroll:true});});

  function showJourney(category) {
    $('#journey-content').innerHTML=window.PORTFOLIO_JOURNEY[category].map(item=>`<article class="journey-row"><span class="journey-date">${escape(item.date)}</span><div><h3>${escape(item.title)}</h3><div class="journey-org">${escape(item.org)}</div><ul>${item.items.map(x=>`<li>${escape(x)}</li>`).join('')}</ul></div><span class="journey-badge">${escape(item.badge)}</span></article>`).join('');
  }
  $$('[data-journey]').forEach(button=>button.addEventListener('click',()=>{$$('[data-journey]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));showJourney(button.dataset.journey);}));
  showJourney('experience');
  const menu=$('#menu-toggle');
  menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close menu':'Open menu');menu.textContent=open?'✕':'☰';$('#navigation').classList.toggle('open',open);});
  function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open menu');menu.textContent='☰';$('#navigation').classList.remove('open');}
  $$('#navigation a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
  $('#copy-email').addEventListener('click',async()=>{
    try{await navigator.clipboard.writeText('takitamim.12@gmail.com');$('#copy-status').textContent='Email address copied.';}
    catch{$('#copy-status').textContent='Select and copy: takitamim.12@gmail.com';}
  });
  $('#year').textContent=String(new Date().getFullYear());
  const progress=$('.scroll-progress');
  const updateProgress=()=>{const total=document.documentElement.scrollHeight-innerHeight;progress.style.width=`${total>0?(scrollY/total)*100:0}%`;};
  addEventListener('scroll',updateProgress,{passive:true});addEventListener('resize',updateProgress);updateProgress();
  if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){$$('#navigation a').forEach(a=>a.classList.toggle('active',a.hash===`#${entry.target.id}`));}}),{rootMargin:'-15% 0px -55% 0px'});$$('main section[id]').forEach(s=>observer.observe(s));}

  // Decorative orbital network; pauses offscreen, in a background tab, or on user request.
  const canvas=$('#orbit-canvas');const ctx=canvas.getContext('2d');const motionQuery=matchMedia('(prefers-reduced-motion: reduce)');
  let paused=motionQuery.matches,visible=true,raf=null,t=0,w=0,h=0,last=0;
  const motion=$('#motion-toggle');
  function motionUI(){document.documentElement.classList.toggle('paused',paused);motion.setAttribute('aria-pressed',String(paused));motion.setAttribute('aria-label',paused?'Play animations':'Pause animations');motion.title=paused?'Play animations':'Pause animations';motion.textContent=paused?'▷':'Ⅱ';}
  function draw(){if(!ctx||w<100||h<100)return;ctx.clearRect(0,0,w,h);const cx=w/2,cy=h/2,rx=w*.47,ry=h*.40;ctx.lineWidth=.7;ctx.strokeStyle='#82956455';for(let j=0;j<3;j++){ctx.beginPath();ctx.ellipse(cx,cy,rx-j*18,ry-j*10,-.4+j*.4,0,Math.PI*2);ctx.stroke();}for(let i=0;i<11;i++){const a=i*Math.PI*2/11+t*.08;const x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry;ctx.fillStyle=i%3===0?'#c5f36b':'#66754d';ctx.beginPath();ctx.arc(x,y,i%3===0?3:1.5,0,Math.PI*2);ctx.fill();}ctx.strokeStyle='#8ba36644';ctx.setLineDash([2,8]);ctx.beginPath();ctx.moveTo(0,h*.5);ctx.lineTo(w,h*.5);ctx.moveTo(w*.5,0);ctx.lineTo(w*.5,h);ctx.stroke();ctx.setLineDash([]);}
  function frame(now){raf=null;if(paused||!visible||document.hidden)return;if(last)t+=Math.min((now-last)/1000,.1);last=now;draw();raf=requestAnimationFrame(frame);}
  function sync(){if(raf!==null)cancelAnimationFrame(raf);raf=null;last=0;draw();if(!paused&&visible&&!document.hidden)raf=requestAnimationFrame(frame);}
  function resize(){const rect=canvas.getBoundingClientRect();w=rect.width;h=rect.height;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=w*dpr;canvas.height=h*dpr;ctx?.setTransform(dpr,0,0,dpr,0,0);draw();}
  motion.addEventListener('click',()=>{paused=!paused;motionUI();sync();});
  motionQuery.addEventListener('change',e=>{paused=e.matches;motionUI();sync();});
  addEventListener('resize',resize);document.addEventListener('visibilitychange',sync);
  if('IntersectionObserver' in window)new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();}).observe(canvas);
  resize();motionUI();sync();
})();
