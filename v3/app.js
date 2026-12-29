{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const vnd=n=>Math.round(n).toLocaleString('en-US');

/* ===== Menu, thông báo liên kết chưa gắn ===== */
const nav=$('.nav'),burger=$('.burger');
const menu=v=>{nav.classList.toggle('on',v);burger.setAttribute('aria-expanded',v)};
burger.onclick=()=>menu(!nav.classList.contains('on'));
let tt;const toast=m=>{const t=$('.toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2200)};
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href^="#"]');if(!a)return;
 const h=a.getAttribute('href');menu(false);
 if(h==='#'){e.preventDefault();toast('Bản demo: liên kết này chưa được gắn.');return}
 const g=/^#goi-(\d)$/.exec(h);if(g){e.preventDefault();pick(g[1]-1);$('#san-pham').scrollIntoView()}
});

/* ===== Về đầu trang (hiện khi gần cuối trang) + nút liên hệ ===== */
const totop=$('.totop');
const near=()=>{const v=innerHeight+scrollY>document.documentElement.scrollHeight-130;totop.classList.toggle('on',v);totop.tabIndex=v?0:-1};
addEventListener('scroll',near,{passive:true});addEventListener('resize',near);near();
totop.onclick=()=>scrollTo({top:0,behavior:calm?'auto':'smooth'});
const fab=$('.fab'),fabb=$('.fabb'),fabOn=v=>{fab.classList.toggle('on',v);fabb.setAttribute('aria-expanded',v);fabb.setAttribute('aria-label',v?'Đóng liên hệ':'Liên hệ')};
fabb.onclick=()=>fabOn(!fab.classList.contains('on'));
document.addEventListener('click',e=>{if(!fab.contains(e.target))fabOn(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&fab.classList.contains('on')){fabOn(false);fabb.focus()}});
$('.o1').addEventListener('click',e=>toast(e.currentTarget.dataset.t));

/* ===== Hộp cookie: hiện ở lần vào đầu tiên, nhớ lựa chọn 180 ngày =====
   Khi gắn Google Analytics, Facebook Pixel... chỉ tải chúng nếu lựa chọn là "tat-ca":
   addEventListener('tima-cookie',e=>{if(e.detail==='tat-ca'){ ...tải mã theo dõi... }}) */
const ckb=$('.ckb'),CK='tima-cookie';
const ckRead=()=>{try{const v=JSON.parse(localStorage.getItem(CK));return v&&Date.now()-v.t<180*864e5?v.c:null}catch{return null}};
const ckShow=()=>{ckb.hidden=false;void ckb.offsetWidth;ckb.classList.add('on')};
const ckTell=c=>setTimeout(()=>dispatchEvent(new CustomEvent('tima-cookie',{detail:c})));
$$('[data-ck]',ckb).forEach(b=>b.onclick=()=>{const c=b.dataset.ck;try{localStorage.setItem(CK,JSON.stringify({c,t:Date.now()}))}catch{}
 ckb.classList.remove('on');setTimeout(()=>ckb.hidden=true,600);ckTell(c)});
$$('a[href="#cookie"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();ckShow()})); // mở lại từ chân trang
{const c=ckRead();if(c)ckTell(c);else setTimeout(ckShow,900)}

/* ===== Hero: 3 thông điệp ===== */
const sl=$$('.slides>div'),dt=$$('.hero .dots button');let hs=0,ht;
const arts=$$('.art'),ART=[1,0,1]; // 0 = điện thoại, 1 = nhóm khách hàng. Slide 3 tạm dùng chung hình với slide 1
const hero=(i,dir=i>hs?1:-1,dx=0)=>{const old=sl[hs],now=sl[i];
 if(i!==hs){ // slide cũ trôi tiếp theo hướng kéo, slide mới đi vào từ phía ngược lại
  sl.forEach(s=>{if(s!==old)s.style.cssText=''});
  old.style.translate=dx-dir*70+'px';old.style.opacity='';setTimeout(()=>{if(!old.classList.contains('on'))old.style.cssText=''},650);
  now.style.cssText='transition:none;translate:'+dir*70+'px';now.offsetWidth;now.style.cssText=''}
 hs=i;arts.forEach((s,k)=>s.classList.toggle('on',k===ART[i]));sl.forEach((s,k)=>s.classList.toggle('on',k===i));dt.forEach((s,k)=>s.classList.toggle('on',k===i));clearInterval(ht);if(!calm)ht=setInterval(()=>hero((hs+1)%3,1),6500)};
dt.forEach((d,i)=>d.onclick=()=>hero(i));hero(0);
/* Kéo banner bằng chuột hoặc vuốt để đổi slide */
{const h=$('.hero');let id=null,x0=0,y0=0,dx=0,go=false,t0=0;
 const follow=x=>{sl[hs].style.translate=x+'px';sl[hs].style.opacity=1-Math.min(.75,Math.abs(x)/600);h.style.setProperty('--ax',Math.max(-46,Math.min(46,x*.14))+'px')};
 h.addEventListener('pointerdown',e=>{go=false;if(e.button||!e.isPrimary||e.target.closest('.dots'))return;id=e.pointerId;x0=e.clientX;y0=e.clientY;dx=0;t0=e.timeStamp});
 addEventListener('pointermove',e=>{if(e.pointerId!==id)return;dx=e.clientX-x0;
  if(!go){if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(e.clientY-y0))return;go=true;clearInterval(ht);h.classList.add('drag')}
  follow(dx)});
 const end=e=>{if(e.pointerId!==id)return;id=null;if(!go)return;h.classList.remove('drag');h.style.removeProperty('--ax');
  const fast=Math.abs(dx)>30&&Math.abs(dx)/(e.timeStamp-t0)>.5,ok=e.type==='pointerup'&&(Math.abs(dx)>80||fast);
  if(ok){const d=dx<0?1:-1;hero((hs+d+3)%3,d,dx)}else{sl[hs].style.cssText='';hero(hs)}};
 addEventListener('pointerup',end);addEventListener('pointercancel',end);
 h.addEventListener('dragstart',e=>e.preventDefault());
 h.addEventListener('click',e=>{if(go){e.preventDefault();e.stopPropagation();go=false}},true)}

