import {W,H,r1,esc} from './khung.js';
import {LINE,BOX,size,holes,UON,VET,isL,isB,NAME,NHOM} from './manh.js';
import {SIZE} from './manh-them.js';
import {lopNen,lopManh,lopChu,tepSvg,thieuBen,choDuyet,CHUADUYET,tenBen,hopLe,rong,cao,coAnh,danhSo,guong,doiBen,XA} from './hinh.js';
import {KHO,timNen,khoCua} from './nen/index.js';
import {tam,cacO,gocCua,tenO,oCua,themO,boO,TOIDA} from './tam.js';
import {taoMau,docMau,tuMau,mauHopLe,doiMaCu} from './mau.js';
import {OM,omTai,omNgon,omThan,mucNgon,cacNgon,coNgon,chonNgon,ngonKe} from './om.js';
import {coTang,cacTang,tangCua,sangTang,choTrong,thanhKe} from './tang.js';
import {LOAITU,KIEURACH} from './manh-cotsong-so.js';
import {CO,khongDau,nut,timManh} from './tim.js';

const $=i=>document.getElementById(i),KEY='kho-hinh-mo-2',KEYCU='kho-hinh-mo-1',KMAU='kho-hinh-mo-mau-1';
const CHUNG=typeof MAU_CHUNG==='undefined'?[]:MAU_CHUNG.filter(mauHopLe);   // các tệp trong thư mục mau/
let S,nen,sel=null,pen=false,past=[],next=[],mode=null,xem=0;   // xem: 0 là cả tấm, 1 trở đi là nhìn gần từng hình

const doc=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
const ghi=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{return false}};
let rieng=(a=>Array.isArray(a)?a.map(doiMaCu).filter(mauHopLe):[])(doc(KMAU));
const mark=()=>{past.push(JSON.stringify(S));if(past.length>80)past.shift();next=[]};
const get=()=>S.items.find(i=>i.id===sel);

/* ---------- Vẽ ---------- */
let daVe='',hen=0;
const veNen=()=>{const k=cacO(S).join('|')+S.side;if(k===daVe)return;daVe=k;$('l1').innerHTML=lopNen(nen,S);$('l3').innerHTML=lopChu(nen,S)};
const veManh=()=>{hen=0;if(!xem)$('cv').setAttribute('viewBox',`0 0 ${rong(nen)} ${cao(nen,S)}`);$('l2').innerHTML=lopManh(nen,S,{sua:true,sel})};
const ve=()=>{if(!hen)hen=requestAnimationFrame(veManh)};          // kéo nhanh vẫn chỉ vẽ một lần mỗi khung hình
const draw=()=>{if(sel&&!get())sel=null;const nhieu=nen.mat.length>1,[x,y,w,h]=nen.phong||[145,200,610,732];
 if(xem)$('cv').setAttribute('viewBox',nhieu?`${(xem-1)*W} 0 ${W} ${H}`:`${S.side==='T'&&nen.ben?W-x-w:x} ${y} ${w} ${h}`);
 $('o-xem').setAttribute('x',(xem-1)*W);for(const l of['l1','l2','l3'])xem&&nhieu?$(l).setAttribute('clip-path','url(#cat-xem)'):$(l).removeAttribute('clip-path');   // nhìn gần thì che hình bên cạnh
 veNen();veManh()};
