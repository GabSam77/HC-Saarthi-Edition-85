(() => {
 const nav = document.getElementById('navigation');
 const panel = document.createElement('div');
 panel.id='menu89-panel';
 panel.hidden=true;
 panel.setAttribute('aria-label','Page sections');
 document.querySelector('.site-header').append(panel);
 const menus={
  home:[['About Saarthi','why'],['About HDFC Capital','about'],['Membership options','membership']],
  research:[['Latest research',[['Videos','.r59-videos'],['Reports','.r59-reports']]],
   ['Research topics',[['Infrastructure research','r42-infra'],['Micro-market data & trends','r42-market'],['Developer & project intelligence','r42-dev'],['Macro research','r42-macro'],['Thematic research','r42-theme'],['Policy, regulatory & tax updates','r42-policy'],['Custom research requests','r42-custom']]],['What you follow','r42-cover-h']],
  location:[['Overview','li-top'],['What a report covers','li-covers'],['How it works','li-how'],['Generate a report','li-generate']],
  opportunities:['Co-investments','Upcoming projects','Income-generating assets','Special situations','Online bond platform'].map((title,i)=>[title,'op-type-'+i]),
  portfolio:[['Overview','overview'],['Assets',[['Asset register','assets'],['My documents','documents'],['My services','services']]],['Returns & scenarios',[['Returns','returns'],['Scenarios','scenarios']]],['Cash flow','cash']],
  services:serviceGroups.map(([title,items])=>[title,items.map(name=>[name,name])])
 };
 let active=null, timer;
 function close(){
  clearTimeout(timer);
  active?.querySelector('button')?.setAttribute('aria-expanded','false');
  panel.hidden=true;
  active=null;
 }
 function entries(page,items){
  return items.map(([name,value])=>{
   if(Array.isArray(value))return '<details><summary>'+esc(name)+'</summary><div>'+entries(page,value)+'</div></details>';
   if(page==='services'&&comingServices.has(name))return '<span class="menu89-soon">'+esc(name)+' <small>Coming soon</small></span>';
   return '<a href="#'+page+'?section='+encodeURIComponent(value)+'">'+esc(name)+'</a>';
  }).join('');
 }
 function show(tab){
  clearTimeout(timer);
  if(active===tab)return;
  close();active=tab;
  const page=tab.dataset.menuPage;
  panel.innerHTML=entries(page,menus[page]);
  panel.hidden=false;
  tab.querySelector('button').setAttribute('aria-expanded','true');
  const rect=tab.getBoundingClientRect();
  panel.style.left=Math.max(8,Math.min(rect.left,document.documentElement.clientWidth-panel.offsetWidth-8))+'px';
  panel.style.top=rect.bottom+'px';
  panel.style.maxHeight=Math.max(120,window.innerHeight-rect.bottom-12)+'px';
 }
 nav.addEventListener('pointerover',e=>{
  const tab=e.target.closest('.menu89-tab');
  if(tab&&e.pointerType==='mouse')show(tab);
 });
 function leave(e){if(e.pointerType==='mouse')timer=setTimeout(close,180)}
 nav.addEventListener('pointerleave',leave);
 panel.addEventListener('pointerenter',()=>clearTimeout(timer));
 panel.addEventListener('pointerleave',leave);
 function expand(d){panel.querySelectorAll('details').forEach(other=>{other.open=other===d})}
 panel.addEventListener('pointerover',e=>{const s=e.target.closest('summary');if(s&&e.pointerType==='mouse')expand(s.parentElement)});
 panel.addEventListener('click',e=>{const s=e.target.closest('summary');if(s){e.preventDefault();expand(s.parentElement)}});
 nav.addEventListener('click',e=>{
  const b=e.target.closest('.menu89-toggle');
  if(!b){close();return}
  if(active===b.parentElement&&e.detail===0)close();else if(active===b.parentElement&&matchMedia('(hover:none)').matches)close();else show(b.parentElement);
  if(!panel.hidden&&e.detail===0)panel.querySelector('a,summary')?.focus();
 });
 document.addEventListener('pointerdown',e=>{if(!panel.contains(e.target)&&!nav.contains(e.target))close()});
 document.addEventListener('focusin',e=>{if(!panel.contains(e.target)&&!nav.contains(e.target))close()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active){const b=active.querySelector('button');close();b.focus()}});
 window.addEventListener('resize',close);
 function target(){
  close();
  const [page,query]=location.hash.slice(1).split('?');
  const key=new URLSearchParams(query).get('section');
  if(!key||!menus[page]||document.documentElement.classList.contains('hc-locked'))return;
  const contains=items=>items.some(([,v])=>Array.isArray(v)?contains(v):v===key);
  if(!contains(menus[page]))return;
  if(page==='portfolio'){window.CIOModel.state.tab=key;window.render();return}
  if(page==='location'){window.LocationIntel89?.go(key);return}
  if(page==='services'&&!comingServices.has(key)){serviceForm(key);return}
  const node=key.startsWith('.')?document.querySelector(key):document.getElementById(key);
  if(node){node.scrollIntoView({block:'start'});node.setAttribute('tabindex','-1');node.focus({preventScroll:true})}
 }
 window.addEventListener('hashchange',()=>requestAnimationFrame(target));
 panel.addEventListener('click',e=>{const a=e.target.closest('a');if(a?.hash===location.hash){e.preventDefault();target()}else if(a)close()});
 document.querySelector('#gate63-form')?.addEventListener('submit',()=>requestAnimationFrame(target));
 requestAnimationFrame(target);
})();