/* ===== 5 gói vay: sửa nội dung tại đây ===== */
const PROD=[ // thứ tự ở đây trùng thứ tự tab. l: nhãn dưới 3 số liệu. k: kiểu thẻ trên ảnh (tb = thông báo giải ngân, gon = chỉ có số tiền)
 {tag:'Giữ đăng ký xe Ô tô',h:'Giữ xe tiếp bước<br>Khai mở nguồn vốn 24/7',f:['Đến 2 tỷ','Đến 36 tháng','1,08%/tháng'],p:'Tận dụng giá trị chiếc ô tô để bổ sung nguồn vốn cho kinh doanh, chi tiêu và các kế hoạch cá nhân. Giữ đăng ký xe bản gốc theo điều kiện, khách hàng vẫn sử dụng xe đi lại.',
  c:['Hạn mức vay nhanh 24/7','2,000,000,000đ','Vay Online qua đăng ký ô tô','Thu đăng ký xe','Đăng ký vay nhanh 24/7'],bg:'<img class="full" src="img/p-247.webp" alt="Tư vấn viên Tima cạnh ô tô">',fg:''},
 {tag:'Không giữ đăng ký xe',h:'Xe vẫn đi, giấy tờ vẫn giữ<br>Chủ động vốn cùng TFast',f:['Đến 120 Triệu','Đến 36 tháng','1,08%/tháng'],p:'Khai mở giá trị từ chiếc ô tô bạn đang sở hữu mà không cần để lại đăng ký xe bản gốc. Chủ động nguồn vốn, không gián đoạn công việc và cuộc sống.',
  c:['Hạn mức vay nhanh T-Fast','120,000,000đ','Vay Online qua đăng ký ô tô','Không thu đăng ký xe','Đăng ký vay T-Fast'],bg:'<img class="full" src="img/p-tfast.webp" alt="Tư vấn viên Tima">',fg:'<img class="fg" src="img/p-tfast-fg.webp" alt="">'},
 {tag:'Sàn kết nối tài chính',h:'Không cần thế chấp<br>Chủ động vốn đến 15 triệu',f:['Đến 15 Triệu','Đến 36 tháng','2 giờ'],l:'Giải ngân trong ngày',p:'Giải pháp vay tiêu dùng dành cho cá nhân. Linh hoạt đáp ứng nhu cầu mua sắm, chi tiêu và các kế hoạch trong cuộc sống.',
  k:'tb',c:['Thông báo giải ngân từ Tima','+12,000,000đ','HD 62812','Gói vay Tín chấp'],bg:'<img class="full" src="img/p-tin-chap.webp" alt="Khách hàng vay tín chấp cầm điện thoại mở ứng dụng Tima One">',fg:'<img class="mu" src="img/p-tin-chap-fg.webp" alt="">'},
 {tag:'Sàn kết nối tài chính',h:'Chạm tay vào chiếc xe mơ ước<br>Vay đến 2 Tỷ Đồng',f:['Đến 2 Tỷ Đồng','Đến 36 tháng','Trong ngày'],l:'Giải ngân trong ngày',p:'Hiện thực hóa kế hoạch sở hữu ô tô với giải pháp vay mua xe trả góp. Kết nối đối tác tài chính và showroom, linh hoạt lựa chọn phương án phù hợp với khả năng tài chính.',
  c:['Hạn mức vay Mua xe ô tô','2,000,000,000đ','Thời hạn lên tới 36 tháng','Giải ngân trong ngày','Đăng ký vay mua xe'],bg:'<img class="full" src="img/p-mua-oto.webp" alt="Gia đình nhận chìa khoá ô tô từ tư vấn viên Tima">',fg:''},
 {tag:'Vay qua Đăng ký xe máy',h:'Xe vẫn chạy, vốn sẵn sàng<br>Vay đến 50 triệu đồng',f:['Đến 50 Triệu','Đến 36 tháng','2 giờ'],l:'Giải ngân trong ngày',p:'Tận dụng đăng ký xe máy để tiếp cận nguồn vốn phục vụ chi tiêu, sinh hoạt và những nhu cầu tài chính phát sinh. Đăng ký thuận tiện, vẫn sử dụng xe đi lại.',
  k:'gon',c:['Vay qua Đăng ký Xe máy','50,000,000đ'],bg:'<img class="full" src="img/p-xe-may.webp" alt="Hai khách hàng đi xe máy cầm giấy đăng ký xe">',fg:''}];
