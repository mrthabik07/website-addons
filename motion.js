(function(){
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const h=s=>{const t=document.createElement('template');t.innerHTML=s.trim();return t.content.firstChild};
const an=(e,k,o=600)=>reduce?null:e.animate(k,typeof o==='number'?{duration:o,easing:'cubic-bezier(.2,.8,.2,1)'}:o);
const b=(t,f)=>{const x=h(`<button type="button" class="m-b">${t}</button>`);if(f)x.onclick=()=>f(x);return x};
const row=()=>h('<div class="m-row"></div>');
/* FLIP: move items smoothly after a reorder */
function flip(box,change){const old=new Map([...box.children].map(c=>[c,c.getBoundingClientRect()]));change();
  [...box.children].forEach(c=>{const a=old.get(c),n=c.getBoundingClientRect();if(a)an(c,[{transform:`translate(${a.left-n.left}px,${a.top-n.top}px)`},{transform:'none'}],400)})}
const MO={
'button-press':el=>el.append(b('Press me',x=>an(x,[{transform:'scale(.9)'},{transform:'scale(1.05)'},{transform:'none'}],300))),
'tab-indicator':el=>{const r=row(),ind=h('<i class="m-ind"></i>');r.style.position='relative';r.style.paddingBottom='6px';
  const go=x=>{ind.style.left=x.offsetLeft+'px';ind.style.width=x.offsetWidth+'px';[...r.querySelectorAll('button')].forEach(y=>y.setAttribute('aria-pressed',y===x))};
  ['Home','Work','About'].forEach(t=>{const x=b(t,go);x.style.background='none';r.append(x)});r.append(ind);el.append(r);requestAnimationFrame(()=>go(r.firstChild))},
'number-counter':el=>{let n=0;const o=h('<b style="font-size:44px">0</b>');el.append(o,b('Add 25',()=>{const from=n;n+=25;const s=performance.now();(function f(t){const p=reduce?1:Math.min(1,(t-s)/600);o.textContent=Math.round(from+(n-from)*p);if(p<1)requestAnimationFrame(f)})(s)}))},
'expanding-cards':el=>{const r=row();r.style.cssText='width:100%;flex-wrap:nowrap';[1,2,3].forEach(i=>{const c=h(`<button type="button" class="m-card" aria-expanded="${i===1}">${i}</button>`);c.onclick=()=>[...r.children].forEach(y=>y.setAttribute('aria-expanded',y===c));r.append(c)});el.append(r)},
'magnetic-button':el=>{const x=b('Come closer');x.style.transition='transform .15s';el.append(x);el.onpointermove=e=>{if(reduce)return;const r=el.getBoundingClientRect();x.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.25}px,${(e.clientY-r.top-r.height/2)*.25}px)`};el.onpointerleave=()=>x.style.transform=''},
'mouse-spotlight':el=>{el.append(h('<b>Move or tap here</b>'));el.onpointermove=el.onpointerdown=e=>{const r=el.getBoundingClientRect();el.style.background=`radial-gradient(140px at ${e.clientX-r.left}px ${e.clientY-r.top}px,#7a0d1c,#0e0e10)`}},
'icon-morph':el=>{const x=h('<button type="button" class="m-b m-ic" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i></button>');x.onclick=()=>x.setAttribute('aria-expanded',x.getAttribute('aria-expanded')!=='true');el.append(x)},
'expanding-button':el=>{const x=b('+',y=>{const o=y.textContent==='+';const w=y.offsetWidth;y.textContent=o?'+ New project':'+';an(y,[{width:w+'px'},{width:y.offsetWidth+'px'}],300)});x.setAttribute('aria-label','Add');el.append(x)},
'slide-direction':el=>{let n=1;const c=h('<div class="m-box">1</div>'),r=row();const go=d=>{n+=d;c.textContent=n;an(c,[{transform:`translateX(${d*90}px)`,opacity:0},{transform:'none',opacity:1}],400)};r.append(b('Back',()=>go(-1)),b('Next',()=>go(1)));el.append(c,r)},
'animated-sorting':el=>{const r=row();r.style.cssText='height:110px;align-items:flex-end;flex-wrap:nowrap';[60,30,100,45,80].forEach(v=>r.append(h(`<i class="m-bar" data-v="${v}" style="height:${v}px"></i>`)));let up=true;el.append(r,b('Sort',()=>{flip(r,()=>[...r.children].sort((a,c)=>(a.dataset.v-c.dataset.v)*(up?1:-1)).forEach(x=>r.append(x)));up=!up}))},
'drag-drop':el=>{const l=h('<div style="display:flex;flex-direction:column;gap:6px"></div>');let drag;['Design','Build','Launch'].forEach(t=>{const i=h(`<div class="m-li" draggable="true"><span>${t}</span><button type="button" aria-label="Move ${t} up">↑</button><button type="button" aria-label="Move ${t} down">↓</button></div>`);const [u,d]=i.querySelectorAll('button');
  u.onclick=()=>{if(i.previousElementSibling)flip(l,()=>l.insertBefore(i,i.previousElementSibling));u.focus()};d.onclick=()=>{if(i.nextElementSibling)flip(l,()=>l.insertBefore(i.nextElementSibling,i));d.focus()};
  i.ondragstart=e=>{drag=i;e.dataTransfer.setData('text',t)};i.ondragover=e=>e.preventDefault();i.ondrop=e=>{e.preventDefault();if(drag&&drag!==i&&drag.parentNode===l)flip(l,()=>l.insertBefore(drag,drag.compareDocumentPosition(i)&4?i.nextSibling:i))};l.append(i)});el.append(l)},
'interruptible':el=>{const c=h('<div class="m-box" style="transition:transform 1.5s">Tap fast</div>');let r=false;c.style.transform='translateX(-90px)';el.append(c,b('Toggle',()=>{r=!r;c.style.transform=`translateX(${r?90:-90}px)`}))},
'animated-undo':el=>{const item=h('<div class="m-li" style="padding:10px 14px"><span>Draft note</span></div>'),undo=h('<div class="m-row"></div>');const del=b('Delete',x=>{item.hidden=true;x.disabled=true;const u=b('Undo',()=>{item.hidden=false;x.disabled=false;undo.innerHTML='';an(item,[{opacity:0,transform:'translateX(-60px)'},{opacity:1,transform:'none'}],400)});undo.append(h('<span role="status">Deleted</span>'),u)});el.append(item,del,undo)}
};
const K=(f,t)=>[f,t||{}];
const FX={
'zoom-through':K([{transform:'scale(1)',opacity:1},{transform:'scale(5)',opacity:0,offset:.5},{transform:'scale(.2)',opacity:0,offset:.51},{transform:'scale(1)',opacity:1}],1100),
'pop-in':K([{transform:'scale(0)'},{transform:'scale(1.2)'},{transform:'scale(1)'}]),
'liquid-transition':K([{clipPath:'ellipse(0% 0% at 50% 100%)'},{clipPath:'ellipse(60% 55% at 50% 65%)',offset:.55},{clipPath:'ellipse(100% 100% at 50% 50%)'}],1100),
'mask-transition':K([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],900),
'shape-morph':K([{borderRadius:'14px'},{borderRadius:'50%',transform:'rotate(180deg)'},{borderRadius:'14px',transform:'rotate(360deg)'}],1500),
'glitch':K([{transform:'none',filter:'none'},{transform:'translateX(-8px) skewX(12deg)',filter:'hue-rotate(90deg)'},{transform:'translateX(8px) skewX(-12deg)',filter:'hue-rotate(-90deg)'},{transform:'none',filter:'none'}],450),
'shape-transition':K([{borderRadius:'50%',width:'40px',height:'40px'},{borderRadius:'14px',width:'220px',height:'96px'},{borderRadius:'14px',width:'96px',height:'96px'}],1200),
'motion-trail':K([{transform:'translateX(-130px)',boxShadow:'-30px 0 0 #dc143c88,-60px 0 0 #dc143c55,-90px 0 0 #dc143c22'},{transform:'translateX(0)',boxShadow:'0 0 0 #dc143c00,0 0 0 #dc143c00,0 0 0 #dc143c00'}],900),
'flip':K([{transform:'perspective(600px) rotateY(0)'},{transform:'perspective(600px) rotateY(360deg)'}],900),
'liquid-motion':K([{borderRadius:'50%'},{borderRadius:'60% 40% 30% 70%/60% 30% 70% 40%'},{borderRadius:'30% 60% 70% 40%/50% 60% 30% 60%'},{borderRadius:'50%'}],2200),
'overshoot':K([{transform:'translateX(-140px)'},{transform:'translateX(30px)'},{transform:'translateX(-10px)'},{transform:'none'}],800),
'impact-shake':K([{transform:'translateY(-90px)'},{transform:'none',offset:.4},{transform:'translateX(-9px)',offset:.55},{transform:'translateX(9px)',offset:.7},{transform:'translateX(-4px)',offset:.85},{transform:'none'}],700)
};
const NAMES={'count-up':1,'particles':1,'kinetic-typography':1,'parallax':1,'burst':1,'typewriter':1,'line-draw':1,'light-sweep':1};
function fx(el,k){
  let box=h(`<div class="m-box">${k==='glitch'?'ERROR':'MT'}</div>`),play;
  if(FX[k]){play=()=>an(box,...FX[k])}
  else if(k==='count-up'){box.textContent='0';play=()=>{const s=performance.now();(function f(t){const p=reduce?1:Math.min(1,(t-s)/900);box.textContent=Math.round(100*p);if(p<1)requestAnimationFrame(f)})(s)}}
  else if(k==='particles'||k==='burst'){play=()=>{if(reduce)return;const n=k==='burst'?14:36;for(let i=0;i<n;i++){const d=h('<i style="position:absolute;left:50%;top:40%;width:7px;height:7px;border-radius:50%;background:#ffcc00;pointer-events:none"></i>');el.append(d);const a=k==='burst'?i/n*6.283:Math.random()*6.283,r=k==='burst'?90:30+Math.random()*120;const x=an(d,[{transform:'none',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) scale(.3)`,opacity:0}],k==='burst'?600:1300);x.onfinish=()=>d.remove()}}}
  else if(k==='kinetic-typography'){box=h('<div style="font:900 32px system-ui;display:flex;gap:10px"><span>MOVE</span><span>WITH</span><span>TYPE</span></div>');play=()=>[...box.children].forEach((s,i)=>an(s,[{transform:`translateY(${i%2?60:-60}px) scale(1.8)`,opacity:0},{transform:'none',opacity:1}],{duration:600,delay:i*200,fill:'backwards'}))}
  else if(k==='typewriter'){box=h('<b style="font:700 24px ui-monospace,monospace"></b>');let id;play=()=>{clearInterval(id);const t='Hello, world.';let i=reduce?t.length-1:0;box.textContent='';id=setInterval(()=>{box.textContent=t.slice(0,++i);if(i>=t.length)clearInterval(id)},90)}}
  else if(k==='line-draw'){box=h('<svg width="200" height="90" viewBox="0 0 200 90"><path pathLength="100" d="M10 70C50 0 80 0 100 45S160 90 190 15" fill="none" stroke="#ff2b3d" stroke-width="5" stroke-dasharray="100"/></svg>');play=()=>an(box.firstChild,[{strokeDashoffset:100},{strokeDashoffset:0}],1500)}
  else if(k==='light-sweep'){box=h('<div class="m-box" style="width:200px;position:relative;overflow:hidden">PREMIUM<i style="position:absolute;top:0;bottom:0;width:50px;left:-70px;background:linear-gradient(90deg,transparent,#fff9,transparent);transform:skewX(-20deg)"></i></div>');play=()=>an(box.querySelector('i'),[{left:'-70px'},{left:'240px'}],900)}
  else if(k==='parallax'){box=h('<div tabindex="0" aria-label="Scroll to see parallax" style="height:150px;width:100%;overflow:auto;position:relative"><div style="height:420px;position:relative"><b style="position:absolute;top:60px;left:10%;font-size:40px;opacity:.35">BACK</b><b style="position:absolute;top:110px;left:40%;font-size:28px">Scroll ↓</b></div></div>');box.onscroll=()=>{if(!reduce)box.querySelector('b').style.transform=`translateY(${box.scrollTop*.6}px)`};el.append(box);return}
  el.append(box,b('Play',play));
}
function nav(el,k){
  const rows='<p>Content</p>'.repeat(9);const links=(a)=>a.map((t,i)=>`<button type="button" class="n-link" aria-current="${!i}">${t}</button>`).join('');
  const current=box=>box.querySelectorAll('.n-link').forEach(x=>x.addEventListener('click',()=>box.querySelectorAll('.n-link').forEach(y=>y.setAttribute('aria-current',x===y))));
  const swipe=(t,f)=>{let x;t.addEventListener('pointerdown',e=>x=e.clientX);t.addEventListener('pointerup',e=>{const d=e.clientX-x;if(Math.abs(d)>50)f(d<0?1:-1)})};
  if(k==='shrink'){el.innerHTML=`<div class="n-top"><b>Scroll me</b></div><div class="n-scroll">${rows}</div>`;const s=el.querySelector('.n-scroll');s.onscroll=()=>el.querySelector('.n-top').classList.toggle('small',s.scrollTop>30)}
  else if(k==='floating-pill'||k==='animated-icons'){el.innerHTML=`<div class="n-scroll">${rows}</div><nav class="n-bot ${k==='floating-pill'?'n-pill':''}">${links(k==='floating-pill'?['Home','Work','Me']:['⌂ Home','★ Saved','⚙ Set'])}</nav>`;current(el)}
  else if(k==='grow-menu'){el.innerHTML=`<div class="n-scroll">${rows}</div><div class="n-menu"><button type="button" class="n-link" aria-expanded="false" style="width:56px;height:56px">☰</button><div class="list">${links(['Home','Work','Contact'])}</div></div>`;const m=el.querySelector('.n-menu'),t=m.firstChild;t.onclick=()=>t.setAttribute('aria-expanded',m.classList.toggle('open'));current(m.querySelector('.list'))}
  else if(k==='swipe-tabs'){el.innerHTML=`<div class="n-top">${links(['One','Two','Three'])}</div><div class="n-track"><div>Swipe left ←<br>Tab one</div><div>Tab two</div><div>Tab three</div></div>`;const tr=el.querySelector('.n-track'),bs=[...el.querySelectorAll('.n-link')];let n=0;const go=i=>{n=Math.max(0,Math.min(2,i));tr.style.transform=`translateX(-${n*100}%)`;bs.forEach((y,j)=>y.setAttribute('aria-current',j===n))};bs.forEach((x,i)=>x.onclick=()=>go(i));swipe(tr,d=>go(n+d))}
  else if(k==='bottom-search'){el.innerHTML=`<div class="n-scroll">${rows}</div><div class="n-bot"><input type="search" aria-label="Search" placeholder="Search" style="width:100%;min-height:44px;border-radius:99px;border:1px solid #777;background:#0e0e10;color:#fff;padding:0 16px"></div>`}
  else if(k==='push-drawer'){el.innerHTML=`<div class="n-draw" inert><button type="button" class="n-link">Home</button><button type="button" class="n-link">Work</button></div><div class="n-page"><button type="button" class="m-b" aria-expanded="false">☰ Menu</button></div>`;const t=el.querySelector('.n-page button');const set=o=>{el.classList.toggle('open',o);el.querySelector('.n-draw').inert=!o;t.setAttribute('aria-expanded',o)};t.onclick=()=>set(!el.classList.contains('open'));el.onkeydown=e=>{if(e.key==='Escape')set(false)}}
  else if(k==='hold-shortcuts'){el.innerHTML='<div class="n-page" style="text-align:center;padding-top:80px"><button type="button" class="m-b">Hold me</button><div class="m-row" style="margin-top:14px" hidden><button type="button" class="m-b">New</button><button type="button" class="m-b">Share</button></div></div>';const t=el.querySelector('.m-b'),m=el.querySelector('.m-row');let id;const show=()=>m.hidden=false;t.onpointerdown=()=>id=setTimeout(show,500);t.onpointerup=t.onpointerleave=()=>clearTimeout(id);t.oncontextmenu=e=>{e.preventDefault();show()};t.onkeydown=e=>{if(e.key==='Enter')show()};m.onclick=()=>m.hidden=true}
  else if(k==='collapsing-title'){el.innerHTML=`<div class="n-scroll" style="padding-top:14px"><h3 class="n-title">Settings</h3>${rows}</div>`;const s=el.querySelector('.n-scroll'),t=el.querySelector('.n-title');t.style.top='-14px';s.onscroll=()=>t.style.fontSize=s.scrollTop>20?'18px':'34px'}
  else if(k==='swipe-back'){el.innerHTML='<div class="n-page" style="padding-top:80px;text-align:center"><button type="button" class="m-b">Open page</button></div><div class="n-detail" inert><button type="button" class="m-b">← Back</button><p>Or swipe right anywhere here.</p></div>';const d=el.querySelector('.n-detail'),o=el.querySelector('.n-page button');const set=v=>{d.classList.toggle('on',v);d.inert=!v};o.onclick=()=>set(true);d.querySelector('button').onclick=()=>set(false);swipe(d,x=>{if(x<0)set(false)})}
}
function init(){
  document.querySelectorAll('[data-mo]').forEach(e=>MO[e.dataset.mo]?.(e));
  document.querySelectorAll('[data-fx]').forEach(e=>fx(e,e.dataset.fx));
  document.querySelectorAll('[data-nav]').forEach(e=>nav(e,e.dataset.nav));
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
