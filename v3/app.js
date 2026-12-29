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
const arts=$$('.art'),ART=[0,1,1]; // 0 = điện thoại, 1 = nhóm khách hàng. Slide 3 tạm dùng chung hình với slide 2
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
const IC=[ // ví, lịch, phần trăm, giải ngân nhanh. Nét #F25F22, nền chuyển #FDDCCD sang #FFF7F0
 '<defs><linearGradient id="icg0" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FDDCCD"/><stop offset="1" stop-color="#FFF7F0"/></linearGradient></defs><g fill="url(#icg0)"><path d="M17 16L25 8.600 32 16z"/><rect x="7.600" y="19" width="27.600" height="19.300" rx="2"/></g><g fill="none" stroke="#F25F22" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M37.200 23.700V19a2 2 0 0 0-2-2H8.800a3.200 3.200 0 0 1 0-6.400h7M29.500 10.600h4.700a1.800 1.800 0 0 1 1.800 1.800V17M5.600 13.800v22.500a4 4 0 0 0 4 4h25.600a2 2 0 0 0 2-2v-5"/><path d="M10.800 17l8.600-9a1.400 1.400 0 0 1 2 0l.9.8M14.600 17L24 8a1.400 1.400 0 0 1 2 0l7.900 9"/><path fill="#fff" d="M40.200 25v7a1.300 1.300 0 0 1-1.300 1.300h-7.500a4.800 4.800 0 0 1 0-9.600h7.500a1.300 1.300 0 0 1 1.300 1.300z"/><circle cx="31.200" cy="28.500" r="1.800"/></g>',
 '<defs><linearGradient id="icc" x1="0" x2="1"><stop stop-color="#EF4123"/><stop offset="1" stop-color="#F7941D"/></linearGradient><linearGradient id="icg1" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FDDCCD"/><stop offset="1" stop-color="#FFF7F0"/></linearGradient></defs><g fill="url(#icg1)"><rect x="7.500" y="19.500" width="29.900" height="18.900" rx="1.500"/></g><g fill="none" stroke="#F25F22" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><rect x="5.500" y="10.600" width="33.900" height="29.700" rx="3.600"/><path d="M5.500 17.600h33.900M10.200 22.500h3.200M31.500 22.500h3.200M10.200 35.600h3.200M31.500 35.600h3.200"/><g fill="#fff"><rect x="12.100" y="7.300" width="3.200" height="6.400" rx="1.600"/><rect x="29.500" y="7.300" width="3.200" height="6.400" rx="1.600"/></g><circle cx="22.450" cy="30.300" r="6.100" fill="#fff" stroke="url(#icc)"/><path stroke="#F0522A" d="M22.450 27v3.500l2.400 1.600"/></g>',
 '<defs><linearGradient id="icg2" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FDDCCD"/><stop offset="1" stop-color="#FFF7F0"/></linearGradient></defs><g fill="url(#icg2)"><path d="M22.7 10.5L23.4 10.4L24.2 10.1L24.9 9.7L25.8 9.3L26.7 9.0L27.6 8.8L28.5 8.9L29.3 9.2L29.9 9.8L30.4 10.5L30.8 11.4L31.1 12.3L31.4 13.1L31.8 13.8L32.2 14.4L32.8 14.8L33.5 15.2L34.3 15.5L35.2 15.8L36.1 16.2L36.8 16.7L37.4 17.3L37.7 18.1L37.8 19.0L37.6 19.9L37.3 20.8L36.9 21.7L36.5 22.4L36.2 23.2L36.1 23.9L36.2 24.6L36.5 25.4L36.9 26.1L37.3 27.0L37.6 27.9L37.8 28.8L37.7 29.7L37.4 30.5L36.8 31.1L36.1 31.6L35.2 32.0L34.3 32.3L33.5 32.6L32.8 33.0L32.2 33.4L31.8 34.0L31.4 34.7L31.1 35.5L30.8 36.4L30.4 37.3L29.9 38.0L29.3 38.6L28.5 38.9L27.6 39.0L26.7 38.8L25.8 38.5L24.9 38.1L24.2 37.7L23.4 37.4L22.7 37.3L22.0 37.4L21.2 37.7L20.5 38.1L19.6 38.5L18.7 38.8L17.8 39.0L16.9 38.9L16.1 38.6L15.5 38.0L15.0 37.3L14.6 36.4L14.3 35.5L14.0 34.7L13.6 34.0L13.2 33.4L12.6 33.0L11.9 32.6L11.1 32.3L10.2 32.0L9.3 31.6L8.6 31.1L8.0 30.5L7.7 29.7L7.6 28.8L7.8 27.9L8.1 27.0L8.5 26.1L8.9 25.4L9.2 24.6L9.3 23.9L9.2 23.2L8.9 22.4L8.5 21.7L8.1 20.8L7.8 19.9L7.6 19.0L7.7 18.1L8.0 17.3L8.6 16.7L9.3 16.2L10.2 15.8L11.1 15.5L11.9 15.2L12.6 14.8L13.2 14.4L13.6 13.8L14.0 13.1L14.3 12.3L14.6 11.4L15.0 10.5L15.5 9.8L16.1 9.2L16.9 8.9L17.8 8.8L18.7 9.0L19.6 9.3L20.5 9.7L21.2 10.1L22.0 10.4z"/></g><g fill="none" stroke="#F25F22" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><path d="M22.7 9.4L23.5 9.3L24.3 9.1L25.1 8.6L26.0 8.2L27.0 7.8L28.0 7.7L28.9 7.7L29.7 8.1L30.5 8.7L31.0 9.5L31.4 10.4L31.8 11.4L32.1 12.3L32.5 13.1L32.9 13.7L33.5 14.1L34.3 14.5L35.2 14.8L36.2 15.2L37.1 15.6L37.9 16.1L38.5 16.9L38.9 17.7L38.9 18.6L38.8 19.6L38.4 20.6L38.0 21.5L37.5 22.3L37.3 23.1L37.1 23.9L37.3 24.7L37.5 25.5L38.0 26.3L38.4 27.2L38.8 28.2L38.9 29.2L38.9 30.1L38.5 30.9L37.9 31.7L37.1 32.2L36.2 32.6L35.2 33.0L34.3 33.3L33.5 33.7L32.9 34.1L32.5 34.7L32.1 35.5L31.8 36.4L31.4 37.4L31.0 38.3L30.5 39.1L29.7 39.7L28.9 40.1L28.0 40.1L27.0 40.0L26.0 39.6L25.1 39.2L24.3 38.7L23.5 38.5L22.7 38.4L21.9 38.5L21.1 38.7L20.3 39.2L19.4 39.6L18.4 40.0L17.4 40.1L16.5 40.1L15.7 39.7L14.9 39.1L14.4 38.3L14.0 37.4L13.6 36.4L13.3 35.5L12.9 34.7L12.5 34.1L11.9 33.7L11.1 33.3L10.2 33.0L9.2 32.6L8.3 32.2L7.5 31.7L6.9 30.9L6.5 30.1L6.5 29.2L6.6 28.2L7.0 27.2L7.4 26.3L7.9 25.5L8.1 24.7L8.2 23.9L8.1 23.1L7.9 22.3L7.4 21.5L7.0 20.6L6.6 19.6L6.5 18.6L6.5 17.7L6.9 16.9L7.5 16.1L8.3 15.6L9.2 15.2L10.2 14.8L11.1 14.5L11.9 14.1L12.5 13.7L12.9 13.1L13.3 12.3L13.6 11.4L14.0 10.4L14.4 9.5L14.9 8.7L15.7 8.1L16.5 7.7L17.4 7.7L18.4 7.8L19.4 8.2L20.3 8.6L21.1 9.1L21.9 9.3z"/><path d="M26.800 17.200l-8.100 13.400"/><g fill="#fff"><circle cx="19" cy="19.300" r="2.500"/><circle cx="26.200" cy="28.600" r="2.500"/></g></g>',
 '<defs><linearGradient id="icg3" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#FDDCCD"/><stop offset="1" stop-color="#FFF7F0"/></linearGradient></defs><g fill="url(#icg3)"><circle cx="25" cy="24" r="13.300"/></g><g fill="none" stroke="#F25F22" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"><circle cx="25" cy="24" r="15"/><path d="M25 15.500V24l5.500 3.400M5 16.500h6M4.500 24h4M5 31.500h6"/></g>'];