const veXem=()=>{const n=nen.mat.length;$('xem').className=n===2?'hai':'';
 $('xem').innerHTML=(n>1?[n>2?'Tất cả':'Cả hai',...nen.mat.map(m=>m.them?m.goc.ten:m.ten.replace(/ \(.*/,''))]:['Cả hình','Phóng to']).map((t,i)=>`<button data-v="${i}" aria-pressed="${i===xem}">${esc(t)}</button>`).join('')};
$('xem').onclick=e=>{const v=e.target.closest('[data-v]')?.dataset.v;if(v==null)return;xem=+v;veXem();veRail();draw()};

const nutXoaHet=b=>{const e=document.createElement('button');e.textContent='Xóa hết';e.onclick=()=>{mark();S.items=[];all()};b.append(e)};
// Tấm hai mặt: giữ một mặt, hoặc gọi lại mặt đã bỏ.
const nutMat=b=>{const g=timNen(S.nen),o=cacO(S),co=i=>o.findIndex(q=>q[0]===g.id&&q[1]===i),ten=i=>g.mat[i].ten.replace(/ \(.*/,'').toLowerCase().replace(/^nhìn/,'góc nhìn');if(g.mat.length!==2)return;
 const them=(t,f)=>{const e=document.createElement('button');e.textContent=t;e.onclick=f;b.append(e)},du=co(0)>=0&&co(1)>=0;
 for(const i of[0,1])if(du)them('Chỉ '+ten(i),()=>{const n=S.items.length;mark();S=boO(S,co(1-i));all();const mat=n-S.items.length;$('bar').querySelector('p').textContent=`Đã bỏ ${ten(1-i)}${mat?` và ${mat} mảnh trên đó. Bấm ↶ để lấy lại`:''}.`});
  else if(co(i)<0&&o.length<TOIDA)them('Thêm '+ten(i),()=>{mark();S=themO(S,[g.id,i]);all()})};
const nutGhep=b=>{const e=document.createElement('button');e.textContent='Ghép hình';e.className='nho';e.onclick=moGhep;b.append(e)};
// Chọn ngón: 1 đến 5 hoặc cả bàn.
const TENNG={'ban-tay':['Cả bàn tay','cái','trỏ','giữa','áp út','út'],'ban-chan':['Cả bàn chân','cái','hai','ba','tư','út']};
const nutNgon=(it,b)=>{const t=TENNG[gocCua(nen,oCua(it,nen.mat.length)).id],g=document.createElement('div');g.className='ngon';g.setAttribute('role','group');g.setAttribute('aria-label','Vị trí');g.innerHTML='<span>Ngón</span>';
 for(const i of[1,2,3,4,5,0]){const e=document.createElement('button');e.textContent=i||t[0];if(i)e.title='Ngón '+t[i],e.setAttribute('aria-label','Ngón '+t[i]);e.setAttribute('aria-pressed',it.ng===i);e.onclick=()=>{mark();chonNgon(it,nen,S,i);all()};g.append(e)}b.append(g)};
// Chọn đốt sống: mảnh nhảy tới đúng đốt (hoặc đĩa đệm) đó.
const nutTang=(it,b)=>{const g=document.createElement('label');g.className='tang';g.textContent='Tầng';const s=document.createElement('select'),dang=tangCua(it,nen,S);if(!dang)s.add(new Option('Tự đặt',''));for(const t of cacTang(it,nen,S))s.add(new Option(t,t));s.value=dang;s.onchange=()=>{if(!s.value)return;mark();sangTang(it,nen,S,s.value);all();$('bar').querySelector('.tang select')?.focus()};g.append(s);b.append(g)};
const bar=canhBao=>{const it=get(),B=$('bar'),b=document.createElement('div'),p=document.createElement('p');B.textContent='';B.append(p,b);
 const add=(t,f,c)=>{const e=document.createElement('button');e.textContent=t;e.onclick=()=>{mark();f();all()};e.disabled=!!c;b.append(e)};
 if(canhBao){p.textContent=canhBao;p.style.cssText='color:var(--red);font-weight:600';return}
 if(!it){p.textContent=pen?'Vẽ thẳng lên hình. Chạm lại Vẽ tay để dừng.':S.items.length?'Chạm một mảnh trên hình để sửa.':'Kéo vết thương, đường mổ, dẫn lưu từ cột công cụ vào hình.';nutGhep(b);if(!pen)nutMat(b);if(S.items.length&&!pen)nutXoaHet(b);return}
 if(['text','so','do'].includes(it.t)){const i=document.createElement('input');i.value=it.w;i.maxLength=it.t==='so'?56:40;i.setAttribute('aria-label',it.t==='so'?'Lời chú thích':'Nội dung chữ');if(it.t==='so')i.placeholder='Lời chú thích số '+it.stt;i.onfocus=()=>{mark();i.select()};i.oninput=()=>{it.w=i.value;ve();ghi(KEY,S)};b.append(i)}
 if('n'in it){const vl=it.t.startsWith('volar'),lo=vl?2:3,hi=vl?5:9;
  add('Bớt lỗ',()=>{it.n--;const q=holes(it).length;it.f=it.f.filter(x=>x<q)},it.n<=lo);add('Thêm lỗ',()=>{it.n++},it.n>=hi)}
 if('vd'in it){add('Vít ngắn hơn',()=>{it.vd=Math.max(30,it.vd-15)},it.vd<=30);add('Vít dài hơn',()=>{it.vd=Math.min(300,it.vd+15)},it.vd>=300)}
 if(it.t==='wireng')add('Bẻ phía kia',()=>{it.d=-it.d});
 if(it.t==='trocar'){add('Đổi cỡ',()=>{it.mm=CO[(CO.indexOf(it.mm)+1)%3]})}
 if(['dinh','dinhng'].includes(it.t))add('Đổi chốt',()=>{it.ct=(it.ct+3)%4});
 if(it.t==='khung'){add('Bớt đinh',()=>{it.ch--},it.ch<=2);add('Thêm đinh',()=>{it.ch++},it.ch>=8);add('Đổi phía',()=>{it.d=-it.d})}
 if(it.t==='nepco'){add('Bớt vít',()=>{it.ch--},it.ch<=2);add('Thêm vít',()=>{it.ch++},it.ch>=8);add('Đổi phía',()=>{it.d=-it.d})}
 if(it.t==='bansong')add(it.kg?'Cắt cả hai bên':'Cắt một bên',()=>{it.kg=it.kg?0:1});
 if(it.t==='napso')add(it.kg?'Đặt lại nắp sọ':'Bỏ nắp sọ',()=>{it.kg=it.kg?0:1});
 if(it.t==='rachso')add('Kiểu '+KIEURACH[((it.kg||0)+1)%3],()=>{it.kg=((it.kg||0)+1)%3});
 if(it.t==='mautu')add(LOAITU[((it.kg||0)+1)%3],()=>{it.kg=((it.kg||0)+1)%3});
 if(coTang(it,nen,S))nutTang(it,b);
 if(coNgon(it,nen))nutNgon(it,b);
 if(it.t==='dutlia'&&!(it.ng>0))add(it.sx===2?'Một xương':'Hai xương',()=>{it.sx=it.sx===2?1:2});
 if(it.t==='logan')add(['Chỉ gân','Chỉ mạch','Chỉ thần kinh','Cả ba'][it.kg||0],()=>{it.kg=((it.kg||0)+1)%4});
 if(it.t==='khop')add(it.tp?'Sang bán phần':'Sang toàn phần',()=>{it.tp=it.tp?0:1});
 if(it.t==='text'){const C=[24,34,48];add('Cỡ chữ',()=>{it.co=C[(C.indexOf(it.co||34)+1)%3]})}
 if(isB(it)&&!['so','head','trocar','trocarkhau','straight','luoi','clip','gac'].includes(it.t))add('Lật',()=>{it.lat=!it.lat});
 add('Nhân đôi',()=>{const o=structuredClone(it);o.id=S.id++;if(it.ng>0)chonNgon(o,nen,S,ngonKe(it,nen,S));else if(tangCua(it,nen,S))choTrong(o,nen,S);else if(thanhKe(o,nen,S));else if(o.p)o.p=o.p.map(q=>[q[0]+30,q[1]+30]);else{o.x+=30;o.y+=30;if('x2'in o){o.x2+=30;o.y2+=30}}if(o.s)o.s=o.id;S.items.push(o);sel=o.id});
 add('Ra sau',()=>{S.items=[it,...S.items.filter(x=>x!==it)]});
 add('Xóa',()=>{S.items=S.items.filter(x=>x!==it);sel=null});
 p.textContent=it.t==='so'?'Gõ lời chú thích, lời sẽ in dưới ảnh.':it.t==='do'?'Gõ số đo, kéo hai nút vàng để đổi chiều dài.':'n'in it?'Chạm lỗ nẹp để đặt hoặc bỏ vít.':it.ng>0?(it.t==='nepbot'?'Kéo sang ngón khác để đổi ngón.':'Kéo dọc ngón để đổi mức, kéo sang ngón khác để đổi ngón.'):it.ng===0?'Kéo lên xuống để đổi mức, bề ngang tự vừa.':coTang(it,nen,S)?'Chọn tầng để nhảy tới đúng đốt, hoặc kéo tự do.':it.rg?'Nút bên cạnh chỉnh bề rộng, hai đầu chỉnh hướng.':UON.includes(it.t)?'Kéo nút ở giữa để uốn cong, hai nút đầu để đổi hướng.':isL(it)?'Kéo hai nút vàng để đổi hướng và độ dài.':isB(it)&&it.t!=='head'?'Nút trên để xoay, nút dưới để đổi cỡ.':'Kéo để dời chỗ.'};

const DOC={x:80,y:25,x2:80,y2:135},NGANG={x:20,y:95,x2:140,y2:65};
const ICON={so:['-34 -34 68 68',{stt:1}],do:['0 0 160 160',{x:20,y:95,x2:140,y2:95,w:'cm'}],...Object.fromEntries(Object.entries(SIZE).map(([k,b])=>{const c=Math.max(b[2]-b[0],b[3]-b[1])+26;return[k,[`${(b[0]+b[2]-c)/2} ${(b[1]+b[3]-c)/2} ${c} ${c}`]]})),cua:['0 0 160 160',{...NGANG,c:6}],dutlia:['0 0 200 200',{x:110,y:100,x2:190,y2:100,rg:150}],momcut:['0 0 200 200',{x:70,y:100,x2:190,y2:100,rg:140}],danbinh:['0 0 220 220',{x:25,y:50,x2:100,y2:110,c:-20}],penrose:['0 0 160 160',{...NGANG,c:-16}],muiroi:['0 0 160 160',DOC],ghim:['0 0 160 160',DOC],bang:['0 0 200 200',{x:45,y:100,x2:155,y2:100,rg:84}],nepbot:['0 0 300 300',{x:40,y:150,x2:260,y2:150,rg:90}],dinh:['-10 -60 220 220',{x:20,y:20,x2:180,y2:80,ct:3}],nepng:['-110 -130 260 260',{n:4,f:[0,1,2,3],vd:100}],volarng:['-120 -190 320 320',{n:3,f:[0,1,2,3,4],vd:110}],vitng:['-26 -80 190 190',{x:10,y:-40,x2:134,y2:70}],wireng:['0 0 200 200',{x:40,y:46,x2:175,y2:175,d:1}],dinhng:['-10 -60 220 220',{x:30,y:-30,x2:120,y2:140,c:-22,ct:3}],vitcungng:['-56 -96 190 190',{vd:120}],thanh:['0 0 160 160',{x:60,y:20,x2:90,y2:140,c:-10}],nepco:['-10 -10 180 180',{x:50,y:14,x2:50,y2:146,c:0,d:-1,ch:3,vd:80}],...Object.fromEntries([['vitcung',60],['long',104],['bansong',130],['tang',212],['rachso',330],['khoan',66],['napso',230],['mautu',240]].map(([k,c])=>[k,[`${-c/2} ${-c/2} ${c} ${c}`,{kg:0}]])),khung:['-20 -30 260 260',{x:20,y:20,x2:220,y2:20,d:140,ch:4}],thep:['-76 -56 152 152'],khop:['-290 -110 530 530',{tp:1}],luoi:['-106 -106 212 212'],noi:['0 0 120 120',{x:14,y:60,x2:106,y2:60}],volar:['-120 -210 240 440',{n:3,f:[0,1,2,3,7,8,9]}],straight:['-130 -190 260 380',{n:5,f:[0,1,3,4]}],head:['-34 -34 68 68'],frag:['-70 -60 140 130'],trocar:['-44 -44 88 88',{mm:10}],trocarcam:['-84 -146 168 168'],trocarkhau:['-44 -44 88 88'],thung:['-46 -44 92 92'],clip:['-60 -56 120 120'],roeder:['-72 -98 144 144'],hmnt:['-60 -60 120 120'],
 screw:['-20 -80 190 190',{x:16,y:-40,x2:140,y2:70}],wire:['0 0 200 200',{x:30,y:30,x2:175,y2:175}],fx:['0 0 160 160',{x:15,y:95,x2:145,y2:65,s:3}],cut:['0 0 160 160',{x:40,y:25,x2:120,y2:140}],matda:['-96 -96 192 192'],loxuong:['-96 -96 192 192'],xat:['-96 -96 192 192'],bam:['-96 -96 192 192'],rach:['0 0 160 160',{x:20,y:110,x2:140,y2:50,c:12}],khau:['0 0 160 160',{x:25,y:120,x2:135,y2:40}],drain:['0 0 200 200',{x:35,y:60,x2:165,y2:140}],arrow:['0 0 160 160',{x:25,y:125,x2:135,y2:35}],
 text:['0 0 100 100','<text x="50" y="70" font-size="56" font-weight="700" text-anchor="middle" fill="#16191a">A</text>'],pen:['0 0 100 100','<path d="M18,66C34,20 46,84 58,48S78,34 84,54" fill="none" stroke="#16191a" stroke-width="7" stroke-linecap="round"/>']};
const icon=(k,mm)=>{let[v,o]=ICON[k];if(mm)o={...o,mm};return `<svg viewBox="${v}" aria-hidden="true">${typeof o==='string'?o:(LINE[k]||BOX[k])({t:k,...o})}</svg>`};
let nhomCC=null;
const veRail=()=>{const n=xem&&nen.mat.length>1?gocCua(nen,xem-1):nen,ds=NHOM.map(([t,m])=>[t,m.filter(k=>n.manh.includes(k))]).filter(g=>g[1].length);   // nhìn gần hình nào thì chỉ hiện dụng cụ của hình đó
 const g=ds.find(g=>g[0]===nhomCC)||ds.find(g=>g[0]===n.dau)||ds[0];nhomCC=g[0];
 const nutCC=v=>v.map(({k,mm,ten})=>`<button data-k="${k}"${mm?` data-mm="${mm}"`:''}>${icon(k,mm)}${ten}</button>`).join(''),chu=$('timcc').value.trim();
 if(chu){const v=timManh(chu,ds.flatMap(g=>g[1])),la=v.length?[]:timManh(chu,Object.keys(NAME));
  $('ccnd').innerHTML=v.length?`<div class="dd">${nutCC(v)}</div>`:`<p class="khong" role="status">${la.length?`${la[0].ten} không dùng cho hình này.`:'Không thấy dụng cụ nào tên như vậy.'}</p>`}
 else $('ccnd').innerHTML='<div class="cc" role="group" aria-label="Nhóm công cụ">'+ds.map(([t])=>`<button data-g="${t}" aria-pressed="${t===nhomCC}">${t}</button>`).join('')+`</div><div class="dd">${nutCC(g[1].flatMap(nut))}</div>`;
 $('rail').querySelector('[data-k=pen]')?.setAttribute('aria-pressed',pen)};
const doi=(o,dx,dy)=>{o.x+=dx;o.y+=dy;if('x2'in o){o.x2+=dx;o.y2+=dy}};
// Mảnh mới rơi vào hình đang nhìn gần; không thì vào hình đầu tiên có dùng loại mảnh đó. Hướng theo bên đang chọn.
const manhMoi=(k,mm)=>{const co=nen.mat.map((_,i)=>gocCua(nen,i)),j=xem&&co.length>1?xem-1:Math.max(0,co.findIndex(n=>n.manh.includes(k))),n=co[j].moi[k]?co[j]:co.find(n=>n.moi[k]);
 const o={t:k,id:S.id++,...structuredClone(n.moi[k])};if(mm)o.mm=+mm;if(k==='fx')o.s=o.id;doi(o,j*W,0);const m=S.side==='T'?guong(o,nen):o;if(!coNgon(m,nen))return m;m.ng=co[j].id==='ban-tay'?2:1;const s=S.items.some(x=>x.t===k&&x.ng===m.ng)?ngonKe(m,nen,S):m.ng;delete m.ng;return chonNgon(m,nen,S,s)};
// Gõ là lọc ngay; Enter lấy dụng cụ đầu tiên, Esc xóa chữ đang tìm.
$('timcc').oninput=()=>{veRail();$('rail').scrollTop=0};
$('timcc').onkeydown=e=>{if(e.isComposing)return;if(e.key==='Enter'){e.preventDefault();const d=e.target.value.trim()&&$('ccnd').querySelector('[data-k]');if(d){d.click();e.target.blur()}}else if(e.key==='Escape'&&e.target.value){e.preventDefault();e.target.value='';veRail()}};
$('stage').addEventListener('pointerdown',()=>$('timcc').blur());   // để phím Delete, hoàn tác tác động lên mảnh
$('rail').onclick=e=>{const nh=e.target.closest('[data-g]')?.dataset.g;if(nh){nhomCC=nh;const x=$('rail').querySelector('.cc').scrollLeft;veRail();$('rail').querySelector('.cc').scrollLeft=x;$('rail').querySelector('.cc [aria-pressed=true]').focus({preventScroll:true});return}
 const{k,mm}=e.target.closest('[data-k]')?.dataset||{};if(!k)return;
 if(k==='pen'){pen=!pen;sel=null;all();return}
 pen=false;mark();const o=manhMoi(k,mm),n=S.items.filter(i=>i.t===k).length%6,g=(o.a||0)*Math.PI/180,d=n*26,[dx,dy]=k.startsWith('trocar')?[n*78,0]:k==='roeder'?[n*44*o.k*Math.cos(g),n*44*o.k*Math.sin(g)]:o.ng>0||coTang(o,nen,S)||thanhKe(o,nen,S)?[0,0]:[d,d];if(coTang(o,nen,S))choTrong(o,nen,S);doi(o,dx,dy)   /* nơ thêm sau nằm kế nơ trước, dọc theo tạng */;S.items.push(o);sel=o.id;all()};
// Kéo thẳng từ cột công cụ: bóng biểu tượng theo ngón tay, vào tới hình thì thành mảnh thật.
let keo=null;
const thaKeo=()=>{keo=null;$('bong').hidden=true};
$('rail').onpointerdown=e=>{const{k,mm}=e.target.closest('[data-k]')?.dataset||{};if(k&&k!=='pen'&&e.isPrimary&&!e.button)keo={k,mm,x:e.clientX,y:e.clientY}};
addEventListener('pointermove',e=>{if(!keo||!e.isPrimary)return;
 if(!keo.on){if(Math.hypot(e.clientX-keo.x,e.clientY-keo.y)<8)return;keo.on=true;$('bong').innerHTML=icon(keo.k,keo.mm);$('bong').hidden=false}
 $('bong').style.transform=`translate(${e.clientX-28}px,${e.clientY-28}px)`;
 if(!trongKhung(e))return;
 const[x,y]=pt(e),truoc=JSON.stringify(S),o=manhMoi(keo.k,keo.mm);if(!(OM.includes(o.t)&&omTai(o,nen,S,x,y)))doi(o,x-(isL(o)?(o.x+o.x2)/2:o.x),y-(isL(o)?(o.y+o.y2)/2:o.y));
 past.push(truoc);next=[];pen=false;S.items.push(o);sel=o.id;mode={k:'m',o,x,y,ox:structuredClone(o),on:true,moi:true};
 thaKeo();try{$('cv').setPointerCapture(e.pointerId)}catch{}draw();bar()});
for(const t of['pointerup','pointercancel'])addEventListener(t,thaKeo);
const trongKhung=e=>{const r=$('stage').getBoundingClientRect();return e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom};

let nenCu='';
const all=()=>{danhSo(S);nen=tam(S);if(!nen.ben)S.side=null;const khoa=cacO(S).join('|');if(nenCu!==khoa){nenCu=khoa;xem=0;nhomCC=null;$('timcc').value='';veXem();veRail();$('ten').textContent=nen.ten;{const c=choDuyet(nen).length;$('phu').textContent=!c?'':c<nen.mat.length?'Có hình chưa được duyệt':CHUADUYET};$('side').hidden=!nen.ben;$('cv').setAttribute('aria-label','Hình đang chỉnh: '+nen.ten)}
 draw();bar();ghi(KEY,S);$('undo').disabled=!past.length;$('redo').disabled=!next.length;
 for(const k of['P','T'])$('s'+k).setAttribute('aria-pressed',S.side===k);if(S.side)$('side').classList.remove('need');
 $('rail').querySelector('[data-k=pen]')?.setAttribute('aria-pressed',pen)};

/* ---------- Kéo thả ---------- */
const pt=e=>{const q=new DOMPoint(e.clientX,e.clientY).matrixTransform($('cv').getScreenCTM().inverse());return[q.x,q.y]};
$('cv').onpointerdown=e=>{if(mode||!e.isPrimary)return;const[x,y]=pt(e);try{$('cv').setPointerCapture(e.pointerId)}catch{}
 if(pen){mark();const o={t:'pen',id:S.id++,p:[[x,y]]};S.items.push(o);mode={k:'pen',o};return}
 const h=e.target.closest('[data-h]'),g=e.target.closest('[data-id]');
 if(h){mode={k:h.dataset.h,o:get(),x,y,ox:structuredClone(get()),snap:JSON.stringify(S)};return}
 if(!g){if(sel){sel=null;draw();bar()}return}
 const id=+g.dataset.id,was=sel===id,o=S.items.find(i=>i.id===id),ho=e.target.closest('[data-hole]');
 if(!was){sel=id;draw();bar()}
 mode={k:'m',o,x,y,ox:structuredClone(o),snap:JSON.stringify(S),hole:was&&ho?+ho.dataset.hole:null}};
$('cv').onpointermove=e=>{if(!mode||!e.isPrimary)return;const[x,y]=pt(e),{o,k}=mode;
 if(k==='pen'){const l=o.p[o.p.length-1];if(Math.hypot(l[0]-x,l[1]-y)>5){o.p.push([x,y]);ve()}return}
 if(!mode.on){if(Math.hypot(x-mode.x,y-mode.y)<8)return;mode.on=true;past.push(mode.snap);next=[]}
 const dx=x-mode.x,dy=y-mode.y;
 if(k==='m'){const q=mode.ox,[gx,gy]=OM.includes(o.t)&&!mode.moi?mode.goc??=goc(q):[0,0];if(OM.includes(o.t)&&(mode.moi||q.ng>0)&&omTai(o,nen,S,mode.moi?x:gx+dx,mode.moi?y:gy+dy));
  else if(q.ng===0&&coNgon(q,nen)&&!mode.moi)omThan(o,nen,S,oCua(q,nen.mat.length),gy+dy);
  else if(o.p)o.p=q.p.map(z=>[z[0]+dx,z[1]+dy]);else{o.x=Math.min(rong(nen)-10,Math.max(10,q.x+dx));o.y=Math.min(H-10,Math.max(10,q.y+dy));if('x2'in o){o.x2=q.x2+(o.x-q.x);o.y2=q.y2+(o.y-q.y)}}}
 else if('12g'.includes(k)&&o.ng===0&&(delete o.ng,0));
 else if(k==='1'){o.x=mode.ox.x+dx;o.y=mode.ox.y+dy}else if(k==='2'){o.x2=mode.ox.x2+dx;o.y2=mode.ox.y2+dy}   // tính theo quãng kéo, vì nút có thể đứng cách đầu đường
 else if(k==='c'){const L=Math.hypot(o.x2-o.x,o.y2-o.y)||1,c=(mode.ox.c??(o.t==='drain'?-.09*L:0))+(dx*-(o.y2-o.y)+dy*(o.x2-o.x))/L;o.c=Math.abs(c)<6?0:Math.max(-300,Math.min(300,r1(c)))}
 else if(k==='g'){const L=Math.hypot(o.x2-o.x,o.y2-o.y)||1;o.rg=Math.max(24,Math.min(760,Math.round(2*(Math.abs((x-o.x)*-(o.y2-o.y)+(y-o.y)*(o.x2-o.x))/L-XA))))}
 else if(k==='r'){let a=Math.atan2(y-o.y,x-o.x)*180/Math.PI+90;if(Math.abs(a-Math.round(a/90)*90)<3)a=Math.round(a/90)*90;o.a=a}
 else if(k==='s'){const v=VET.includes(o.t),k=mode.ox.k*Math.hypot(x-o.x,y-o.y)/(Math.hypot(mode.x-o.x,mode.y-o.y)||1);o.k=Math.round(Math.min(v?3.5:2,Math.max(.25,k))*100)/100}
 ve()};
$('cv').onpointerup=$('cv').onpointercancel=e=>{if(!mode||!e.isPrimary)return;const m=mode;mode=null;
 if(m.moi&&(e.type==='pointercancel'||!trongKhung(e))){S=JSON.parse(past.pop());sel=null;all();return}   // kéo ra ngoài thì bỏ
 if(m.k==='pen'&&m.o.p.length<2){S.items.pop();past.pop()}
 if(m.k==='m'&&!m.on&&m.hole!=null){mark();const f=m.o.f;m.o.f=f.includes(m.hole)?f.filter(i=>i!==m.hole):[...f,m.hole].sort((a,b)=>a-b)}
 all()};
const goc=q=>['dutlia','momcut'].includes(q.t)?[q.x,q.y]:[(q.x+q.x2)/2,(q.y+q.y2)/2];
const step=(a,b)=>{if(!a.length)return;b.push(JSON.stringify(S));S=JSON.parse(a.pop());sel=null;all()};
$('undo').onclick=()=>step(past,next);$('redo').onclick=()=>step(next,past);
for(const k of['P','T'])$('s'+k).onclick=()=>{if(S.side===k)return;mark();S=doiBen(nen,S,k);all()};
addEventListener('keydown',e=>{if(/INPUT|SELECT/.test(e.target.tagName)||document.querySelector('dialog[open]'))return;const c=e.ctrlKey||e.metaKey;
 if(c&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?step(next,past):step(past,next)}
 else if(sel&&(e.key==='Delete'||e.key==='Backspace')){e.preventDefault();mark();S.items=S.items.filter(i=>i.id!==sel);sel=null;all()}
 else if(e.key==='Escape'){sel=null;pen=false;all()}
 else if(sel&&e.key.startsWith('Arrow')){e.preventDefault();mark();const o=get(),d=e.shiftKey?20:4,x=(e.key==='ArrowRight'?d:e.key==='ArrowLeft'?-d:0),y=e.key==='ArrowDown'?d:e.key==='ArrowUp'?-d:0;const[gx,gy]='x2'in o?goc(o):[0,0],ng=o.ng>0&&cacNgon(nen,S).find(d=>d.so===o.ng&&d.o===oCua(o,nen.mat.length));if(o.p)o.p=o.p.map(q=>[q[0]+x,q[1]+y]);else if(o.ng===0&&coNgon(o,nen))omThan(o,nen,S,oCua(o,nen.mat.length),gy+y);else{o.x+=x;o.y+=y;if('x2'in o){o.x2+=x;o.y2+=y}if(ng)omNgon(o,ng,mucNgon(o,ng))}all()}});

/* ---------- Kho hình ---------- */
for(const b of document.querySelectorAll('[data-dong]'))b.onclick=()=>b.closest('dialog').close();
const anh=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
let chon=[],nhomMo=null,khoMo=KHO[1];   // mở lần đầu ở kho CTCH
const theMau=(n,ten,items,xoa,o)=>{const i=chon.push([n.id,items,o])-1,t=tam({nen:n.id,o});
 return `<div class="the${t.mat.length>1?' rong':''}"><button data-i="${i}"><svg viewBox="0 0 ${rong(t)} ${H}" aria-hidden="true">${nho(t,items)}</svg>${esc(ten)}</button>${xoa==null?'':`<button class="bo" data-x="${xoa}" aria-label="Xóa mẫu ${esc(ten)}">Xóa</button>`}</div>`};
const nho=(n,items)=>{const T={nen:n.id,side:null,items};return `<image width="${rong(n)}" height="${H}" href="${esc(anh(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${rong(n)} ${H}" width="${rong(n)/3}" height="360">${lopNen(n,T)}${lopManh(n,T)}</svg>`))}"/>`};
const luoiNen=ds=>'<div class="luoi">'+ds.map(n=>theMau(n,n.ten,[])+CHUNG.filter(m=>m.nen===n.id).map(m=>theMau(n,m.ten,m.items,null,m.o)).join('')).join('')+'</div>';
const CUATOI='Mẫu của tôi',nutNhom=(k,ds,dang)=>ds.map(t=>`<button data-${k}="${esc(t)}" aria-pressed="${t===dang}">${esc(t)}</button>`).join('');
const luoiRieng=ds=>'<div class="luoi">'+ds.map(([m,i])=>theMau(timNen(m.nen),m.ten,m.items,i,m.o)).join('')+'</div>';
const veKho=()=>{chon=[];const tu=khongDau($('tim').value).split(/\s+/).filter(Boolean),co=t=>{const k=khongDau(t);return tu.every(x=>k.includes(x))},toi=rieng.map((m,i)=>[m,i]);let h='';
 if(tu.length){const r=toi.filter(([m])=>co(m.ten+' '+timNen(m.nen).ten));if(r.length)h+=`<h3>${CUATOI}</h3>`+luoiRieng(r);
  for(const k of KHO){const ds=k.nen.filter(n=>co(`${k.ten} ${n.nhom} ${n.loai} ${n.ten}`));if(ds.length)h+=`<p class="tenkho">Kho ${esc(k.ten)}</p>`+luoiNen(ds)}
  $('khoND').innerHTML=h||'<p class="nhat">Không có hình nào khớp. Thử tên vùng, ví dụ “đùi” hoặc “ruột thừa”.</p>';return}
 const cuaKho=toi.filter(([m])=>khoCua(m.nen)===khoMo),nhom=[...new Set(khoMo.nen.map(n=>n.nhom)),...(cuaKho.length?[CUATOI]:[])];if(!nhom.includes(nhomMo))nhomMo=nhom[0];
 h='<div class="chonkho" role="group" aria-label="Chọn kho">'+nutNhom('kho',KHO.map(k=>k.ten),khoMo.ten)+'</div>'+(nhom.length>1?'<div class="nhom" role="group" aria-label="Nhóm hình">'+nutNhom('n',nhom,nhomMo)+'</div>':'');
 if(nhomMo===CUATOI)h+=luoiRieng(cuaKho);
 else{const ds=khoMo.nen.filter(n=>n.nhom===nhomMo);for(const l of new Set(ds.map(n=>n.loai)))h+=`<h3>${esc(l)}</h3>`+luoiNen(ds.filter(n=>n.loai===l))}
 $('khoND').innerHTML=h};