const AR='<svg class="ar" viewBox="0 0 24 14" width="20" height="12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 7h21M16.500 1.500L22 7l-5.500 5.500"/></svg>';
const IC=[ // ví, lịch, phần trăm, giải ngân nhanh
 '<g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15h27a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4z" fill="#FFE3DA" stroke="none"/><path d="M4 15l19-9 5 9M4 15v18a4 4 0 0 0 4 4h23a4 4 0 0 0 4-4v-3M35 21v-2a4 4 0 0 0-4-4H4M12 15L27 9l3.500 6M39 21H29a4.500 4.500 0 0 0 0 9h10z"/><circle cx="30" cy="25.500" r="1"/></g>',
 '<g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="7" width="34" height="31" rx="4" fill="#FFE3DA" stroke="none"/><rect x="4" y="7" width="34" height="31" rx="4"/><path d="M4 15.500h34M12 3.500v7M30 3.500v7M9.500 21h4M28.500 21h4M9.500 31h4M28.500 31h4"/><circle cx="21" cy="26.500" r="6.500" fill="#fff"/><path d="M21 23v4l2.500 1.500"/></g>',
 '<g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4l4.800 3.300 5.800-.2 1.700 5.500 4.700 3.500L37.200 22l1.800 5.900-4.700 3.500-1.700 5.500-5.800-.2L22 40l-4.800-3.300-5.800.2-1.700-5.500L5 27.900 6.800 22 5 16.100l4.700-3.500 1.700-5.500 5.800.2z" fill="#FFE3DA"/><path d="M27 17L17 27"/><circle cx="17.500" cy="17.500" r="2"/><circle cx="26.500" cy="26.500" r="2"/></g>',
 '<g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="24" cy="23" r="15" fill="#FFE3DA"/><path d="M24 14.500V23l5.500 3.500M3 15h7M2 23h5M4 31h6"/></g>'];
const CARD=['<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.800"><rect x="2" y="3" width="16" height="14" rx="3"/><path d="M2 8h16M5.500 13h3"/></svg>','<svg viewBox="0 0 20 20"><path d="M4 3h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-5l-4 3v-3H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#F7A585"/><circle cx="16" cy="4" r="3.200" fill="#F05A2B"/></svg>'];
const LB=['Hạn mức tối đa','Thời hạn vay','Lãi suất tham khảo'],pane=$('#pane'),tabs=$$('.tabs button');
const html=d=>`<div class="info"><span class="tag">${d.tag}</span><h3>${d.h}</h3><ul class="facts">${d.f.map((x,k)=>`<li><svg viewBox="0 0 44 44" aria-hidden="true">${IC[k===2&&d.l?3:k]}</svg><b>${x}</b><span>${k===2&&d.l||LB[k]}</span></li>`).join('')}</ul><p>${d.p}</p><div class="acts"><a class="btn" href="#ung-dung">Đăng ký vay ngay ${AR}</a><a class="btn line" href="#cach-hoat-dong">Tìm hiểu thêm ${AR}</a></div></div><div class="pic">${d.bg}<div class="lim ${d.k||''}" aria-hidden="true"><small>${d.k==='tb'?CARD[1]:CARD[0]}${d.c[0]}</small><b>${d.c[1]}</b>${d.c[2]?`<div><span>${d.c[2]}</span><span>${d.c[3]}</span></div>`:''}${d.c[4]?`<em>${d.c[4]} &nbsp;→</em>`:''}</div>${d.fg}</div>`;
const pick=(i,anim=true)=>{const d=PROD[i];
 tabs.forEach((t,k)=>{t.setAttribute('aria-selected',k===i);t.tabIndex=k===i?0:-1});
 const bar=tabs[0].parentNode;bar.scrollTo({left:tabs[i].offsetLeft-bar.offsetLeft-40,behavior:'smooth'});
 pane.setAttribute('aria-labelledby','tab-'+(i+1));pane.classList.remove('swap');void pane.offsetWidth;
 pane.innerHTML=html(d);
 if(anim)pane.classList.add('swap')};