const CARD=['<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.800"><rect x="2" y="3" width="16" height="14" rx="3"/><path d="M2 8h16M5.500 13h3"/></svg>','<svg viewBox="0 0 20 20"><path d="M4 3h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-5l-4 3v-3H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#F7A585"/><circle cx="16" cy="4" r="3.200" fill="#F05A2B"/></svg>'];
const LB=['Hạn mức tối đa','Thời hạn vay','Lãi suất tham khảo'],pane=$('#pane'),tabs=$$('.tabs button');
const html=d=>`<div class="info"><span class="tag">${d.tag}</span><h3>${d.h}</h3><ul class="facts">${d.f.map((x,k)=>`<li><svg viewBox="4 5.5 37 37" aria-hidden="true">${IC[k===2&&d.l?3:k]}</svg><b>${x}</b><span>${k===2&&d.l||LB[k]}</span></li>`).join('')}</ul><p>${d.p}</p><div class="acts"><a class="btn" data-href="#trang-san-pham">Đăng ký vay ngay</a><a class="btn line" href="#cach-hoat-dong">Tìm hiểu thêm</a></div></div><div class="pic">${d.bg}<div class="lim ${d.k||''}" aria-hidden="true"><small>${d.k==='tb'?CARD[1]:CARD[0]}${d.c[0]}</small><b>${d.c[1]}</b>${d.c[2]?`<div><span>${d.c[2]}</span><span>${d.c[3]}</span></div>`:''}${d.c[4]?`<em>${d.c[4]}</em>`:''}</div>${d.fg}</div>`;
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

