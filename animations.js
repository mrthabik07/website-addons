/* Website add-on: builds every [data-anim] box. No libraries. */
(function(){
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const paused=()=>document.documentElement.classList.contains('wa-paused');
document.addEventListener('click',e=>{const b=e.target.closest('[data-anim-pause]');if(!b)return;const p=document.documentElement.classList.toggle('wa-paused');b.setAttribute('aria-pressed',p);b.textContent=p?'Play animations':'Pause animations'});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const list=(el,d)=>(el.dataset.items||d).split('|').map(esc);
const n=(c,f)=>Array.from({length:c},(_,i)=>f(i)).join('');
const bars='<div class="wa-bar" style="width:90%"></div><div class="wa-bar" style="width:60%"></div>';
/* timers only tick while the box is on screen */
const loop=(el,ms,f)=>{f();if(!reduce)setInterval(()=>{if(!el.classList.contains('wa-off')&&!paused())f()},ms)};
function typer(el,out,texts,speed){
  if(reduce){out.textContent=texts[0];return}
  let t=0,i=0,wait=0;
  loop(el,speed,()=>{if(wait){if(!--wait){i=0;t=(t+1)%texts.length}return}
    out.textContent=texts[t].slice(0,++i);if(i>=texts[t].length)wait=40});
}
const A={
'floating-orb':el=>el.innerHTML='<div class="wa-abs wa-orb"></div>',
'logo-marquee':el=>{const s=list(el,'NOVA|ORBIT|PIXEL|VERTEX|LUMEN|QUARK').map(x=>`<span>${x}</span>`).join('');el.innerHTML=`<div class="wa-marq">${s+s+s+s}</div>`},
'floating-cards':el=>{const t=list(el,'Design|Build|Launch');el.innerHTML=[[6,30],[48,80],[14,165]].map((p,i)=>`<div class="wa-abs wa-card wa-fc" style="left:${p[0]}%;top:${p[1]}px;animation-delay:-${i*2}s"><b>${t[i]||''}</b>${bars}</div>`).join('')},
'split-slide':el=>{const t=list(el,'DESIGN|CODE');el.innerHTML=`<div class="wa-abs wa-half wa-l wa-center">${t[0]}</div><div class="wa-abs wa-half wa-r wa-center">${t[1]||''}</div>`},
'dashboard-rise':el=>el.innerHTML=`<div class="wa-abs wa-dash wa-card"><b>${list(el,'Dashboard')[0]}</b><div style="display:flex;gap:10px;margin-top:10px">${n(3,()=>`<div class="wa-card" style="flex:1">${bars}</div>`)}</div><div class="wa-card" style="margin-top:10px;height:110px">${bars+bars+bars}</div></div>`,
'globe-spin':el=>{el.innerHTML='<canvas style="width:100%;height:100%"></canvas>';
  const c=el.firstChild,x=c.getContext('2d'),N=650,g=Math.PI*(3-Math.sqrt(5));let a=0;
  const draw=()=>{const d=Math.min(devicePixelRatio||1,2),w=el.clientWidth,h=el.clientHeight;
    if(c.width!==w*d){c.width=w*d;c.height=h*d}x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);
    const R=Math.min(w,h)*.4;
    for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),th=g*i+a,z=Math.sin(th)*r;
      x.globalAlpha=.15+.85*(z+1)/2;x.fillStyle=i%9?'#f4f4f6':'#ff2b3d';x.fillRect(w/2+Math.cos(th)*r*R,h/2+y*R,2,2)}};
  draw();if(!reduce){const f=()=>{if(!el.classList.contains('wa-off')&&!paused()){a+=.004;draw()}requestAnimationFrame(f)};f()}},
'grid-beams':el=>el.innerHTML='<div class="wa-abs wa-grid"></div>'+n(5,i=>`<div class="wa-abs wa-beam" style="top:${40+i*48}px;animation-delay:-${i*1.3}s"></div>`),
'load-in':el=>{const t=list(el,'Your idea, online|Fast, clean and mobile ready.');el.innerHTML=`<div class="wa-seq"><h3 style="margin-top:0;font-size:28px">${t[0]}</h3><p style="color:var(--mut)">${t[1]||''}</p><div class="wa-card" style="width:130px;background:#d6142a;color:#fff;text-align:center">Get started</div></div>`;
  [...el.firstChild.children].forEach((c,i)=>c.style.transitionDelay=i*.25+'s')},