tabs.forEach((t,i)=>{t.onclick=()=>pick(i);t.onkeydown=e=>{const k={ArrowRight:1,ArrowLeft:-1}[e.key];if(k){const n=(i+k+5)%5;pick(n);tabs[n].focus({preventScroll:true})}}});
{const g=/^#goi-(\d)$/.exec(location.hash);pick(g&&PROD[g[1]-1]?g[1]-1:0,false)}

/* ===== Tự chuyển gói kiểu story: chạy hết 1 thanh thì sang gói tiếp theo ===== */
const STORY=7; // số giây hiển thị mỗi gói
{const box=$('.prod'),hold=v=>box.classList.toggle('hold',v);
 // giữ chiều cao chung cho 5 gói để trang không bị nhảy khi tự chuyển
 let w0=0;const level=()=>{if(pane.clientWidth===w0)return;w0=pane.clientWidth;const t=document.createElement('div');t.className='pane';t.style.cssText=`position:absolute;visibility:hidden;pointer-events:none;width:${w0}px;min-height:0;align-items:start`;pane.after(t);let h=0;
  for(const d of PROD){t.innerHTML=html(d).replace(/<img[^>]*>/g,'');h=Math.max(h,t.firstChild.offsetHeight)}t.remove();pane.style.setProperty('--ih',h+'px')};
 document.fonts.ready.then(()=>{w0=0;level()});addEventListener('resize',level);
 if(!calm){box.classList.add('auto');box.style.setProperty('--story',STORY+'s');let ready=false;
  new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;box.classList.toggle('run',v); // chỉ chạy khi đang nhìn thấy
   if(v&&!ready){ready=true;PROD.forEach(d=>{for(const m of (d.bg+d.fg).matchAll(/src="([^"]+)"/g))new Image().src=m[1]})}},{threshold:.3}).observe(pane);
  tabs.forEach((t,i)=>t.addEventListener('animationend',e=>{if(e.animationName==='story')pick((i+1)%PROD.length)}));
  // tạm dừng khi khách rê chuột đọc nội dung, dùng bàn phím hoặc giữ tay trên màn hình
  pane.addEventListener('pointerover',e=>{if(e.pointerType==='mouse')hold(!!e.target.closest('.info'))});
  pane.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')hold(true)});
  for(const n of['pointerup','pointercancel','pointerleave'])pane.addEventListener(n,e=>{if(n==='pointerleave'||e.pointerType!=='mouse')hold(false)});
  pane.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible'))hold(true)});pane.addEventListener('focusout',()=>hold(false))}}

/* ===== Nét trang trí + căn giữa sơ đồ P2P trên điện thoại ===== */
{ // nền mục "Sàn kết nối": đường gấp khúc hai bên + vài đốm sáng chạy dọc. Nền "Đối tác chia sẻ" là img/nen-doi-tac.svg
 const O='#F7A15C',grad=(id,x1,y1,x2,y2,st)=>`<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([o,a])=>`<stop offset="${o}" stop-color="${O}" stop-opacity="${a}"/>`).join('')}</linearGradient>`;
 const lines=(n,id,from)=>{let r='';for(let k=0;k<n;k++){const x=1466-24.7*k,y=0.3+49.1*k;
  const p=`M${x-190} ${y}H${x-26}C${x-4} ${y} ${x+10} ${y+8} ${x+23} ${y+23}L${x+72} ${y+77}Q${x+81} ${y+87} ${x+95} ${y+87}H${x+150}C${x+188} ${y+87} ${x+212} ${y+106} ${x+227} ${y+134}L${x+318} ${y+300}`;
  r+=`<path d="${p}" stroke="url(#${id})"/>`;if(from<99&&[3,5,12,14].includes(k))r+=`<path class="run" style="animation-delay:${-(k*1.7%7).toFixed(1)}s" d="${p.replace(/^M\S+/,'M'+(x-60))}"/>`}return r};
 let r=lines(15,'hR',4),f='';
 for(let k=0;k<6;k++){const x=1350+24.5*k,y=770.5-49.2*k;f+=`<path d="M1440 ${y}H${x}Q${x-16} ${y} ${x-28} ${y+13}L${x-90} ${y+82}" stroke="${O}" stroke-opacity="${(.26-k*.035).toFixed(2)}"/>`}
 $('.how .fr').innerHTML=`<defs>${grad('hR',960,560,1440,800,[[0,0],[.3,.34],[.7,.6],[1,.95]])}</defs><g transform="translate(-87 354) rotate(-15)">${r+f}</g>`;
 // bên trái: cùng họ nét với bên phải, dời sang trái, mờ dần về giữa (mask trong style.css)
 $('.how .fl').innerHTML=`<defs>${grad('hL',0,0,1,0,[[0,.6],[1,.6]])}</defs><g transform="translate(-1305.500 354) rotate(-15)">${lines(15,'hL',99)+f}</g>`;}
{const b=$('.p2pbox');b.scrollLeft=(b.scrollWidth-b.clientWidth)/2}

/* ===== Giải thưởng: bấm năm để đổi nội dung trong khung, tự chuyển mỗi AWARD giây ===== */
const AWARD=5;
{const bs=$$('.awl button'),fr=$('.fra'),box=$('.awg');let cur=1,see=false,held=false;
 const set=(i,an=true)=>{cur=i;bs.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));const d=bs[i].dataset;fr.children[0].textContent=d.b;fr.children[1].innerHTML=d.s;fr.children[2].textContent=d.b===d.y?'':d.y;fr.classList.remove('go');void fr.offsetWidth;if(an)fr.classList.add('go')};
 bs.forEach((b,i)=>b.onclick=()=>{held=true;set(i)});set(1,false);
 new IntersectionObserver(e=>see=e[e.length-1].isIntersecting,{threshold:.4}).observe(box);
 box.addEventListener('pointerenter',()=>held=true);box.addEventListener('pointerleave',()=>held=false);
 if(!calm)setInterval(()=>{if(see&&!held&&!document.hidden)set((cur+1)%bs.length)},AWARD*1000)}

/* ===== Đối tác chia sẻ: thêm đối tác chỉ cần thêm <figure>. SAY = giây mỗi ý kiến ===== */
const SAY=7;
{const box=$('.qt'),fg=$$('.qs figure'),n=fg.length;let cur=0,see=false,held=false,timer,x0=null;
 const set=i=>{cur=(i+n)%n;fg.forEach((f,k)=>{f.classList.toggle('on',k===cur);f.setAttribute('aria-hidden',k!==cur)});clearInterval(timer);if(!calm)timer=setInterval(()=>{if(see&&!held&&!document.hidden)set(cur+1)},SAY*1000)};
 const [a,b]=$$('.qn button');a.onclick=()=>set(cur-1);b.onclick=()=>set(cur+1);set(0);
 new IntersectionObserver(e=>see=e[e.length-1].isIntersecting,{threshold:.4}).observe(box);
 box.addEventListener('pointerenter',e=>held=e.pointerType==='mouse');box.addEventListener('pointerleave',()=>held=false);
 box.style.touchAction='pan-y';box.addEventListener('pointerdown',e=>{if(!e.button&&!e.target.closest('button'))x0=e.clientX});
 addEventListener('pointerup',e=>{if(x0===null)return;const d=e.clientX-x0;x0=null;if(Math.abs(d)>50)set(cur+(d<0?1:-1))});addEventListener('pointercancel',()=>x0=null)}

/* ===== Tin tức ===== */
/* Tin tức: lướt ngang, chấm trang như banner, tự chuyển mỗi NEWS giây */
const NEWS=6,fs=$$('.fl button'),nw=$('.gridn'),nd=$('.news .nd'),art=$$('.gridn a');
{let pages=1,cur=0,see=false,held=false,timer;
 const per=()=>+getComputedStyle(nw).getPropertyValue('--n')||1,step=()=>nw.clientWidth+24;
 const mark=()=>{const end=nw.scrollLeft>nw.scrollWidth-nw.clientWidth-4;cur=end&&nw.scrollLeft>4?pages-1:Math.min(pages-1,Math.round(nw.scrollLeft/step()));[...nd.children].forEach((b,i)=>{b.classList.toggle('on',i===cur);b.setAttribute('aria-current',i===cur)})};
 const to=i=>nw.scrollTo({left:i*step(),behavior:calm?'auto':'smooth'});
 const auto=()=>{clearInterval(timer);if(!calm)timer=setInterval(()=>{if(see&&!held&&!document.hidden&&pages>1)to((cur+1)%pages)},NEWS*1000)};
 const build=()=>{pages=Math.ceil(art.filter(a=>!a.hidden).length/per());nd.innerHTML=pages<2?'':Array.from({length:pages},(_,i)=>`<button type="button" aria-label="Trang tin ${i+1}"></button>`).join('');[...nd.children].forEach((b,i)=>b.onclick=()=>{to(i);auto()});mark()};
 let pw=0;addEventListener('resize',()=>{if(per()!==pw){pw=per();build()}else mark()});pw=per();build();auto();
 nw.addEventListener('scroll',mark,{passive:true});
 new IntersectionObserver(e=>{see=e[e.length-1].isIntersecting},{threshold:.4}).observe(nw);
 nw.addEventListener('pointerenter',()=>held=true);nw.addEventListener('pointerleave',()=>held=false);
 nw.addEventListener('focusin',()=>held=true);nw.addEventListener('focusout',()=>held=false);
 // kéo bằng chuột
 let sx=null,sl=0,moved=false;
 nw.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;sx=e.clientX;sl=nw.scrollLeft;moved=false});
 addEventListener('pointermove',e=>{if(sx===null)return;const d=e.clientX-sx;if(Math.abs(d)>6){moved=true;nw.classList.add('drag')}if(moved)nw.scrollLeft=sl-d});
 addEventListener('pointerup',e=>{if(sx===null)return;const d=e.clientX-sx;sx=null;if(!moved)return;const p=Math.round(sl/step())+(d<-60?1:d>60?-1:0);to(Math.max(0,Math.min(pages-1,p)));setTimeout(()=>nw.classList.remove('drag'),450)});
 nw.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
 fs.forEach(b=>b.onclick=()=>{fs.forEach(x=>x.setAttribute('aria-pressed',x===b));art.forEach(a=>a.hidden=!!b.dataset.f&&a.dataset.c!==b.dataset.f);nw.scrollLeft=0;build();auto()})}

/* =====================================================================
   ĐIỆN THOẠI: 4 kịch bản, chấm tròn chạm màn hình
   ===================================================================== */
const I=(d)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ic={user:I('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>'),face:I('<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M9 10v1M15 10v1M9 15c2 1.500 4 1.500 6 0"/>'),pen:I('<path d="M4 20l4-1L19 8l-3-3L5 16zM13 20h7"/>'),bell:I('<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>'),ok:I('<path d="M5 12l5 5 9-10"/>'),coin:I('<circle cx="12" cy="12" r="9"/><path d="M15 9c-1-1.500-6-1.500-6 .8 0 2.700 6 1.700 6 4.400 0 2.300-5 2.300-6 .8M12 6v12"/>'),down:I('<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>'),home:I('<path d="M4 11l8-7 8 7v9H4z"/>'),qr:I('<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2M20 14v6M14 20h2"/>')};
const sb='<div class="sb"><span>9:41</span><i></i></div>';
// số liệu trên thông báo và màn thành công: sửa tại đây (khớp với ảnh màn hình)
const LOAN={so:'50,000,000đ',hd:'HD-1043102',tra:'8,852,968đ'};
// màn hình thật của app: ảnh trong img/, toạ độ tính theo khổ 375 x 812. fa = đổi màn kiểu mờ dần
const img=(n,x='',fa='')=>`<div class="s ${fa&&'fa'}" data-s="${n}"><img class="bgi" src="img/app-${n}.webp" alt="">${x}</div>`;
const S={ // các màn hình
store:`<div class="s" data-s="store">${sb}<div class="ap"><div class="hdr">‹ Tìm kiếm</div><div class="m"><img src="img/icon-app.webp" alt=""><b>Tima One</b><span>Nền tảng kết nối Tài Chính Số</span><div class="gb" data-e="get">NHẬN</div></div><div class="f"><div>Danh mục<b>Tài chính</b></div><div>Nhà phát triển<b>Tima</b></div><div>Ngôn ngữ<b>Tiếng Việt</b></div></div><div class="sh"><img src="img/app-splash.webp" alt=""><img src="img/app-truoc-dn.webp" alt=""></div></div></div>`,
splash:`<div class="s zo" data-s="splash"><img class="bgi" src="img/app-splash.webp" alt=""><div class="ld2" data-e="ld"></div><div data-e="finger" style="position:absolute;left:142px;top:560px;width:90px;height:90px"></div></div>`,
"truoc-dn":img('truoc-dn'),
"dang-ky":img('dang-ky','<i class="tick" data-e="tick">✓</i>'),
"so-dt":img('so-dt','<div class="tel" data-e="tel" style="background:#fafafa"><span></span></div>'),
otp:img('otp','<div data-e="otp">'+[0,1,2,3,4,5].map(i=>`<i class="od" style="left:${77.5+44*i}px"></i>`).join('')+'</div><i class="key" data-e="key"></i>'),
home:img('home'),
nhac:img('nhac','',1),
"khoan-vay":img('khoan-vay'),
"cccd-truoc":img('cccd-truoc','<div class="cam"><span class="ln"></span></div><i class="fls"></i>'),
"cccd-sau":img('cccd-sau','<div class="cam"><span class="ln"></span></div><i class="fls"></i>'),
nfc:img('nfc'),
"nfc-xong":img('nfc-xong','',1),
"mat-trai":img('mat-trai'),
"mat-thang":img('mat-thang','',1),
xong:img('xong'),
ky:`<div class="s" data-s="ky"><img class="bgi" src="img/app-home.webp" alt=""><div class="dim" data-e="dim"></div><div class="sheet" data-e="m3"><h4>Ký hợp đồng</h4><div class="tl"><i></i><i style="width:92%"></i><i style="width:97%"></i><i style="width:60%"></i></div><div class="sig"><svg viewBox="0 0 320 110"><path d="M50 70c18-50 40-58 34-14s-20 38 6 2 30-20 22 4 16 12 28-8 16 22 32 2 22-30 24-6 20 14 34-4 26-6 46-10"/></svg></div><div class="b" data-e="b3">Xác nhận ký</div></div></div>`,
don:img('don'),
"bao":`<div class="s" data-s="bao"><img class="bgi" src="img/app-home.webp" alt=""><div class="ntf" data-e="ntf"><img src="img/icon-app.webp" alt=""><span>Thông báo giải ngân từ Tima</span><b>+${LOAN.so}</b><span>Giải ngân hợp đồng ${LOAN.hd}</span></div></div>`,
lich:img('lich'),
"tt-luu-y":img('tt-luu-y'),
"tt-qr":img('tt-qr','<div class="dim" data-e="dim"></div><div class="pq zq" data-e="zq"><img src="img/qr-demo.svg" alt=""><span class="ln"></span></div><div class="qm" data-e="qm">Đang quét mã…</div>',1),
done:`<div class="s zo" data-s="done">${sb}<div class="dn"><div class="ck">${Array.from({length:14},(_,i)=>`<i style="--a:${i*25.7}deg;background:${['#F05A2B','#FFB27F','#1FA34A','#FFD23F'][i%4]}"></i>`).join('')}<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/><path d="M30 52l14 14 27-30"/></svg></div><h4 style="font-size:22px;margin:0">Thanh toán thành công</h4><div class="big" style="margin:8px 0 22px">${LOAN.tra}</div><div class="crd"><div class="kv" style="border:0"><span>Hợp đồng</span><b>${LOAN.hd}</b></div><div class="kv"><span>Nội dung</span><b>TC95778</b></div><div class="kv"><span>Trạng thái</span><b>Đã ghi nhận</b></div></div><div class="b" style="margin-top:22px">Về trang chủ</div></div></div>`};

const show=$('#show'),vp=$('#vp'),pops=$('#pops'),chips=$$('.chips button');
let run=0,vis=false,fin;const STOP={};
new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting},{threshold:.25}).observe(show);
const E=k=>$(`[data-e="${k}"]`,vp);
const player=id=>{ // mọi bước chờ đều dừng khi cuộn khỏi màn hình
 const wait=ms=>new Promise((ok,no)=>{let left=ms,l=performance.now();const f=t=>{if(id!==run)return no(STOP);if(vis&&!document.hidden)left-=Math.min(100,t-l);l=t;left<=0?ok():requestAnimationFrame(f)};requestAnimationFrame(f)});
 const go=n=>$$('.s',vp).forEach(s=>s.classList.toggle('on',s.dataset.s===n));
 // chạm vào phần tử hoặc toạ độ [x, y] trên màn hình
 const tap=async(el,ms=720)=>{let x,y;if(Array.isArray(el))[x,y]=el;else{const v=vp.getBoundingClientRect(),k=v.width/375,r=el.getBoundingClientRect();x=(r.left+r.width/2-v.left)/k;y=(r.top+r.height/2-v.top)/k}
  const p=`translate(${x}px,${y}px)`;fin.style.transitionDuration=ms+'ms,300ms';
  fin.classList.add('on');fin.style.transform=p;await wait(ms);fin.style.transform=p+' scale(.78)';fin.classList.add('tap');await wait(Math.min(240,ms));fin.style.transform=p;await wait(Math.min(150,ms/2));fin.classList.remove('tap')};
 const type=async(el,t)=>{const s=$('span',el);el.classList.add('on');for(let i=1;i<=t.length;i++){s.textContent=t.slice(0,i);await wait(38)}el.classList.remove('on')};
 const pop=(c,i,b,t,g)=>{const p=document.createElement('div');p.className='pp '+c;p.innerHTML=`<i>${ic[i]}</i><b class="${g||''}">${b}</b><span>${t}</span>`;pops.append(p);void p.offsetWidth;p.classList.add('on')};
 return{wait,go,tap,type,pop}};
