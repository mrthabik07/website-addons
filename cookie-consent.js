/* Cookie consent. Add: <script src="cookie-consent.js" data-policy="/cookies.html" defer></script>
   Block a tracker until accepted: <script type="text/plain" data-consent src="..."></script>
   Reopen: <button data-cookie-settings>Cookie settings</button> */
(function(){
const policy=document.currentScript&&document.currentScript.dataset.policy,KEY='wa-consent';
const read=()=>{try{return localStorage.getItem(KEY)}catch(e){return null}};
function run(){document.querySelectorAll('script[type="text/plain"][data-consent]').forEach(o=>{const s=document.createElement('script');
  for(const a of o.attributes)if(a.name!=='type'&&a.name!=='data-consent')s.setAttribute(a.name,a.value);
  s.async=false;s.text=o.text;o.replaceWith(s)})}
function show(){
  if(document.getElementById('wa-cookie'))return;
  const d=document.createElement('div');d.id='wa-cookie';d.setAttribute('role','dialog');d.setAttribute('aria-label','Cookie choice');
  d.style.cssText='position:fixed;left:12px;right:12px;bottom:12px;max-width:560px;margin:auto;z-index:9999;background:#17171e;color:#fff;border:1px solid #555;border-radius:12px;padding:16px;font:15px/1.5 system-ui,sans-serif';
  d.innerHTML='<p style="margin:0 0 12px">We use essential storage to run this site. Optional cookies load only if you accept.</p><div style="display:flex;gap:10px"></div>';
  if(policy){const a=document.createElement('a');a.href=policy;a.textContent=' Cookie policy';a.style.color='#ff8a94';d.firstChild.append(a)}
  [['Reject','no'],['Accept','yes']].forEach(([label,v])=>{const b=document.createElement('button');b.type='button';b.textContent=label;
    b.style.cssText='flex:1;min-height:44px;border-radius:8px;border:1px solid #fff;background:#fff;color:#111;font:700 15px system-ui;cursor:pointer';
    b.onclick=()=>{const was=read();try{localStorage.setItem(KEY,v)}catch(e){}d.remove();if(v==='yes')run();else if(was==='yes')location.reload()};d.lastChild.append(b)});
  document.body.append(d);
}
function init(){const c=read();if(c==='yes')run();else if(c!=='no')show();
  document.addEventListener('click',e=>{if(e.target.closest('[data-cookie-settings]'))show()})}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
