/* Location Intelligence page.
   Shows the HDFC Capital location intelligence site (location-intelligence/index.html) inside Saarthi.
   The frame lives just after #app and is never redrawn, so a report in progress survives Saarthi re-renders. */
(() => {
 'use strict';
 const SRC = 'location-intelligence/index.html?embed=saarthi';
 let host = null, frame = null, foot = null;
 const app = document.getElementById('app');
 const onPage = () => (window.Saarthi?.ui?.page === 'location') && !document.documentElement.classList.contains('hc-locked');

 function ensure() {
  if (host) return;
  host = document.createElement('section');
  host.id = 'li89-host';
  host.setAttribute('aria-label', 'Location Intelligence');
  frame = document.createElement('iframe');
  frame.id = 'li89-frame';
  frame.title = 'Location Intelligence';
  frame.src = SRC;
  frame.setAttribute('allow', 'fullscreen; clipboard-write');
  foot = document.createElement('div');
  foot.className = 'li89-foot';
  host.append(frame, foot);
  app.after(host);
 }
 function fit() {
  if (!host) return;
  const cs = getComputedStyle(app);
  host.style.marginLeft = cs.marginLeft; host.style.marginRight = cs.marginRight;
  host.style.paddingLeft = cs.paddingLeft; host.style.paddingRight = cs.paddingRight;
  const head = document.querySelector('.site-header');
  host.style.setProperty('--li89-head', (head ? head.getBoundingClientRect().height : 80) + 'px');
 }
 function sync() {
  const on = onPage();
  if (on) ensure();
  if (!host) return;
  host.hidden = !on;
  if (!on) return;
  fit();
  const f = app.querySelector('.hx-footer');      // Saarthi's small page footer goes below the frame
  foot.innerHTML = f ? f.outerHTML : '';
 }

 function frameDoc() { try { return frame.contentDocument; } catch { return null; } }
 function whenReady(fn) {
  const d = frameDoc();
  if (d && d.readyState === 'complete' && d.querySelector('[data-go]')) return fn(d);
  frame.addEventListener('load', () => setTimeout(() => fn(frameDoc()), 300), { once: true });
 }
 function go(key) {
  if (!onPage()) return;
  ensure(); sync();
  host.scrollIntoView({ block: 'start', behavior: 'smooth' });
  whenReady(d => {
   if (!d) return;
   const w = frame.contentWindow, route = d.body.dataset.route;
   const click = q => { const el = d.querySelector(q); if (el) el.click(); };
   if (key === 'li-generate') { if (route !== 'build') click('[data-go="build"]'); return; }
   if (route !== 'home') click('[data-go="home"]');
   setTimeout(() => {
    if (key === 'li-covers') click('[data-scroll="capabilities"]');
    else if (key === 'li-how') click('[data-scroll="how"]');
    else w.scrollTo({ top: 0, behavior: 'smooth' });
   }, route !== 'home' ? 250 : 0);
  });
 }
 window.LocationIntel89 = { go, sync };

 const previous = window.render;
 window.render = function () { previous(); sync(); };
 if (window.Saarthi) window.Saarthi.render = window.render;
 window.addEventListener('hashchange', () => requestAnimationFrame(sync));
 window.addEventListener('resize', fit);
 new MutationObserver(sync).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
 if (onPage()) window.render(); else sync();
})();
