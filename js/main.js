/* Handilii — Website scripts */
{
document.body.classList.remove('no-js');
const I={
 pipe:'<path d="M4 4h6v4H8v3a3 3 0 0 0 3 3h3v-2h4v6h-4v-2h-3a5 5 0 0 1-5-5V8H4z"/><path d="M18 19.5c0 .8.7 1.5 1.5 1.5s1.5-.7 1.5-1.5c0-1-1.5-2.5-1.5-2.5S18 18.5 18 19.5z"/>',
 bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z"/>',
 saw:'<path d="M3 17 17 3l4 4L7 21H3z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>',
 snow:'<path d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1 19.1 4.9"/><path d="M9 4l3 2 3-2M9 20l3-2 3 2"/>',
 spark:'<path d="M12 3l1.8 4.7L18.5 9.5 13.8 11.3 12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
 brush:'<path d="M18 2l4 4-9 9-4-4z"/><path d="M9 11c-3 0-5 2-5 5 0 1.5-1 3-2 3 2 2 7 2 9-1 1-1.5 1-3 1-3"/>',
 bug:'<rect x="8" y="6" width="8" height="14" rx="4"/><path d="M12 6v14M8 11H4M8 16H4M16 11h4M16 16h4M9 3l1.5 3M15 3l-1.5 3"/>',
 brick:'<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9.3h18M3 14.7h18M9 4v5.3M15 9.3v5.4M9 14.7V20"/>',
 shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
 tag:'<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="8" cy="8" r="1.5"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 pin:'<path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
 star:'<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/>',
 head:'<path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z"/>'
};
const svg=k=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[k]}</svg>`;
const S=[
 ['Plumbing','pipe',['Leakage','Tap repair','Pipe fitting','Drain cleaning','Water tank','Bathroom fitting','Motor install','Geyser fitting']],
 ['Electrical','bolt',['Wiring','Switch & socket','Fan install','Light fitting','MCB / DB','Inverter','Doorbell']],
 ['Carpentry','saw',['Furniture repair','Door & lock','Bed & wardrobe','Modular fitting','Curtain rod','Drill & hang']],
 ['AC & Appliances','snow',['AC service','Gas refill','Washing machine','Refrigerator','RO purifier','Microwave','Chimney']],
 ['Cleaning','spark',['Full home','Bathroom','Kitchen','Sofa & carpet','Water tank','Move-in clean']],
 ['Painting','brush',['Interior','Exterior','Waterproofing','Texture','Wood polish']],
 ['Pest Control','bug',['Cockroach','Termite','Bed bugs','Mosquito','Rodent']],
 ['Masonry & Tiles','brick',['Tile fitting','Plaster','Grouting','Civil repair','Flooring']]
];
document.getElementById('svc').innerHTML=S.map(([t,i,tags])=>`<article class="card tilt reveal"><div class="svc-h"><span class="ico">${svg(i)}</span><div><h3>${t}</h3><small>${tags.length} services</small></div></div><div class="pills">${tags.map(x=>`<span class="pill">${x.replace('&','&amp;')}</span>`).join('')}</div></article>`).join('');
const sel=document.getElementById('r-cat');S.forEach(([t])=>sel.add(new Option(t,t)));sel.add(new Option('Other','Other'));
const F=[
 ['shield','Verified Partners','Every partner goes through ID and skill verification before taking a job.'],
 ['tag','Upfront Pricing','See the quote before work starts. Koi hidden charge nahi.'],
 ['clock','Quick Booking','Book in a few taps and pick a time slot that suits you.'],
 ['pin','Local Experts','Partners from your own area, so help reaches you faster.'],
 ['star','Rated Work','Ratings and reviews after every job keep quality high.'],
 ['head','Real Support','A support team that picks up when something needs fixing.']
];
document.getElementById('feats').innerHTML=F.map(([i,t,d])=>`<article class="card feat tilt reveal"><div class="fi">${svg(i)}</div><h3>${t}</h3><p>${d}</p></article>`).join('');
document.getElementById('yr').textContent=new Date().getFullYear();

/* nav */
const burger=document.getElementById('burger'),menu=document.getElementById('menu');
const setMenu=o=>{menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu')};
burger.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
menu.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
document.addEventListener('click',e=>{if(!e.target.closest('.nav'))setMenu(false)});
addEventListener('resize',()=>{if(innerWidth>960)setMenu(false)});

/* reveal */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const revs=document.querySelectorAll('.reveal');
if('IntersectionObserver' in window&&!reduce){const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target)}}),{threshold:.12,rootMargin:'0px 0px -40px 0px'});revs.forEach(r=>io.observe(r))}else revs.forEach(r=>r.classList.add('in'));

/* 3D tilt — max 8°, only for mouse */
const fine=matchMedia('(hover: hover) and (pointer: fine)').matches;
if(fine&&!reduce){
 document.querySelectorAll('.tilt').forEach(c=>{
  c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateX(${(-y*6).toFixed(2)}deg) rotateY(${(x*6).toFixed(2)}deg) translateY(-2px)`});
  c.addEventListener('mouseleave',()=>{c.style.transform=''});
 });
 const mark=document.getElementById('mark'),hero=document.getElementById('top');
 hero.addEventListener('mousemove',e=>{const x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;mark.style.transform=`perspective(800px) rotateX(${(-y*8).toFixed(2)}deg) rotateY(${(x*8).toFixed(2)}deg)`});
 hero.addEventListener('mouseleave',()=>{mark.style.transform=''});
}

