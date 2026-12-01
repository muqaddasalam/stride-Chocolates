(async()=>{
const T=await import('three'),{RoomEnvironment}=await import('three/addons/environments/RoomEnvironment.js');
const F=[["Pistachio Kunafa", "#a4ae78", "Plant protein blend, dates, pistachios, almonds, natural flavors.", 90, 6, 4], ["Berry Bliss", "#c9849f", "Plant protein blend, berries, dates, almonds.", 85, 5, 3.5], ["Chocolate Hazelnut", "#a67c5e", "Plant protein blend, cocoa, hazelnuts, dates.", 95, 5, 4], ["Salted Caramel", "#d9a463", "Plant protein blend, caramel, dates, sea salt.", 90, 6, 3.5], ["Vanilla Almond", "#d8c49a", "Plant protein blend, vanilla, almonds, dates.", 90, 5, 3.5], ["Red Velvet", "#b94a64", "Plant protein blend, red velvet, dates.", 90, 6, 3.5], ["Matcha Bliss", "#86ad7f", "Plant protein blend, matcha, dates, almonds.", 85, 5, 3.5]];
const IMGS=window.IMGS_DATA;
const BH=2.4,$=s=>document.querySelector(s),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),R=Math.PI/180,fi=j=>((Math.round(j)%7)+7)%7;
await Promise.all(['100px "Archivo Black"','400 20px "DM Mono"','500 20px "DM Mono"'].map(f=>document.fonts.load(f).catch(()=>0)));
const IM=await Promise.all(IMGS.map(p=>Promise.all(p.map(u=>new Promise(r=>{const m=new Image();m.onload=m.onerror=()=>r(m);m.src=u}))))),SP=IMGS.map(p=>p[0]);
const lum=c=>{const[x,y,z]=[1,3,5].map(i=>parseInt(c.substr(i,2),16));return .299*x+.587*y+.114*z},tc=c=>lum(c)>165?'#1c1a1f':'#fbf7f2';
const W=420,H=1008;
function wrap(i,back){const m=IM[i][back?1:0],c=document.createElement('canvas');c.width=m.width;c.height=m.height;c.getContext('2d').drawImage(m,0,0);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t._url=c;return t}
const FT=F.map((_,i)=>wrap(i,0)),BT=F.map((_,i)=>wrap(i,1));
// 3D
const cv=$('#gl'),rd=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});rd.outputColorSpace=T.SRGBColorSpace;rd.toneMapping=T.NoToneMapping;
const sc=new T.Scene();sc.environment=new T.PMREMGenerator(rd).fromScene(new RoomEnvironment(),.04).texture;
sc.add(new T.AmbientLight(0xffffff,.55));const dl=new T.DirectionalLight(0xffffff,1.1);dl.position.set(-.6,.9,1.4);sc.add(dl);
let vw,vh,cam;function size(){vw=innerWidth;vh=innerHeight;rd.setPixelRatio(Math.min(devicePixelRatio,vw<820?1.75:2));rd.setSize(vw,vh);cv.style.height=vh+'px';
const D=cl(1500*Math.min(vw/1440,vh/900),1000,2200);cam=new T.PerspectiveCamera(2*Math.atan(vh/2/D)/R,vw/vh,10,4*D);cam.position.set(0,0,D);fit()}
function geo(sg){const g=new T.PlaneGeometry(1,BH,30,64),p=g.attributes.position,uv=g.attributes.uv,CR=.062;
for(let i=0;i<p.count;i++){const u=uv.getX(i),v=uv.getY(i),ex=Math.abs(2*u-1),ev=Math.min(v,1-v);let z;
if(ev<CR)z=.006+.006*Math.abs(Math.sin(u*Math.PI*34));else{const a=Math.pow(Math.max(0,1-Math.pow(ex,2.6)),.62),l=Math.pow(cl((ev-CR)/.11),.7);z=.012+.118*a*l+.004*Math.sin(23*u+31*v)*a}
p.setZ(i,sg*z);if(sg<0)uv.setX(i,1-u)}
if(sg<0){const ix=g.index.array;for(let i=0;i<ix.length;i+=3){const t=ix[i];ix[i]=ix[i+2];ix[i+2]=t}}g.computeVertexNormals();return g}
const GF=geo(1),GB=geo(-1);
const mat=()=>new T.MeshPhysicalMaterial({transparent:true,alphaTest:.5,roughness:.45,metalness:0,clearcoat:.5,clearcoatRoughness:.32,envMapIntensity:.42});
const bars=[...Array(12)].map(()=>{const g=new T.Group(),fm=mat(),bm=mat(),a=new T.Mesh(GF,fm),b=new T.Mesh(GB,bm);g.add(a,b);sc.add(g);a.userData.b=g;return{g,fm,bm,a,f:-1,j:0}});
const setF=(b,f)=>{b.f=f;b.fm.map=FT[f];b.bm.map=BT[f];b.fm.needsUpdate=b.bm.needsUpdate=true};
function place(b,s){const v=s.op>.01;b.g.visible=v;if(!v)return;b.g.position.set(s.x-vw/2,vh/2-s.y,s.z);const k=s.h/BH;b.g.scale.set(k,k,k);b.g.rotation.set((s.rx||0)*R,s.ry*R,-s.rz*R,'ZYX');b.fm.opacity=b.bm.opacity=cl(s.op)}
const S=[[0,0,430,0,0],[245,24,330,4,16],[452,44,312,8,26],[660,80,296,12,34],[860,118,280,15,40]];
function arc(k,u,cx,cy,now,j){const a=Math.min(Math.abs(k),4),i=Math.min(3,Math.floor(a)),f=a-i,s=Math.sign(k)||1,L=S[i].map((x,n)=>x+(S[i+1][n]-x)*f),b=Math.sin(now/4600*6.2832+1.37*j);
return{x:cx+s*L[0]*u,y:cy+L[1]*u-(.5*b+.5)*9*u,h:L[2]*u,rz:s*L[3]+.4*b,ry:-s*L[4],rx:0,z:-a*34*u,op:a<=3.3?1:Math.max(0,1-(a-3.3)/.6)}}
// state
let pos=-2.6,target=1,fl=1,tw=null,drag=false,last=performance.now(),rv=null,flipCur=0,flipFrom=0,flipTo=0,flipT=0,flipDur=1,step=0,hr;
const hero=$('#flavors'),inside=$('#inside'),shop=$('#shop'),title=$('#title'),ctx=document.createElement('canvas').getContext('2d');
function fit(){const u=Math.min(vw/1440,hero.offsetHeight/900);ctx.font='100px "Archivo Black"';const n=F[fl][0].toUpperCase();
if(vw>=820)title.style.fontSize=Math.min(96*u,760*u*100/ctx.measureText(n).width)+'px';else title.style.fontSize=Math.min(Math.max(40,Math.min(vw*.125,64)),(vw-36)*100/Math.max(...n.split(' ').map(w=>ctx.measureText(w).width)))+'px'}
function setTitle(dir){fit();title.innerHTML=F[fl][0].toUpperCase().split(' ').map(w=>'<span class="w">'+[...w].map(c=>'<i>'+c+'</i>').join('')+'</span>').join(' ');
title.querySelectorAll('i').forEach((l,i)=>l.animate([{transform:`translateY(${110*dir}%)`,opacity:0},{transform:'none',opacity:1}],{duration:620,delay:120+22*i,easing:'cubic-bezier(.22,1,.36,1)',fill:'backwards'}))}
function swap(el,html,delay=0){el.style.transition='opacity .24s,translate .24s';el.style.opacity=0;el.style.translate='0 -10px';setTimeout(()=>{el.innerHTML=html;el.style.transition='none';el.style.translate='0 14px';el.offsetWidth;el.style.transition='opacity .46s,translate .46s';el.style.opacity=1;el.style.translate='0 0'},280+delay)}
const root=document.documentElement;
function finReveal(){if(!rv)return;root.style.setProperty('--flav',rv.c);const r=$('.reveal');r.style.removeProperty('--rv');r.style.maskImage=r.style.webkitMaskImage='';rv=null}
const factsFor=f=>`<b>${f[3]} kcal</b>20g protein<br>${f[4]}g carbs · ${f[5]}g fat`,capFor=s=>s===1?F[fl][2]:CAP[s];
function change(nf,dir){if(step===1)swap($('#cap'),capFor(1));swap($('#facts'),factsFor(F[nf]));finReveal();$('#inFront').style.color=lum(F[nf][1])>180?'#1c1a1f':'';fl=nf;rv={c:F[nf][1],t0:performance.now()};$('.reveal').style.setProperty('--rv',F[nf][1]);setTitle(dir);swap($('#count'),'0'+(nf+1));
document.querySelectorAll('.card').forEach((c,i)=>c.classList.toggle('live',i===nf));if(step===3)swap($('#head'),headFor(3))}
function goTo(t,dur){last=performance.now();const d=t-pos;target=t;tw={from:pos,to:t,t0:last,dur:dur||650+160*Math.max(0,Math.abs(d)-1),e:x=>1-Math.pow(1-x,3.4)};const nf=fi(t);if(nf!==fl)setTimeout(()=>change(nf,d>=0?1:-1),.12*tw.dur)}
const next=d=>goTo(Math.round(target)+d);
$('#next').onclick=()=>next(1);
addEventListener('keydown',e=>{const r=hero.getBoundingClientRect();if(r.bottom<vh*.5||r.top>vh*.5)return;if(e.key==='ArrowRight')next(1);if(e.key==='ArrowLeft')next(-1)});
let auto=!matchMedia('(prefers-reduced-motion: reduce)').matches;if(!auto){$('#auto').setAttribute('aria-pressed',false);$('#auto').firstChild.textContent='▶'}$('#auto').onclick=function(){auto=!auto;this.setAttribute('aria-pressed',auto);this.firstChild.textContent=auto?'❚❚':'▶'};
setInterval(()=>{const r=hero.getBoundingClientRect(),v=Math.min(r.bottom,vh)-Math.max(r.top,0);if(auto&&!drag&&!document.hidden&&v>.6*r.height&&performance.now()-last>3200)next(1)},400);
// drag & tap
const arcEl=$('#arc'),ray=new T.Raycaster();let d0=null;
const uF=()=>vw<820?Math.min(vw/560,hero.offsetHeight/980):Math.min(vw/1440,hero.offsetHeight/900);
arcEl.addEventListener('pointerdown',e=>{if(e.button)return;d0={x:e.clientX,p:pos,v:0,lx:e.clientX,lt:e.timeStamp};drag=false});
arcEl.addEventListener('pointermove',e=>{if(!d0)return;const dx=e.clientX-d0.x;last=performance.now();
if(!drag&&Math.abs(dx)>6){drag=true;tw=null;arcEl.setPointerCapture(e.pointerId)}
if(drag){const sl=245*uF()*(vw<820?1.02:1);pos=d0.p-dx/sl;target=Math.round(pos);const dt=Math.max(1,e.timeStamp-d0.lt);d0.v+=((d0.lx-e.clientX)/sl/dt-d0.v)*.4;d0.lx=e.clientX;d0.lt=e.timeStamp}});
const up=e=>{if(!d0)return;const o=d0;d0=null;last=performance.now();
if(drag){drag=false;const t=Math.round(pos+cl(o.v*220,-2,2));goTo(t,Math.max(380,650*Math.min(1,Math.abs(t-pos)+.35)))}
else if(e.type==='pointerup'){ray.setFromCamera(new T.Vector2(e.clientX/vw*2-1,-(e.clientY/vh)*2+1),cam);const h=ray.intersectObjects(bars.filter(b=>b.g.visible).map(b=>b.a))[0];if(h){const b=bars.find(b=>b.a===h.object);if(b.j!==Math.round(target))goTo(b.j)}}};
arcEl.addEventListener('pointerup',up);arcEl.addEventListener('pointercancel',up);
// text steps
const HEAD=['REAL FOOD,<br>FIRST','PRESSED,<br>NOT BAKED','WRAPPED<br>SAME DAY'],CAP=['Oats, nuts, fruit.<br>Nothing you can\'t say.','Real ingredients.<br>Clean energy.','Cold-pressed at dawn.<br>Sealed by noon.','20g plant protein.<br>No crash.'],ANG=[0,180,360,720];
const headFor=i=>{if(i<3)return HEAD[i];const w=F[fl][0].toUpperCase().split(' ');return w.map(x=>x.length>7?`<span style="font-size:.72em">${x}</span>`:x).join('<br>')};
$('#head').innerHTML=headFor(0);$('#cap').innerHTML=CAP[0];$('#num').textContent='01';
function setStep(s,now){const diff=Math.abs(ANG[s]-flipCur);flipFrom=flipCur;flipTo=ANG[s];flipT=now;flipDur=720*cl(diff/180,.4,2);step=s;
const dly=.38*Math.min(flipDur,720)-280;swap($('#head'),headFor(s),dly);swap($('#cap'),capFor(s),dly);swap($('#num'),'0'+(s+1),dly)}
// cards & builder
const cards=$('#cards');F.forEach((f,i)=>{const c=document.createElement('div');c.className='card'+(i===fl?' live':'');c.style.background=f[1];c.innerHTML=`<div class="nm disp" style="color:${tc(f[1])}">${f[0].replace(' ','<br>')}</div><div class="pk" style="background-image:url(${SP[i]})"></div><div class="fc" style="color:${tc(f[1])}">${f[3]} kcal<br>20g protein</div><button class="add" aria-label="Add a bag of ${f[0]} to the cart">+</button>`;
c.querySelector('.add').onclick=()=>addCart(f[0]+' added',f[1]);cards.append(c)});
let cartN=0,tt;const addCart=(m,c)=>{const t=$('#toast');t.innerHTML=`<i style="--c:${c}"></i>${m}`;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2200);cartN++;$('#cart').textContent='BASKET '+cartN;$('#cart').animate([{scale:1},{scale:1.18},{scale:1}],320)};
const pack=[],pts=[[50.2,37],[34.8,59.3],[64.8,59.3]];
function draw(){const s=$('#slots');s.innerHTML='';pts.forEach((p,i)=>{const d=document.createElement('div');d.className='slot';d.style.cssText=`left:${p[0]}%;top:${p[1]}%`;
d.innerHTML=pack[i]!=null?`<div class="pk" style="background-image:url(${SP[pack[i]]})" title="Remove"></div>`:'<div class="e">×</div>';if(pack[i]!=null)d.onclick=()=>{pack.splice(i,1);draw()};s.append(d)});
const b=$('#buy');b.disabled=pack.length<3;b.innerHTML=(pack.length<3?`Pick ${3-pack.length} more`:'Add to cart')+'<small>$7.48</small>';if(pack.length)$('#glow').style.setProperty('--g',F[pack[pack.length-1]][1]+'b8')}
$('#th').innerHTML=F.map((f,i)=>`<div data-i="${i}" tabindex="0" role="button" aria-label="Add ${f[0]} to pack"><div class="sq" style="background:${f[1]}"><div class="pk" style="background-image:url(${SP[i]})"></div></div>${f[0]}</div>`).join('');
$('#th').onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.target.click()}};$('#th').onclick=e=>{const d=e.target.closest('[data-i]');if(d&&pack.length<3){pack.push(+d.dataset.i);draw()}};
$('#buy').onclick=function(){if(pack.length<3)return;const c0=F[pack[0]][1];pack.length=0;addCart('3-pack added',c0);draw();this.disabled=true;this.textContent='Added to cart';this.style.background='#8fa8a3';this.style.opacity=1;setTimeout(()=>{this.style.background='';this.style.opacity='';draw()},1600)};
draw();let filled=0;new IntersectionObserver(([e])=>{if(e.isIntersecting&&!filled&&!pack.length){filled=1;[0,1,2].forEach(n=>setTimeout(()=>{if(pack.length<3){pack.push((fl+n)%7);draw()}},250+160*n))}},{threshold:.3}).observe($('#range'));
// nav
const links=[...document.querySelectorAll('.pill a')];
// frame
const ease=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2,lerp=(a,b,t)=>{const o={};for(const k in a)o[k]=a[k]+((b[k]||0)-a[k])*t;return o};
function frame(now){requestAnimationFrame(frame);
if(tw){const t=cl((now-tw.t0)/tw.dur);pos=tw.from+(tw.to-tw.from)*tw.e(t);if(t>=1)tw=null}
if(rv){const t=cl((now-rv.t0)/420),r=Math.max(1,Math.hypot(Math.max(vw/2,vw/2),hero.offsetHeight)*1.45*(1-Math.pow(1-t,3))),f=Math.max(60,.35*r),el=$('.reveal'),cy=hero.offsetHeight/2-78*uF();
const m=`radial-gradient(circle at ${vw/2}px ${cy}px,#000 ${Math.max(0,r-f)}px,transparent ${r}px)`;el.style.maskImage=el.style.webkitMaskImage=m;if(t>=1)finReveal()}
hr=hero.getBoundingClientRect();const sec=inside.getBoundingClientRect(),sh=shop.getBoundingClientRect();
const p=cl(-sec.top/(sec.height-vh)),ns=Math.floor(Math.min(p,.999)/.25);if(ns!==step)setStep(ns,now);
const ft=cl((now-flipT)/flipDur);flipCur=flipFrom+(flipTo-flipFrom)*(-(Math.cos(Math.PI*ft)-1)/2);
const fr=$('#inFront');fr.style.visibility=sec.top<vh&&sec.bottom>0?'visible':'hidden';fr.style.opacity=1-cl((p-.9)/.1);
fr.style.transform=`translateY(${sec.top>0?sec.top:sec.bottom<vh?sec.bottom-vh:0}px)`;
const u=uF(),cx=vw/2,cy=vw<820?hr.height*.4:hr.height/2-78*u,p1=cl(1-sec.top/vh),p3=cl((vh-sh.top)/(.7*vh)),jT=Math.round(target),base=Math.floor(pos);
bars.forEach(b=>b.used=0);
for(let j=base-5;j<=base+5;j++){const b=bars[((j%12)+12)%12];b.j=j;b.used=1;const f=((j%7)+7)%7;if(b.f!==f)setF(b,f);
let s=arc(j-pos,u,cx,hr.top+cy,now,j);
if(j===jT){if(p1>0){const r=$('#inBar').getBoundingClientRect(),B={x:r.left+r.width/2,y:r.top+r.height/2+Math.sin(now/2600*6.2832)*6,h:r.height,rz:14,ry:flipCur,rx:0,z:0,op:1};s=lerp(s,B,ease(p1));
if(p3>0){const q=cards.children[f].querySelector('.pk').getBoundingClientRect();s=lerp(s,{x:q.left+q.width/2,y:q.top+q.height/2,h:q.height,rz:0,ry:Math.round(flipCur/360)*360,rx:0,z:30,op:1},ease(p3))}}}
else s.op*=1-cl(1.6*p1);
place(b,s)}
bars.forEach(b=>{if(!b.used)b.g.visible=false});
rd.render(sc,cam);
const n=$('nav');n.classList.toggle('dark',$('#range').getBoundingClientRect().top<vh*.35);let a=0;['#flavors','#inside','#shop','#range'].forEach((s,i)=>{if($(s).getBoundingClientRect().top<vh*.35)a=i});links.forEach((l,i)=>l.classList.toggle('on',i===a))}
addEventListener('resize',size);size();setTitle(1);$('#facts').innerHTML=factsFor(F[1]);root.style.setProperty('--flav',F[1][1]);
tw={from:-2.6,to:1,t0:performance.now(),dur:1700,e:x=>1-Math.pow(1-x,5)};requestAnimationFrame(frame);setTimeout(()=>$('#ld').classList.add('off'),300);
})().catch(e=>{console.error(e);const l=document.getElementById('ld');l.classList.remove('off');l.style.fontSize='13px';l.style.letterSpacing='.08em';l.textContent='Could not load. Please check your internet connection and reload.'});