'layered-waves':el=>el.innerHTML=[['#4a0009',9,0],['#8a0f1c',13,14],['#ff2b3d',7,30]].map(w=>`<svg class="wa-abs wa-wave" viewBox="0 0 1200 200" preserveAspectRatio="none" style="animation-duration:${w[1]}s;bottom:-${w[2]}px;opacity:.85"><path fill="${w[0]}" d="M0 80Q150 0 300 80T600 80T900 80T1200 80V200H0Z"/></svg>`).join(''),
'bento-build':el=>el.innerHTML='<div class="wa-bento">'+['span 2/span 2','span 1/span 2','span 2/span 1','span 1/span 1','span 1/span 1','span 1/span 1'].map((g,i)=>`<div class="wa-card" style="grid-area:auto/auto/${g};transition-delay:${i*.15}s">${i?'':'<b>Features</b>'+bars}</div>`).join('')+'</div>',
'chart-grow':el=>el.innerHTML='<div class="wa-chart">'+list(el,'30|55|42|70|62|88|100').map((v,i)=>`<i style="--h:${parseFloat(v)||0}%;transition-delay:${i*.1}s"></i>`).join('')+'</div>',
'orbiting-icons':el=>{const t=list(el,'★|✦|⚡|◆|●');el.innerHTML='<div class="wa-abs wa-center" style="inset:0;font-size:36px;color:var(--a)">◎</div>'+[[150,0,3],[240,3,5]].map(r=>`<div class="wa-abs wa-ring" style="width:${r[0]}px;height:${r[0]}px;margin:-${r[0]/2}px">${t.slice(r[1],r[2]).map((s,i,a)=>{const q=i/a.length*6.283;return `<b style="left:${50+50*Math.cos(q)}%;top:${50+50*Math.sin(q)}%">${s}</b>`}).join('')}</div>`).join('')},
'ai-prompt':el=>{el.classList.add('wa-center');el.innerHTML='<div class="wa-card wa-prompt"><div class="wa-caret" style="min-height:44px"></div><div style="text-align:right;color:var(--a)">✦ Generate</div></div>';
  typer(el,el.querySelector('.wa-caret'),(el.dataset.items||'Build a portfolio website in black and red|Add a mobile menu to my site').split('|'),60)},
'shooting-stars':el=>el.innerHTML=n(30,i=>`<div class="wa-abs" style="width:2px;height:2px;background:#fff;opacity:.4;left:${(i*37)%100}%;top:${(i*53)%100}%"></div>`)+n(7,i=>`<div class="wa-abs wa-star" style="left:${(i*29)%80}%;top:${(i*17)%45}%;animation-delay:${i*.7}s"></div>`),
'card-columns':el=>{const c=n(4,()=>`<div class="wa-card">${bars}</div>`);el.innerHTML='<div class="wa-cols">'+n(3,()=>`<div class="wa-col">${c+c}</div>`)+'</div>'},
'kinetic-type':el=>{el.innerHTML=list(el,'Design|Code|Launch').map(w=>`<div class="wa-type">${(w+' • ').repeat(12)}</div>`).join('')},
'notification-stack':el=>{const t=list(el,'New message received|Build finished|Site is live|New visitor');el.innerHTML='<div class="wa-notes"></div>';let i=0;const box=el.firstChild;
  const add=()=>{box.insertAdjacentHTML('afterbegin',`<div class="wa-card wa-note">🔔 ${t[i++%t.length]}</div>`);if(box.children.length>4)box.lastChild.remove()};
  if(reduce){t.slice(0,4).forEach(add)}else loop(el,1800,add)},
'code-typing':el=>{el.innerHTML='<i class="wa-abs wa-dots"></i><pre class="wa-code wa-caret"></pre>';
  typer(el,el.querySelector('pre'),[el.dataset.code||"const site = {\n  mobile: true,\n  brokenLinks: 0,\n  animations: 20\n};\n\nlaunch(site);"],45)},
'countdown':el=>{const end=Date.parse(el.dataset.date);el.innerHTML='<div class="wa-count wa-center"></div>';const box=el.firstChild;
  if(isNaN(end)){box.textContent='Add data-date="YYYY-MM-DDTHH:MM" to start';return}
  const f=()=>{let s=Math.max(0,Math.floor((end-Date.now())/1000));
    box.innerHTML=[['Days',86400],['Hours',3600],['Mins',60],['Secs',1]].map(u=>{const v=Math.floor(s/u[1]);s%=u[1];return `<div class="wa-card"><b>${String(v).padStart(2,'0')}</b>${u[0]}</div>`}).join('')};
  f();setInterval(f,1000)},
'floating-phone':el=>el.innerHTML=`<div class="wa-abs wa-phone wa-card"><div style="height:80px;border-radius:12px;background:var(--a);margin-top:8px"></div>${bars+bars+bars}</div>`
};
function init(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('wa-off',!e.isIntersecting);if(e.isIntersecting)e.target.classList.add('wa-in')}),{threshold:.15});
  document.querySelectorAll('[data-anim]').forEach(el=>{const f=A[el.dataset.anim];if(!f||el.dataset.ready)return;el.dataset.ready=1;
    el.setAttribute('role','group');if(!el.hasAttribute('aria-label'))el.setAttribute('aria-label',el.dataset.anim.replace(/-/g,' ')+' animation');f(el);io.observe(el)});
}
window.WebsiteAddon={init};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
