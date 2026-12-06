/* Location Intelligence page.
   The HDFC Capital location intelligence site (location-intelligence/index.html) fills the whole page under
   Saarthi's header, with one scroll, Saarthi's type and colours, and Saarthi's footer at its end.
   It lives outside #app and is never redrawn, so a report in progress survives Saarthi re-renders. */
(() => {
 'use strict';
 const SRC = 'location-intelligence/index.html?embed=saarthi&v=96';
 const root = document.documentElement, app = document.getElementById('app');
 let host = null, frame = null;
 const onPage = () => (window.Saarthi?.ui?.page === 'location') && !root.classList.contains('hc-locked');

 /* Saarthi's footer, captured with its look so it can close the embedded page exactly as on other pages */
 const PROPS = ['display','grid-template-columns','column-gap','row-gap','justify-content','align-items','flex-wrap','flex-direction',
  'max-width','margin-top','margin-right','margin-bottom','margin-left','padding-top','padding-right','padding-bottom','padding-left',
  'border-top','border-bottom','background-color','color','font-family','font-size','font-weight','line-height','letter-spacing',
  'text-transform','text-align','box-sizing'];
 function snapshot(src) {
  if (!src) return '';
  const clone = src.cloneNode(true), a = [src, ...src.querySelectorAll('*')], b = [clone, ...clone.querySelectorAll('*')];
  a.forEach((el, i) => { const cs = getComputedStyle(el); b[i].style.cssText = PROPS.map(p => p + ':' + cs.getPropertyValue(p)).join(';'); b[i].removeAttribute('class'); b[i].removeAttribute('id'); });
  clone.style.display = 'block';   // Saarthi hides this footer on its public home page; here it always shows
  return clone.outerHTML;
 }
 const pageFoot = '<div style="max-width:1280px;margin:0 auto;padding:0 40px 40px;box-sizing:content-box"><div style="display:flex;justify-content:space-between;border-top:1px solid #DFE2D5;margin-top:40px;padding-top:18px;font:400 10px/15px Inter,ui-sans-serif,-apple-system,BlinkMacSystemFont,\'Segoe UI\',Arial,sans-serif;letter-spacing:.2px;color:#889080"><span>HC SAARTHI</span><span>© HDFC Capital Advisors Limited</span></div></div>';

 /* The embedded site may sit on another origin (for example inside a preview frame), so everything goes by message */
 let ready = false, queued = null;
 function send(msg) { try { frame.contentWindow.postMessage(msg, '*'); } catch {} }
 function fillFoot() { send({ type: 'saarthi:foot', html: pageFoot + snapshot(document.querySelector('.sh34-workspace-footer')) }); }
 window.addEventListener('message', e => {
  if (!frame || e.source !== frame.contentWindow || !e.data || e.data.type !== 'li:ready') return;
  ready = true; fillFoot();
  if (queued) { send({ type: 'saarthi:go', key: queued }); queued = null; }
 });
 function ensure() {
  if (host) return;
  host = document.createElement('section');
  host.id = 'li89-host';
  host.setAttribute('aria-label', 'Location Intelligence');
  frame = document.createElement('iframe');
  frame.id = 'li89-frame';
  frame.title = 'Location Intelligence';
  frame.name = 'saarthi-li';   // tells the embedded site it is inside Saarthi, even if the address loses its ?embed part
  frame.src = SRC;
  frame.setAttribute('allow', 'fullscreen; clipboard-write');
  frame.addEventListener('load', () => setTimeout(fillFoot, 50));
  host.append(frame);
  app.after(host);
 }
 function fit() {
  if (!host) return;
  const head = document.querySelector('.site-header');
  host.style.setProperty('--li89-head', Math.max(0, head ? head.getBoundingClientRect().bottom : 80) + 'px');
 }
 function sync() {
  const on = onPage();
  const was = root.classList.contains('li89-on');
  root.classList.toggle('li89-on', on);
  if (on) ensure();
  if (!host) return;
  host.hidden = !on;
  if (on) { if (!was) window.scrollTo(0, 0); fit(); }
 }

 function go(key) {
  if (!onPage()) return;
  ensure(); sync();
  if (ready) send({ type: 'saarthi:go', key }); else queued = key;
 }
 window.LocationIntel89 = { go, sync };

 const previous = window.render;
 window.render = function () { previous(); sync(); };
 if (window.Saarthi) window.Saarthi.render = window.render;
 window.addEventListener('hashchange', () => requestAnimationFrame(sync));
 window.addEventListener('resize', fit);
 new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['class'] });
 if (onPage()) window.render(); else sync();
})();