/* ===== Giải thưởng: bấm năm để đổi chữ trên ảnh cúp, tự chuyển mỗi AWARD giây ===== */
const AWARD=5;
{const bs=$$('.awl button'),fr=$('.fra'),box=$('.awg');let cur=1,see=false,held=false;
 const set=(i,an=true)=>{cur=i;bs.forEach((b,k)=>b.setAttribute('aria-pressed',k===i));const d=bs[i].dataset;fr.children[0].textContent=d.b;fr.children[1].textContent=d.s;fr.children[2].textContent=d.n;fr.classList.toggle('dai',d.b.length>8);fr.classList.remove('go');void fr.offsetWidth;if(an)fr.classList.add('go')};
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
 up:'.mid .eye,.mid h2,.tabs,.info>*:not(.facts),.facts li,.how .eye,.how h2,.how .lead,.num .eye,.num h2,.num li,.net .ey2,.net h2,.hd2>p,.lgs,.h2s,.awl li,.say2 .ey2,.say2 h2,.orb,.app .ey2,.app h2,.app li,.app .get,.chips button,.note,.news h2,.fl button,.gridn a,.cta h2,.cta p,.cta .btn,.fc,.ap2,.fb>div',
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
/* Những con số: đếm tăng dần khi cuộn tới, ô trắng tự chuyển mỗi SO giây, rê chuột để chọn */
{const SO=3,li=$$('.num li'),box=$('.num ul');let i=0,see=false,held=false;
 const on=k=>{i=k;li.forEach((l,j)=>l.classList.toggle('on',j===k))};
 li.forEach((l,k)=>l.addEventListener('pointerenter',()=>{held=true;on(k)}));box.addEventListener('pointerleave',()=>held=false);
 if(!calm){const o=new IntersectionObserver(e=>{see=e[e.length-1].isIntersecting;if(!see||box.dataset.xong)return;box.dataset.xong=1;
   $$('b',box).forEach(b=>{const n=+b.dataset.n,t0=performance.now(),f=t=>{const k=Math.min(1,Math.max(0,(t-t0)/1700));b.textContent=Math.round(n*(1-(1-k)**3)).toLocaleString('en-US')+b.dataset.s;if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)})},{threshold:.3});o.observe(box);
  setInterval(()=>{if(see&&!held&&!document.hidden)on((i+1)%li.length)},SO*1000)}}
/* ===== GÓP Ý: popup khi xem tới cuối trang, form chấm sao, gửi về Google Sheet =====
   NHAN là link nhận dữ liệu của Google Sheet. Để trống thì toàn bộ phần góp ý được ẩn */
{const NHAN='';
 const nut=$('.gynut'),moi=$('.gymoi'),hop=$('.gyform'),f=$('form',hop),ok=$('.gyok',hop),loi=$('.gyl',f),gui=$('[type=submit]',f),KEY='tima-gop-y';
 const thu=/[?&]xemthu=gopy/.test(location.search); // xem thử giao diện khi chưa có link nhận
 if((NHAN||thu)&&hop.showModal&&!/claude/.test(location.hostname)){
  const nho=v=>{try{if(v)sessionStorage.setItem(KEY,v);return sessionStorage.getItem(KEY)}catch{return null}};
  const TEN=['','Chưa ổn','Cần sửa','Tạm được','Tốt','Rất tốt'];
  const mo=()=>{moi.close();f.hidden=false;ok.hidden=true;loi.textContent='';hop.showModal();$('.gycu',f).scrollTop=0};
  nut.hidden=false;nut.onclick=mo;
  $$('[data-gy=mo]').forEach(b=>b.onclick=mo);$('[data-gy=sau]').onclick=()=>moi.close();$('[data-gy=dong]').onclick=()=>hop.close();
  $$('.gyx').forEach(b=>b.onclick=()=>b.closest('dialog').close());
  moi.addEventListener('click',e=>{if(e.target===moi)moi.close()});
  f.addEventListener('change',e=>{const s=e.target.closest('fieldset');if(s){$('output',s).textContent=TEN[e.target.value];dem()}});f.addEventListener('input',()=>loi.textContent='');
  const dem=()=>{const n=$$('fieldset input:checked',f).length;$('.gyd b').textContent=n+'/8';$('.gyd u').style.width=n*12.5+'%'};
  if(!nho()){const o=new IntersectionObserver(e=>{if(!e[0].isIntersecting||$('dialog[open]'))return;o.disconnect();setTimeout(()=>{if(!$('dialog[open]')&&!nho()){nho('da-hien');moi.showModal()}},700)},{threshold:.6});o.observe($('.fb'))}
  f.onsubmit=async e=>{e.preventDefault();if(gui.disabled)return;const d=new FormData(f),diem={};
   $$('fieldset',f).forEach(s=>{const n=$('input',s).name,v=d.get(n);if(v)diem[n]=+v});const note=(d.get('note')||'').trim();
   if(!Object.keys(diem).length&&!note){loi.textContent='Anh/chị chấm ít nhất một mục hoặc viết vài dòng góp ý giúp nhé.';return}
   loi.textContent='';gui.disabled=true;gui.textContent='Đang gửi…';const c=new AbortController(),t=setTimeout(()=>c.abort(),25000);
   try{if(!NHAN)throw 0;
    const r=await fetch(NHAN,{method:'POST',signal:c.signal,body:JSON.stringify({diem,note,ten:d.get('ten'),bophan:d.get('bophan'),web:d.get('web'),thietbi:innerWidth<=700?'Điện thoại':innerWidth<=1100?'Máy tính bảng':'Máy tính',manhinh:innerWidth+' x '+innerHeight})});
    if(!(await r.json()).ok)throw 0;
    nho('da-gui');f.reset();dem();$$('output',f).forEach(x=>x.textContent='');f.hidden=true;ok.hidden=false;ok.focus()}
   catch{loi.textContent=NHAN?'Chưa gửi được. Nội dung vẫn còn đây, anh/chị kiểm tra mạng rồi bấm gửi lại.':'Đây là bản xem thử, chưa nối với Google Sheet nên chưa gửi được.'}
   clearTimeout(t);gui.disabled=false;gui.textContent='Gửi góp ý'}}}
}