/* gold particles */
const cv=document.getElementById('fx'),ctx=cv.getContext('2d');let W=0,H=0,P=[],raf=0,vis=true;
const size=()=>{const d=Math.min(devicePixelRatio||1,2),r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=Math.round(W*d);cv.height=Math.round(H*d);ctx.setTransform(d,0,0,d,0,0);const n=Math.round(Math.min(90,W*H/14000));P=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.6+.4,vx:(Math.random()-.5)*.18,vy:-(Math.random()*.25+.05),a:Math.random()*.45+.12,t:Math.random()*6.28}))};
const draw=()=>{ctx.clearRect(0,0,W,H);for(const p of P){p.x+=p.vx;p.y+=p.vy;p.t+=.012;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}if(p.x<-5)p.x=W+5;if(p.x>W+5)p.x=-5;const a=p.a*(.65+.35*Math.sin(p.t));ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fillStyle=`rgba(232,184,75,${a.toFixed(3)})`;ctx.shadowColor='rgba(212,160,23,.6)';ctx.shadowBlur=6;ctx.fill()}if(!reduce&&vis)raf=requestAnimationFrame(draw)};
const ro=new ResizeObserver(()=>{size();if(reduce)draw()});ro.observe(cv);
size();draw();
const hio=new IntersectionObserver(es=>{vis=es[0].isIntersecting;cancelAnimationFrame(raf);if(vis&&!reduce)raf=requestAnimationFrame(draw)});hio.observe(cv);

/* forms */
const setErr=(el,msg)=>{const f=el.closest('.f');f.classList.toggle('bad',!!msg);f.querySelector('.err').textContent=msg||''};
const ph=document.getElementById('r-phone');ph.addEventListener('input',()=>{ph.value=ph.value.replace(/\D/g,'').slice(0,10)});
const reg=document.getElementById('regForm'),regOk=document.getElementById('regOk');
reg.addEventListener('submit',e=>{
 e.preventDefault();let ok=true;
 const n=document.getElementById('r-name'),c=document.getElementById('r-city'),cat=document.getElementById('r-cat');
 [[n,n.value.trim().length<2&&'Please enter your name'],[ph,!/^[6-9]\d{9}$/.test(ph.value)&&'Enter a valid 10-digit mobile number'],[c,!c.value.trim()&&'Please enter your city'],[cat,!cat.value&&'Choose a category']].forEach(([el,m])=>{setErr(el,m);if(m)ok=false});
 if(!ok){reg.querySelector('.bad input,.bad select').focus();return}
 document.getElementById('regOkTxt').textContent=`Thanks, ${n.value.trim().split(' ')[0]}! Your ${cat.value} partner details are ready. Our team will contact you on ${ph.value} for verification and the ₹599 + GST fee.`;
 reg.style.display='none';regOk.classList.add('show');
});
document.getElementById('regAgain').addEventListener('click',()=>{reg.reset();reg.style.display='';regOk.classList.remove('show')});
reg.addEventListener('input',e=>{if(e.target.closest('.f.bad'))setErr(e.target,'')});
const cf=document.getElementById('cForm');
cf.addEventListener('submit',e=>{
 e.preventDefault();let ok=true;
 ['c-name','c-phone','c-msg'].forEach(id=>{const el=document.getElementById(id),m=!el.value.trim()&&'This field is required';setErr(el,m);if(m)ok=false});
 if(!ok)return;cf.style.display='none';document.getElementById('cOk').classList.add('show');
});
cf.addEventListener('input',e=>{if(e.target.closest('.f.bad'))setErr(e.target,'')});
}
