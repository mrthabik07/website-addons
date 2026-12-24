(function(){
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const $=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const btn=(t,f)=>{const b=$(`<button type="button" class="ui-btn">${t}</button>`);b.onclick=f;return b};
let uid=0;
const inp=(label,extra='')=>`<input class="ui-in" aria-label="${label}" placeholder="${label}" ${extra}>`;
const UI={
'float-label':el=>{const id='f'+(++uid);el.append($(`<div class="ui-float"><input class="ui-in" id="${id}" placeholder=" "><label for="${id}">Your name</label></div>`))},
password:el=>{const i=$(inp('Password','type="password"'));el.append(i,btn('Show',e=>{const h=i.type==='password';i.type=h?'text':'password';e.target.textContent=h?'Hide':'Show'}))},
search:el=>{const i=$(inp('Search colours','type="search"')),o=$('<div aria-live="polite"></div>');i.oninput=()=>o.textContent=['Carbon black','Pearl white','Rosso corsa','Crimson red','Lemon'].filter(c=>c.toLowerCase().includes(i.value.toLowerCase())).join(', ')||'No match';el.append(i,o);i.oninput()},
validation:el=>{const i=$(inp('Email','type="email"')),o=$('<div aria-live="polite">Type your email</div>');i.oninput=()=>{const ok=i.value&&i.checkValidity()&&/\.\w{2,}$/.test(i.value);o.textContent=ok?'✓ Looks right':'✕ Enter it like name@site.com';i.style.borderColor=ok?'#3ddc84':'#ff6b78';i.setAttribute('aria-invalid',!ok)};el.append(i,o)},
code:el=>{const r=$('<div class="ui-row"></div>');for(let k=0;k<6;k++)r.append($(`<input class="ui-in ui-code" inputmode="numeric" maxlength="1" aria-label="Digit ${k+1}">`));const a=[...r.children];
 a.forEach((i,k)=>{i.oninput=()=>{i.value=i.value.replace(/\D/g,'');if(i.value&&a[k+1])a[k+1].focus()};i.onkeydown=e=>{if(e.key==='Backspace'&&!i.value&&a[k-1])a[k-1].focus()};i.onpaste=e=>{e.preventDefault();const d=e.clipboardData.getData('text').replace(/\D/g,'');a.forEach((x,j)=>x.value=d[j]||'')}});el.append(r)},
stepper:el=>{let n=1;const o=$('<b aria-live="polite">1</b>'),set=d=>{n=Math.max(1,Math.min(10,n+d));o.textContent=n};const r=$('<div class="ui-row"></div>'),m=btn('−',()=>set(-1)),p=btn('+',()=>set(1));m.setAttribute('aria-label','Less');p.setAttribute('aria-label','More');r.append(m,o,p);el.append(r)},
tags:el=>{const r=$('<div class="ui-row"></div>'),i=$(inp('Type a tag, press Enter'));const add=t=>{const b=$('<button type="button" class="ui-tag"></button>');b.textContent=t+' ×';b.setAttribute('aria-label','Remove '+t);b.onclick=()=>b.remove();r.append(b)};add('design');i.onkeydown=e=>{if(e.key==='Enter'&&i.value.trim()){add(i.value.trim());i.value=''}};el.append(r,i)},
'date-mask':el=>{const i=$(inp('Date DD/MM/YYYY','inputmode="numeric" maxlength="10"'));i.oninput=()=>{const d=i.value.replace(/\D/g,'').slice(0,8);i.value=[d.slice(0,2),d.slice(2,4),d.slice(4)].filter(Boolean).join('/')};el.append(i)}
};
function TR(el,k){
  let stage;
  if(k==='stack'){stage=$('<div class="tr-stack"><div>3</div><div>2</div><div>1</div></div>');el.append(stage,btn('Next card',()=>stage.prepend(stage.lastChild)));return}
  stage=$(`<div class="tr-box" data-k="${k}">${k}</div>`);el.append(stage,btn('Play',()=>{if(k==='shared'){stage.classList.toggle('big');return}el.classList.remove('go');void el.offsetWidth;el.classList.add('go')}));
}
const LD={spinner:'<div class="ld-spin"></div>',dots:'<div class="ld-dots"><i></i><i></i><i></i></div>',progress:'<div class="ld-track"><i></i></div>',skeleton:'<div class="ld-sk"></div><div class="ld-sk"></div><div class="ld-sk" style="width:55%"></div>',shimmer:'<div class="ld-ai">✦ Thinking…</div>',ring:'<svg class="ld-ring" viewBox="0 0 36 36"><circle cx="18" cy="18" r="15.9" stroke="#2b2d2f"/><circle class="f" cx="18" cy="18" r="15.9"/></svg>',pull:'<div class="ld-pull"><b></b>Pull to refresh</div>',morph:'<div class="ld-morph"></div>'};
function NT(el,k){
  let count=0,timer;
  const show=(cls,html,ms)=>{const n=$(`<div class="nt ${cls}" role="status">${html}</div>`);el.append(n);if(ms)setTimeout(()=>n.remove(),ms);return n};
  if(k==='live'){el.append($('<div class="nt nt-live"><i></i>Live now</div>'));return}
  if(k==='badge'){const b=btn('Inbox',()=>{b.querySelector('span').textContent=++count});b.style.position='relative';b.append($('<span class="nt-badge">0</span>'));el.append(b);return}
  if(k==='dialog'){const d=$('<dialog aria-label="Confirm"><p>Delete this demo item?</p><form method="dialog" class="ui-row"><button class="ui-btn">Cancel</button><button class="ui-btn">Delete</button></form></dialog>');el.append(btn('Open dialog',()=>d.showModal()),d);return}
  el.append(btn('Show',()=>{
    if(k==='toast'){el.querySelector('.nt')?.remove();show('nt-toast','Saved (demo)',2500)}
    else if(k==='push'){el.querySelector('.nt')?.remove();show('nt-push','<b>Website</b><br>New message (demo)',3000)}
    else if(k==='inline'){el.querySelector('.nt')?.remove();show('','⚠ Check this field')}
    else if(k==='stacked'){show('',`Notice ${++count}`);const a=el.querySelectorAll('.nt');if(a.length>2)a[0].remove()}
    else{el.querySelector('.nt')?.remove();clearInterval(timer);let p=0;const n=show('','Uploading (demo) <progress max="100" value="0"></progress>');timer=setInterval(()=>{p+=10;n.querySelector('progress').value=p;if(p>=100){clearInterval(timer);n.textContent='Done (demo)'}},250)}
  }));
}
const GL='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&';
function TX(el){
  const k=el.dataset.text,text=el.dataset.src||(el.dataset.src=el.textContent.trim());
  clearInterval(el._t);el.classList.remove('run');el.innerHTML='';el.setAttribute('aria-label',text);
  const s=document.createElement('span');s.setAttribute('aria-hidden','true');el.append(s);s.textContent=text;
  if(k==='stagger')s.innerHTML='',text.split(' ').forEach((w,i)=>{const x=document.createElement('span');x.className='w';x.style.setProperty('--i',i);x.textContent=w;s.append(x,' ')});
  if(['flip','wave','blur-bounce'].includes(k)){s.textContent='';[...text].forEach((c,i)=>{const x=document.createElement('span');x.className='ch';x.style.setProperty('--i',i);x.textContent=c;s.append(x)})}
  if(!reduce){
    let i=0;const n=text.length;
    if(k==='typewriter'){s.textContent='\u00a0';el._t=setInterval(()=>{s.textContent=text.slice(0,++i);if(i>=n)clearInterval(el._t)},90)}
    if(k==='scramble'||k==='decode'){el._t=setInterval(()=>{i+=.4;s.textContent=[...text].map((c,j)=>j<i||c===' '?c:k==='decode'?'▮':GL[Math.random()*GL.length|0]).join('');if(i>=n)clearInterval(el._t)},50)}
    if(k==='countup'){const m=text.match(/\d+/);if(m){el._t=setInterval(()=>{i+=1;s.textContent=text.replace(m[0],Math.round(m[0]*Math.min(1,i/40)));if(i>=40)clearInterval(el._t)},35)}}
  }
  void el.offsetWidth;el.classList.add('run');
}
function init(){
  document.querySelectorAll('[data-ui]').forEach(e=>UI[e.dataset.ui]?.(e));
  document.querySelectorAll('[data-tr]').forEach(e=>TR(e,e.dataset.tr));
  document.querySelectorAll('[data-load]').forEach(e=>{e.setAttribute('role','status');e.setAttribute('aria-label','Loading');e.innerHTML=LD[e.dataset.load]||''});
  document.querySelectorAll('[data-note]').forEach(e=>NT(e,e.dataset.note));
  const io=new IntersectionObserver(a=>a.forEach(x=>{if(x.isIntersecting){TX(x.target);io.unobserve(x.target)}}));
  document.querySelectorAll('[data-text]').forEach(e=>{e.tabIndex=0;e.title='Click to replay';e.onclick=()=>TX(e);e.onkeydown=v=>{if(v.key==='Enter')TX(e)};io.observe(e)});
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
