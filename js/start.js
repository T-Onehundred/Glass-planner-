/* ================= start ================= */
{ if(S.prefs.calm)document.documentElement.classList.add('calm');if(S.sess)S.sess.busy=0;
  Sky.init();$('#findBtn').innerHTML=ic('search')+ic('x');$('#orb').innerHTML=ic('plus');$('#bar').innerHTML=`<div class="base" role="tablist" aria-label="Sections">${TABS.map((t,i)=>`<button role="tab" data-i="${i}">${ic(t[1])}${t[2]}</button>`).join('')}</div><div class="lens" aria-hidden="true"><div class="copy">${TABS.map(t=>`<span>${ic(t[1])}${t[2]}</span>`).join('')}</div></div>`;
  const want=TABS.some(t=>t[0]===location.hash.slice(1))?location.hash.slice(1):'home';
  $$('.view').forEach(v=>v.classList.toggle('on',v.id==='v-home'));renderHome();$('#ava').textContent=initial(S.name);
  navSync=lens($('#bar'),4,()=>TABS.findIndex(t=>t[0]===shown),i=>go(TABS[i][0]),5);navSync(true);
  $('#ava').onclick=settings;$('#findBtn').onclick=()=>search(!find.open);$('#q').addEventListener('input',e=>results(e.target.value));$('#find').addEventListener('submit',e=>{e.preventDefault();const f=hitFns[0];if(f&&$('#q').value){search(false);f()}});$('#hits').addEventListener('click',e=>{const b=e.target.closest('[data-h]');if(b){const f=hitFns[b.dataset.h];search(false);f()}});
  addEventListener('pointerdown',e=>{if(find.open&&!e.target.closest('#find,#hits'))search(false)});
  magnet();
  /* opening: the sky runs from first light to now while the star fills to where the day has got to */
  const t0=hourNow();if(calm()){View.t.land();paint();setStar(true)}else{View.t.x=Math.max(0,t0-8);paint();star.fill(0,true);setTimeout(()=>{setStar();star.lv.v+=.4;star.slosh(1.9);toNow();if(MODE&&!S.seen.bar)setTimeout(()=>{if(View.scrub||shown!=='home'||open)return;S.seen.bar=1;save();View.t.v+=9;toNow()},3600)},260)}
  if(MODE&&want!=='home')go(want);if(!MODE)welcome();
  if(S.focus)beat();
  let sy=scrollY,st=performance.now();addEventListener('scroll',()=>{const n=performance.now(),v=(scrollY-sy)/Math.max(8,n-st);sy=scrollY;st=n;const tp=$('.top');if(!find.open){if(scrollY<60||v<-.25)tp.classList.remove('away');else if(v>.12)tp.classList.add('away')}if(calm())return;const V=shown==='home'?star:shown==='health'?heart:null;if(V&&scrollY<420){V.tl.v+=clamp(v*.16,-.5,.5);V.am.v+=clamp(Math.abs(v)*.05,0,.12);wake(V.key)}},{passive:true});
  let rw=innerWidth;addEventListener('resize',()=>{Sky.size();if(innerWidth!==rw){rw=innerWidth;star.size();heart&&heart.size();navSync(true);planSync&&planSync(true);moodSync&&moodSync(true)}paint()});
  setInterval(()=>{if(!View.scrub&&!document.hidden){if(isoOf(new Date())!==TODAY&&!wstar){save();location.reload();return}View.t.x=View.t.to=hourNow();paint();if(!open&&!(document.activeElement&&document.activeElement.value))renderToday()}},30000);
  /* back from another app: if the day has turned, start the new one. If the planner is open twice, the last change wins on both */
  document.addEventListener('visibilitychange',()=>{if(document.hidden){save();return}if(isoOf(new Date())!==TODAY&&!wstar)location.reload();else if(!View.scrub)toNow()});addEventListener('pagehide',save);
  /* the back button can bring back a frozen copy: load what was really saved, and don't write the old one over it */
  addEventListener('pageshow',e=>{if(e.persisted&&MODE){MODE=null;location.reload()}});
  addEventListener('storage',e=>{if(!MODE||e.key!==keyOf(MODE)||!e.newValue)return;try{const n=JSON.parse(e.newValue);if(n&&n.v===1){S=n;dress();/* a sheet left open here is about the old copy, so it closes without a word */if(open){open.onShut=null;shut(true)}renderAll()}}catch(q){}});
  updates();
  document.fonts&&document.fonts.ready.then(()=>{wide.ok=1;navSync(true);tube()});
}