$('tim').oninput=veKho;
$('mo').onclick=()=>{$('tim').value='';khoMo=khoCua(S.nen);nhomMo=timNen(S.nen).nhom;veKho();$('kho').showModal()};
$('khoND').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.kho){khoMo=KHO.find(k=>k.ten===b.dataset.kho);nhomMo=null;veKho();$('khoND').querySelector('.chonkho [aria-pressed=true]').focus();return}
 if(b.dataset.n){nhomMo=b.dataset.n;veKho();$('khoND').querySelector('.nhom [aria-pressed=true]').focus();return}
 if(b.dataset.x!=null){if(b.dataset.chac){rieng.splice(+b.dataset.x,1);ghi(KMAU,rieng);veKho()}else{b.dataset.chac=1;b.textContent='Xóa hẳn?'}return}
 mark();const[id,items,o]=chon[+b.dataset.i];S=tuMau(id,items,o);sel=null;pen=false;all();$('kho').close()};

/* ---------- Ghép hình ---------- */
const theO=(n,i,nut)=>`<div class="the"><button ${nut}><svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${nho(tam({nen:n.id,o:[[n.id,i]]}),[])}</svg>${esc(tenO(n,i))}</button></div>`;
const veGhep=()=>{const o=cacO(S),co=new Set(o.map(String)),day=o.length>=TOIDA,vung=timNen(S.nen).nhom,ks=[khoCua(S.nen),...KHO.filter(k=>k!==khoCua(S.nen))];
 $('ghepND').innerHTML='<h3>Đang có trong ảnh</h3><ul>'+o.map(([id,i],j)=>`<li>${esc(tenO(timNen(id),i))}<button data-bo="${j}"${o.length<2?' disabled':''}>Bỏ</button></li>`).join('')+'</ul>'
  +(day?`<p class="nhat">Mỗi ảnh ghép tối đa ${TOIDA} hình. Bỏ bớt một hình để thêm hình khác.</p>`:ks.map(k=>`<h3>Thêm từ kho ${esc(k.ten)}</h3><div class="luoi">`+[...k.nen].sort((a,b)=>(b.nhom===vung)-(a.nhom===vung)).flatMap(n=>n.mat.map((_,i)=>co.has([n.id,i]+'')?'':theO(n,i,`data-them="${n.id}" data-mat="${i}"`))).join('')+'</div>').join(''))};