const shot=async(p,n)=>{const f=$(`[data-s="${n}"] .fls`,vp);await p.tap([187,717]);f.classList.add('go');await p.wait(420)};
const SCENES=[
 [['store','splash','truoc-dn','dang-ky','so-dt','otp','home'],async p=>{ // 1. Vay nhanh trên 1 ứng dụng
  p.go('store');await p.wait(900);const g=E('get');await p.tap(g);g.classList.add('ld');for(let i=0;i<=100;i+=4){g.style.setProperty('--p',i);await p.wait(40)}
  g.classList.remove('ld');g.textContent='MỞ';p.pop('c','down','Đã cài Tima One','Sẵn sàng sử dụng');await p.wait(400);await p.tap(g);
  p.go('splash');await p.wait(900);await p.tap(E('finger'));E('ld').classList.add('on');await p.wait(900);
  p.go('truoc-dn');await p.wait(900);await p.tap([187,694]);
  p.go('dang-ky');await p.wait(700);await p.tap([24,322]);E('tick').classList.add('on');await p.wait(250);await p.tap([187,368]);
  p.go('so-dt');await p.wait(600);await p.type(E('tel'),'0912345678');await p.tap([187,750]);
  p.go('otp');await p.wait(600);const od=$$('.od',vp),K={1:[63,565],2:[187,565],3:[313,565],4:[63,616],5:[187,616],6:[313,616],8:[187,667]},key=E('key');
  for(const[i,n]of[2,5,8,1,3,6].entries()){key.style.left=K[n][0]+'px';key.style.top=K[n][1]+'px';await p.tap(K[n],150);od[i].textContent=n;od[i].classList.add('on')}
  await p.wait(500);p.go('home');fin.classList.remove('on');p.pop('b','ok','Đăng ký thành công','Mọi gói vay trên 1 ứng dụng');await p.wait(3200)}],
 [['home','nhac','khoan-vay','cccd-truoc','cccd-sau','nfc','nfc-xong','mat-trai','mat-thang','xong','ky'],async p=>{ // 2. Online 100%
  p.go('home');await p.wait(900);p.go('nhac');await p.wait(900);await p.tap([187,557]);
  p.go('khoan-vay');await p.wait(1000);await p.tap([187,742]);
  p.go('cccd-truoc');await p.wait(1100);await shot(p,'cccd-truoc');p.go('cccd-sau');await p.wait(900);await shot(p,'cccd-sau');
  fin.classList.remove('on');p.go('nfc');await p.wait(1700);p.go('nfc-xong');await p.wait(1100);
  p.go('mat-trai');await p.wait(700);await p.tap([187,726]);fin.classList.remove('on');await p.wait(900);p.go('mat-thang');await p.wait(1300);p.pop('b','face','eKYC','Khuôn mặt đã xác thực');await p.wait(700);
  p.go('xong');p.pop('a','user','Cập nhật thông tin cá nhân','Thông tin đã được lưu');await p.wait(1700);
  p.go('ky');await p.wait(300);E('dim').classList.add('on');E('m3').classList.add('on');await p.wait(650);$('.sig',vp).classList.add('on');await p.wait(1400);await p.tap(E('b3'));E('m3').classList.remove('on');E('dim').classList.remove('on');fin.classList.remove('on');p.pop('c','pen','Ký hợp đồng','Đã ký điện tử');await p.wait(3000)}],
 [['bao','don','lich'],async p=>{ // 3. Quản lý khoản vay
  p.go('bao');await p.wait(900);E('ntf').classList.add('on');await p.wait(1400);await p.tap(E('ntf'));E('ntf').classList.remove('on');
  p.go('don');await p.wait(500);p.pop('b','coin','+'+LOAN.so,'Giải ngân hợp đồng '+LOAN.hd,'gr');await p.wait(2000);await p.tap([274,150]);
  p.go('lich');fin.classList.remove('on');await p.wait(700);p.pop('c','bell','Nhắc hạn thanh toán','Không lo quên kỳ trả nợ');await p.wait(3400)}],
 [['lich','tt-luu-y','tt-qr','done'],async p=>{ // 4. Thanh toán
  p.go('lich');await p.wait(900);await p.tap([314,326]);p.go('tt-luu-y');await p.wait(1500);await p.tap([333,496]);
  p.go('tt-qr');fin.classList.remove('on');await p.wait(800);E('dim').classList.add('on');E('zq').classList.add('on');E('qm').classList.add('on');await p.wait(3600);E('qm').textContent='Đã nhận mã, đang xử lý…';await p.wait(1000);
  p.go('done');await p.wait(900);p.pop('c','ok','Thanh toán trực tuyến','Ngay trên ứng dụng');await p.wait(3600)}]];
