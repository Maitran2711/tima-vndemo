/* Vòng P2P Lending 3D: chỉnh SPEED, TILT, NOTCH, HOME bên dưới */
(()=>{
 /* ---- TÙY CHỈNH ---- */
 const SPEED=430;      // tốc độ chấm (px/giây, theo khổ gốc)
 const TILT=34;        // độ nghiêng 3D của 2 vòng Bên đi vay / Bên cho vay (vòng P2P chỉ xoay tròn)
 const NOTCH=72;       // mỗi nấc của núm két sắt (5 chức năng = 72 độ)
 const HOME=4;         // rời chuột sau bao nhiêu giây thì vòng tự về vị trí ban đầu
 const TAIL=16;        // độ dài đuôi sáng

 const root=document.getElementById('p2p'),$=s=>root.querySelector(s),NS='http://www.w3.org/2000/svg';
 const stage=$('.p2p-stage'),wheel=$('.p2p-wheel'),flat=$('[data-flat]'),seg=$('[data-seg]'),top3=$('[data-top]');
 const el=(p,n,a)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e};
 const still=matchMedia('(prefers-reduced-motion:reduce)');

 const dx=matchMedia('(max-width:700px)'); // điện thoại: sơ đồ dọc 780 x 1500, máy tính: ngang 1905 x 880
 /* co giãn theo chiều rộng khung chứa */
 const fit=()=>{stage.style.transform=`scale(${root.clientWidth/(dx.matches?780:1905)})`};
 new ResizeObserver(fit).observe(root);fit();

 /* ---- Dựng các lớp 3D ---- */
 const disc=(p,r,z,css,m=360)=>{const i=document.createElement('i');i.style.cssText=`inset:${m-r}px;width:${2*r}px;height:${2*r}px;transform:translateZ(${z}px);${css}`;p.appendChild(i)};
 const c=$('[data-c]'),O='#F25424',arc=(r,a,b)=>{const q=t=>[r*Math.cos(t*Math.PI/180),r*Math.sin(t*Math.PI/180)].map(v=>v.toFixed(2));return`M${q(a)}A${r} ${r} 0 0 1 ${q(b)}`};
 el(c,'path',{d:arc(272.5,-90,0),fill:'none',stroke:O,'stroke-width':13,'stroke-dasharray':'1.6 6.24',opacity:.9});
 el(c,'path',{d:arc(271.5,90,180),fill:'none',stroke:'#F78564','stroke-width':13});
 for(const[a,b]of[[4,29],[36,84],[184,197],[202,238],[244,264]])el(c,'path',{d:arc(270,a,b),fill:'none',stroke:O,'stroke-width':1.6});
 const SEG_IMG="img/p2p-11.webp",CORE_IMG="img/p2p-12.webp";
 const pic=(p,src,z)=>{const m=new Image();m.src=src;m.alt='';m.style.transform=`translateZ(${z}px)`;p.appendChild(m)};
 for(let z=-14;z<0;z+=2)disc(seg,251,z,`border:5px solid ${z<-12?'#C93F14':'#F58A66'}`);  // bề dày đĩa ngoài
 disc(seg,250,-1,'background:#FFFAF8');pic(seg,SEG_IMG,0);
 disc(top3,166,1,'background:radial-gradient(#0000 80%,#B5380F55 90%,#0000 100%)');
 for(let z=2;z<34;z+=2)disc(top3,153,z,`border:12px solid ${z<6?'#C23C12':'#E04A1B'}`);     // bề dày đĩa giữa
 disc(top3,148,33,'background:#fff');pic(top3,CORE_IMG,34);
 const rim=el(top3,'svg',{});rim.style.transform='translateZ(4px)';

 root.querySelectorAll('[data-coin]').forEach(p=>{for(let z=-14;z<0;z+=2)disc(p,83,z,`border:5px solid ${z<-10?'#C93F14':'#F58A66'}`,135);disc(p,84,0,'background:#fff',135)});

 /* ---- Đường chạy của chấm, đúng chiều các mũi tên ---- */
 const NGANG=[
  {d:'M398 389H554L865 586',tag:0},                                               // Đăng ký vay
  {d:'M865 586A250.3 250.3 0 0 1 1365 586',rim:1},                                // xử lý trên sàn P2P
  {d:'M1365 586L1680 389H1848',tag:1,end:'cho'},                                  // Đơn đủ tiêu chuẩn
  {d:'M1848 352L1518 136H1317',tag:2},                                            // Duyệt giải ngân
  {d:'M1317 136V118Q1317 86 1285 86H942Q910 86 910 118V136'},                     // qua ngân hàng
  {d:'M910 136H716L398 348',tag:3,end:'vay'},                                     // Giải ngân
  {gap:160},
  {d:'M865 586L554 389H398',tag:4,end:'vay'},                                     // Lịch thanh toán
  {d:'M398 348L716 136H910',tag:5},                                               // Thanh toán (vay -> ngân hàng)
  {d:'M910 136V146Q910 178 942 178H1285Q1317 178 1317 146V136'},                  // qua ngân hàng
  {d:'M1317 136H1518L1848 352',tag:6,end:'cho'},                                  // Thanh toán (ngân hàng -> cho vay)
  {gap:260}];
 const DOC=[ // cùng thứ tự với NGANG
  {d:'M242 440H261Q285 440 285 464V903',tag:0},
  {d:'M285 903A250 250 0 1 0 495 903',rim:1},
  {d:'M495 903V464Q495 440 519 440H538',tag:1,end:'cho'},
  {d:'M650 328V99Q650 75 626 75H590',tag:2},
  {d:'M590 75V44Q590 20 566 20H214Q190 20 190 44V75'},
  {d:'M190 75H154Q130 75 130 99V328',tag:3,end:'vay'},
  {gap:160},
  {d:'M285 903V464Q285 440 261 440H242',tag:4,end:'vay'},
  {d:'M130 328V99Q130 75 154 75H190',tag:5},
  {d:'M190 75V106Q190 130 214 130H566Q590 130 590 106V75'},
  {d:'M590 75H626Q650 75 650 99V328',tag:6,end:'cho'},
  {gap:260}];
 const NEN=[[495,363,172,0],[1595,478,222,-33],[1659,268,200,33],[592,254,146,-33],[653,488,204,33],[809,110,160,0],[1425,110,156,0]], // nền sáng sau nhãn: tâm x, y, rộng, góc
  NEND=[[171,735,200,0],[606,760,196,0,72],[503,248,256,0],[238,192,178,0],[141,787,262,0],[246,248,196,0],[533,192,196,0]];
 let LEGS,tags,total,dots,s=0,cur=null;
 const legAt=s=>LEGS.find(l=>s<l.at+l.len)||LEGS[LEGS.length-1];
 const build=()=>{
  const v=dx.matches,box=v?'0 0 780 1500':'170 60 1905 880',g=$('[data-tags]');root.classList.toggle('doc',v);fit();
  for(const e of[g,flat,rim])e.replaceChildren();
  g.ownerSVGElement.setAttribute('viewBox',box);flat.setAttribute('viewBox',box);rim.setAttribute('viewBox',v?'30 770 720 720':'755 214 720 720');
  [['vay',v?130:284],['cho',v?650:1962]].forEach(([k,x])=>{const n=$(`[data-node=${k}]`);n.setAttribute('cx',x);n.setAttribute('cy',v?440:365)});
  for(const[x,y]of v?[[285,903],[495,903]]:[[865,586],[1365,586]]){el(rim,'circle',{cx:x,cy:y,r:19,fill:O,opacity:.22});el(rim,'circle',{cx:x,cy:y,r:14,fill:O,opacity:.45});el(rim,'circle',{cx:x,cy:y,r:10,fill:'#fff'})}
  tags=(v?NEND:NEN).map(([x,y,w,r,h=v?44:32])=>el(g,'rect',{class:'p2p-tag',x:x-w/2,y:y-h/2,width:w,height:h,rx:Math.min(22,h/2),transform:`rotate(${r} ${x} ${y})`}));
  LEGS=v?DOC:NGANG;total=0;const probe=el(flat,'g',{visibility:'hidden'});
  for(const l of LEGS){if(l.d){l.p=el(probe,'path',{d:l.d,fill:'none'});l.len=l.p.getTotalLength()}else l.len=l.gap;l.at=total;total+=l.len}
  dots=[];
  for(let i=TAIL;i>=0;i--){const f=1-i/(TAIL+1),mk=p=>{const g=el(p,'g',{visibility:'hidden'});
    if(i)el(g,'circle',{r:2+8*f,fill:'#FF7A45',opacity:(.5*f*f).toFixed(3)});
    else{el(g,'circle',{r:22,fill:O,opacity:.16});el(g,'circle',{r:16,fill:O,opacity:.3});el(g,'circle',{r:10,fill:'#fff',stroke:O,'stroke-width':5})}return g};
   dots.push({i,a:mk(flat),b:mk(rim)})}
  s=0;cur=null};
 const place=()=>{
  for(const d of dots){const q=s-d.i*7,l=q<0?{}:legAt(q),on=l.p&&(l.rim?d.b:d.a);
   for(const g of[d.a,d.b])g.setAttribute('visibility',g===on?'visible':'hidden');
   if(on){const p=l.p.getPointAtLength(q-l.at);on.setAttribute('transform',`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`)}}
  const l=legAt(s);if(l===cur)return;
  if(cur&&cur.end){const n=$(`[data-node=${cur.end}]`);n.classList.remove('on');n.getBoundingClientRect();n.classList.add('on')}
  cur=l;tags.forEach((t,i)=>t.classList.toggle('on',i===l.tag))};

 build();dx.addEventListener('change',build);

 /* ---- Xoay 3D + núm két sắt: chuột đi vòng quanh tâm bên nào, vòng quay theo bên đó ---- */
 const lim=v=>Math.max(-1,Math.min(1,v));
 const dial=(box,hit)=>{
  const layers=[...box.querySelectorAll('.p2p-l')].map(e=>({e,k:+e.dataset.k,s:+e.dataset.s||0,g:+e.dataset.g||0,seg:e===seg,a:0}));
  let hover=false,held=false,tx=0,ty=0,x=0,y=0,px=null,py=0,push=0,spin=0,vel=0,idle=9,goal=null;
  const aim=e=>{
   const r=hit.getBoundingClientRect(),R=r.width/2,nx=(e.clientX-r.left)/R-1,ny=(e.clientY-r.top)/R-1;
   if(px!==null&&(hover||held)){ // góc quét quanh tâm; sát tâm thì giảm lực để không giật
    const mx=(nx+px)/2,my=(ny+py)/2,d=(mx*(ny-py)-my*(nx-px))/Math.max(mx*mx+my*my,.16);
    push+=d*180/Math.PI;goal=null}
   px=nx;py=ny;tx=lim(nx);ty=lim(ny);hover=true};
  const leave=()=>{hover=held=false;px=null;tx=ty=0};
  hit.addEventListener('pointerenter',e=>{px=null;aim(e)});
  hit.addEventListener('pointermove',aim);
  hit.addEventListener('pointerdown',e=>{held=true;hit.setPointerCapture(e.pointerId);aim(e)});
  hit.addEventListener('pointerup',e=>{held=false;if(e.pointerType!=='mouse')leave()});
  hit.addEventListener('pointerleave',()=>{if(!held)leave()});
  hit.addEventListener('pointercancel',leave);hit.addEventListener('blur',leave);
  hit.addEventListener('keydown',e=>{const n={ArrowLeft:-1,ArrowRight:1}[e.key],v={ArrowUp:-.3,ArrowDown:.3}[e.key];
   if(e.key==='Escape')leave();if(!n&&!v)return;e.preventDefault();hover=true;idle=0;
   if(n)goal=(goal??Math.round(spin/NOTCH)*NOTCH)+n*NOTCH;else ty=lim(ty+v)});
  return dt=>{
   const f=1-Math.exp(-dt*7),was=spin;x+=(tx-x)*f;y+=(ty-y)*f;
   if(push){spin+=push;vel+=(Math.max(-900,Math.min(900,push/Math.max(dt,.008)))-vel)*.35;push=0;idle=0}
   else{idle+=dt;
    if(goal===null&&(idle<.12||Math.abs(vel)>90)){vel*=Math.exp(-dt*2.6);spin+=vel*dt}       // quay theo đà
    else{const back=!hover&&idle>HOME;if(back)goal=null;
     const to=back?Math.round(spin/360)*360:goal??Math.round(spin/NOTCH)*NOTCH,[k,c]=back?[16,8]:[120,13]; // khớp vào nấc
     for(let i=0;i<4;i++){vel+=((to-spin)*k-vel*c)*dt/4;spin+=vel*dt/4}}}
   for(const l of layers){l.a+=(still.matches?0:l.s*dt)+(spin-was)*l.g;
    l.e.style.transform=`rotateX(${(-y*TILT*l.k).toFixed(2)}deg) rotateY(${(x*TILT*l.k).toFixed(2)}deg) rotateZ(${(l.seg?spin:l.a).toFixed(2)}deg)`}}};
 const dials=[...root.querySelectorAll('.p2p-hit')].map(h=>dial(h.previousElementSibling,h));

 /* ---- Vòng lặp, tự dừng khi cuộn khỏi màn hình ---- */
 let last=0,raf=0;
 const loop=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!still.matches){s=(s+SPEED*dt)%total;place()}for(const d of dials)d(dt);raf=requestAnimationFrame(loop)};
 new IntersectionObserver(e=>{cancelAnimationFrame(raf);if(e[e.length-1].isIntersecting){last=performance.now();raf=requestAnimationFrame(loop)}}).observe(root);
})();