const moGhep=()=>{veGhep();$('ghep').showModal()};
$('moghep').onclick=moGhep;
$('ghepND').onclick=e=>{const b=e.target.closest('button');if(!b)return;mark();sel=null;pen=false;
 if(b.dataset.bo!=null){S=boO(S,+b.dataset.bo);all();veGhep();return}
 S=themO(S,[b.dataset.them,+b.dataset.mat]);all();$('ghep').close()};

/* ---------- Mẫu riêng ---------- */
const saym=t=>{$('saym').textContent=t};
$('them').onclick=()=>{saym('');$('tenmau').value='';$('luumau').showModal()};
$('luumau').querySelector('form').onsubmit=e=>{e.preventDefault();const t=$('tenmau').value.trim();if(!t)return;rieng.unshift(taoMau(S,t));
 if(ghi(KMAU,rieng)){$('tenmau').value='';saym(`Đã lưu “${t}” vào Kho hình.`)}else{rieng.shift();saym('Trình duyệt không cho lưu. Hãy dùng Tải tệp mẫu.')}};
const taive=(blob,ten)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=ten;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000)};
const maTep=s=>khongDau(s).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
$('tepra').onclick=()=>{const t=$('tenmau').value.trim()||nen.ten;taive(new Blob([JSON.stringify(taoMau(S,t),null,1)],{type:'application/json'}),`mau-${maTep(t)||'hinh'}.json`);saym('Đã tải tệp mẫu.')};
$('tepvao').onclick=()=>$('tep').click();
$('tep').onchange=async()=>{const f=$('tep').files[0];$('tep').value='';if(!f)return;const m=f.size<2e6?docMau(await f.text()):null;
 if(!m){saym('Tệp này không phải mẫu của Kho hình.');return}mark();S=tuMau(m.nen,m.items,m.o);sel=null;pen=false;all();$('luumau').close()};