// tải trước ảnh màn hình khi sắp cuộn tới
{const pre=new IntersectionObserver(e=>{if(!e[0].isIntersecting)return;pre.disconnect();[...new Set(SCENES.flatMap(s=>s[0]))].forEach(k=>{for(const m of S[k].matchAll(/src="([^"]+)"/g))new Image().src=m[1]})},{rootMargin:'1200px'});pre.observe(show)}
const play=async n=>{const id=++run;chips.forEach((c,i)=>c.setAttribute('aria-pressed',i===n));
 $$('.pp',pops).forEach(e=>{e.classList.remove('on');setTimeout(()=>e.remove(),450)});
 vp.innerHTML=SCENES[n][0].map(k=>S[k]).join('')+'<div class="fin"></div>';fin=$('.fin',vp);void vp.offsetWidth;
 try{await SCENES[n][1](player(id));if(!calm)play((n+1)%4)}catch(e){if(e!==STOP)throw e}};
chips.forEach((c,i)=>c.onclick=()=>{play(i);if(show.getBoundingClientRect().top<40)show.scrollIntoView({block:'center'})});play(0); // điện thoại bị khuất thì cuộn về

/* ===== Hiện dần: cuộn đến đâu, từng mục hiện đến đó =====
   Thêm/bớt mục tại đây. Kiểu: up (từ dưới lên), lf (từ trái), rt (từ phải), zo (phóng nhẹ) */
const SHOW={
 up:'.mid .eye,.mid h2,.tabs,.info>*:not(.facts),.facts li,.how .eye,.how h2,.how .lead,.swipe,.net .ey2,.net h2,.hd2>p,.lgs,.h2s,.awl li,.pc,.say2 .ey2,.say2 h2,.orb,.app .ey2,.app h2,.app li,.app .get,.chips button,.note,.news h2,.fl button,.gridn a,.cta h2,.cta p,.cta .btn,.fc,.ap2,.fb>div',
 rt:'.pic,.more,.cup,.qt',
 zo:'.p2pbox,.show'};
const STEP=90; // khoảng cách giữa các mục hiện cùng lúc (mili giây)
if(!calm){
 const seen=new IntersectionObserver(es=>{let n=0;
  es.filter(e=>e.isIntersecting).sort((a,b)=>a.target.compareDocumentPosition(b.target)&4?-1:1).forEach(({target:t})=>{
   seen.unobserve(t);const d=Math.min(n++,9)*STEP;t.style.setProperty('--d',d+'ms');t.classList.add('in');
   setTimeout(()=>{t.classList.remove('rv','lf0','rt0','zo0','in');t.style.removeProperty('--d')},d+950)})}, // trả lại hiệu ứng hover gốc
  {rootMargin:'0px 0px -12% 0px'});
 for(const k in SHOW)$$(SHOW[k]).forEach(t=>{t.classList.add('rv',k+'0');seen.observe(t)});
}
/* Tìm cửa hàng: hai ô chọn cùng kiểu với menu, mở Google Maps */
{const go=v=>{$('.hub .ad').textContent=v;$('.hub .mp').href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(v)};
 const make=(d,done)=>{const b=$('button',d),ul=$('ul',d),all=$$('li',d);let at=null;
  const vis=()=>all.filter(l=>!l.hidden),mark=l=>{at=l;all.forEach(x=>x.classList.toggle('at',x===l));if(l&&d.classList.contains('on')){b.setAttribute('aria-activedescendant',l.id);l.scrollIntoView({block:'nearest'})}else b.removeAttribute('aria-activedescendant')};
  const open=o=>{d.classList.toggle('on',o);b.setAttribute('aria-expanded',o);mark(o?all.find(l=>l.getAttribute('aria-selected')==='true')||vis()[0]:null)};
  const pick=l=>{all.forEach(x=>x.setAttribute('aria-selected',x===l));$('span',b).textContent=l.textContent;open(false);done(l)};
  b.onclick=()=>open(!d.classList.contains('on'));
  all.forEach(l=>{l.onmousemove=()=>{if(at!==l)mark(l)};l.onclick=()=>{pick(l);b.focus()}});
  ul.onmousedown=e=>e.preventDefault(); // giữ con trỏ ở nút
  b.onblur=()=>open(false);
  b.onkeydown=e=>{const on=d.classList.contains('on'),v=vis(),i=v.indexOf(at),k=e.key;
   if(k==='Escape'&&on){open(false)}
   else if(k==='ArrowDown'||k==='ArrowUp'){if(!on)open(true);else mark(v[Math.max(0,Math.min(v.length-1,i+(k==='ArrowDown'?1:-1)))])}
   else if(on&&k==='Home')mark(v[0]);else if(on&&k==='End')mark(v[v.length-1]);
   else if(on&&(k==='Enter'||k===' ')&&at)pick(at);else return;
   e.preventDefault()};
  return{all,pick}};
 const s2=make($('.s2'),l=>go(l.dataset.v));
 make($('.s1'),a=>{const t=a.dataset.t;s2.all.forEach(l=>l.hidden=!!t&&l.dataset.t!==t);s2.pick(s2.all.find(l=>!l.hidden))});
 // chưa chọn điểm nào thì nút Chỉ đường mở danh sách để khách chọn
 $('.hub .mp').addEventListener('click',e=>{if(e.currentTarget.getAttribute('href')[0]==='#'){e.preventDefault();e.stopPropagation();const b=$('.s2 button');b.focus();if(!$('.s2').classList.contains('on'))b.click()}})}
}