/* ---------- Tải ảnh ---------- */
let blob=null;const say=t=>{$('say').textContent=t};
const tenTep=()=>maTep(nen.ten)+(nen.mat.some(m=>m.them)?'-ghep':'')+(nen.ben?(S.side==='T'?'-trai':'-phai'):'');
$('exp').onclick=()=>{if(thieuBen(nen,S)){$('side').classList.add('need');bar(`Chọn ${nen.ben.toLowerCase()} Phải hoặc Trái trước khi tải ảnh.`);$('sP').focus();return}
 const im=new Image();im.onload=()=>{anhGoc=im;xuatAnh()};im.onerror=loiAnh;im.src=anh(tepSvg(nen,S))};
let anhGoc=null,den=false;
const loiAnh=()=>bar('Chưa tạo được ảnh. Thử lại giúp mình.');
const xuatAnh=()=>{const c=document.createElement('canvas'),g=c.getContext('2d');[c.width,c.height]=coAnh(nen,S);g.drawImage(anhGoc,0,0,c.width,c.height);
 if(den){const d=g.getImageData(0,0,c.width,c.height),q=d.data;for(let i=0;i<q.length;i+=4)q[i]=q[i+1]=q[i+2]=q[i]*.299+q[i+1]*.587+q[i+2]*.114;g.putImageData(d,0,0)}
 c.toBlob(b=>{if(!b)return loiAnh();blob=b;if($('png').src.startsWith('blob:'))URL.revokeObjectURL($('png').src);$('png').src=URL.createObjectURL(b);$('den').setAttribute('aria-pressed',den);$('svgtai').hidden=den;
  $('kiem').textContent=(nen.ben?`Hình này là ${tenBen(nen,S.side).toLowerCase()}. `:'')+'Xem lại bên và dụng cụ trước khi dùng.';say('');if(!$('dlg').open)$('dlg').showModal()},'image/png')};
$('den').onclick=()=>{den=!den;xuatAnh()};
$('save').onclick=()=>{taive(blob,tenTep()+(den?'-den-trang':'')+'.png');say('Đã tải ảnh PNG.')};
$('jpg').onclick=async()=>{try{await $('png').decode();const c=document.createElement('canvas'),g=c.getContext('2d');c.width=$('png').naturalWidth;c.height=$('png').naturalHeight;g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage($('png'),0,0);   // JPEG không có nền trong suốt nên lót trắng
 c.toBlob(b=>{if(!b)return say('Chưa tạo được JPEG. Dùng Tải PNG giúp mình.');taive(b,tenTep()+(den?'-den-trang':'')+'.jpg');say('Đã tải ảnh JPEG.')},'image/jpeg',.93)}catch{say('Chưa tạo được JPEG. Dùng Tải PNG giúp mình.')}};
$('svgtai').onclick=()=>{taive(new Blob([tepSvg(nen,S)],{type:'image/svg+xml'}),tenTep()+'.svg');say('Đã tải ảnh SVG.')};
$('copyimg').onclick=()=>{try{navigator.clipboard.write([new ClipboardItem({'image/png':blob})]).then(()=>say('Đã chép ảnh.')).catch(()=>say('Chưa chép được. Dùng Tải PNG giúp mình.'))}catch{say('Chưa chép được. Dùng Tải PNG giúp mình.')}};

let cu=doc(KEY);
if(!cu){const c=doc(KEYCU),m=c&&hopLe(c)?doiMaCu({nen:c.nen,items:c.items}):null,n=m&&timNen(m.nen);if(n)cu=doiBen(n,tuMau(n.id,m.items),c.side)}   // bản cũ lưu theo bên phải
if(cu&&timNen(cu.nen)&&hopLe(cu))S=cu;else S=tuMau(khoMo.nen[0].id,[]);
all();if(!cu)$('mo').click();
if('serviceWorker'in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
