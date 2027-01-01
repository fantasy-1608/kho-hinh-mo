// Dựng hình SVG từ trạng thái {side,items}. Không đụng tới màn hình nên kiểm thử được.
import {W,H,r1,esc} from './khung.js';
import {oHopLe,oCua,gocCua} from './tam.js';
import {hinhDaDuyet} from './duyet.js';
import {lopMat} from './om.js';
import {EDGE,LINE,BOX,size,cong,duong,UON,isL,isB,NAME} from './manh.js';

const F='system-ui,-apple-system,Arial,sans-serif';
// Các hình trong ảnh còn chờ duyệt (ảnh ghép thì mỗi hình tính riêng).
export const choDuyet=nen=>nen.mat.flatMap((_,i)=>hinhDaDuyet(gocCua(nen,i).id)?[]:[i]);
export const CHUADUYET='Hình chưa được duyệt';
export const tenBen=(nen,side)=>nen.ben+(side==='T'?' trái':' phải');
export const thieuBen=(nen,S)=>!!nen.ben&&S.side!=='P'&&S.side!=='T';

const body=it=>{
 if(isL(it))return LINE[it.t](it);
 if(isB(it))return `<g transform="translate(${r1(it.x)},${r1(it.y)}) rotate(${r1(it.a)}) scale(${it.lat?-it.k:it.k},${it.k})">${BOX[it.t](it)}</g>`;
 if(it.t==='pen')return `<path d="M${it.p.map(q=>q.map(r1)).join('L')}" fill="none" stroke="${EDGE}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
 return `<g transform="translate(${r1(it.x)},${r1(it.y)})"><text text-anchor="middle" font-size="${it.co||34}" font-weight="700" font-family="${F}" fill="${EDGE}" stroke="#fff" stroke-width="9" paint-order="stroke" stroke-linejoin="round">${esc(it.w||' ')}</text></g>`};
const hit=it=>isL(it)?`<path d="${duong(it)}" fill="none" stroke="transparent" stroke-width="58" stroke-linecap="round"/>`:it.t==='pen'?`<path d="M${it.p.join('L')}" fill="none" stroke="transparent" stroke-width="50"/>`:it.t==='text'?`<rect x="${it.x-Math.max(60,it.w.length*10)}" y="${it.y-44}" width="${Math.max(120,it.w.length*20)}" height="66" fill="transparent"/>`:it.t==='head'||it.t==='so'?`<circle cx="${it.x}" cy="${it.y}" r="34" fill="transparent"/>`:nhoB(it)?vungB(it,14):'';
// Mảnh nhỏ: chạm vào là kéo đi, nên có vùng bắt rộng hơn nét vẽ và nút chỉnh đứng hẳn ra ngoài.
const nhoB=it=>{const b=size(it);return !('n'in it)&&Math.min(b[2]-b[0],b[3]-b[1])*it.k<190};
const NGAN=240,nganL=it=>!it.rg&&Math.hypot(it.x2-it.x,it.y2-it.y)<NGAN;
const khungB=(it,le)=>{const b=size(it),d=le/it.k,m=36/it.k,x=(b[0]+b[2])/2,y=(b[1]+b[3])/2,w=Math.max(m,(b[2]-b[0])/2+d),h=Math.max(m,(b[3]-b[1])/2+d);return[x-w,y-h,x+w,y+h]};
const vungB=(it,le)=>{const b=khungB(it,le);return `<path d="M${[[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]].map(p=>loc(it,...p).map(r1)).join('L')}Z" fill="transparent"/>`};
const quang=(x,y,h)=>`<circle data-h="${h}" cx="${r1(x)}" cy="${r1(y)}" r="46" fill="transparent" style="cursor:pointer"/>`;
// Thứ tự chồng: vùng bắt của nút ở dưới, vùng kéo mảnh ở giữa, nút vàng nhìn thấy ở trên.
const chong=(it,nut,vung)=>nut.map(n=>quang(...n)).join('')+(vung?`<g data-id="${it.id}" style="cursor:move">${vung}</g>`:'')+nut.map(n=>knob(...n)).join('');
const knob=(x,y,h)=>`<g data-h="${h}" style="cursor:pointer"><circle cx="${r1(x)}" cy="${r1(y)}" r="17" fill="#d8a24a" stroke="#16191a" stroke-width="4"/></g>`;
const loc=(it,x,y)=>{if(it.lat)x=-x;const a=it.a*Math.PI/180;return[it.x+it.k*(x*Math.cos(a)-y*Math.sin(a)),it.y+it.k*(x*Math.sin(a)+y*Math.cos(a))]};
// Nút chỉnh bề rộng: ở mép ngoài, ngay mặt cắt (đứt lìa, mỏm cụt) hoặc giữa đường (băng, nẹp bột).
export const XA=30;
const canh=it=>{const q=cong(it,['dutlia','momcut'].includes(it.t)?0:.5),d=it.rg/2+XA;return[q.x+q.nx*d,q.y+q.ny*d]};
const handles=it=>{
 if(isL(it)){if(it.ng>0){const[x,y]=['dutlia','momcut'].includes(it.t)?[it.x,it.y]:[(it.x+it.x2)/2,(it.y+it.y2)/2];return `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(it.rg/2+14)}" fill="none" stroke="#8a5608" stroke-width="4" stroke-dasharray="10 8" pointer-events="none"/>`}   // ngón nhỏ, nút vàng sẽ che mất; chỉ cần kéo
  if(it.ng===0)return chong(it,[[...canh(it),'g']]);
  const g=nganL(it),L=Math.hypot(it.x2-it.x,it.y2-it.y)||1,e=g?38:0,ux=(it.x2-it.x)/L*e,uy=(it.y2-it.y)/L*e,q=UON.includes(it.t)?cong(it,.5):null,d=g?54:0;
  return chong(it,[[it.x-ux,it.y-uy,'1'],[it.x2+ux,it.y2+uy,'2'],...(q?[[q.x+q.nx*d,q.y+q.ny*d,'c']]:[]),...(it.rg?[[...canh(it),'g']]:[])],g?`<path d="${duong(it)}" fill="none" stroke="transparent" stroke-width="58" stroke-linecap="round"/>`:'')}
 if(!isB(it)||it.t==='head'||it.t==='so')return '';
 const nho=nhoB(it),b=size(it),v=nho?khungB(it,14):b,z=nho?30/it.k:0,c=[[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]].map(p=>loc(it,...p).map(r1));
 return `<path d="M${c.join('L')}Z" fill="none" stroke="#8a5608" stroke-width="3" stroke-dasharray="10 8" pointer-events="none"/>`+chong(it,[[...loc(it,(b[0]+b[2])/2,v[1]-44/it.k),'r'],[...loc(it,v[2]+z,v[3]+z),'s']],nho?vungB(it,14):'')};

const chu=(x,y,s,w,f,an,t)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="${an}" font-family="${F}" fill="${f}" stroke="#fff" stroke-width="8" paint-order="stroke">${esc(t)}</text>`;
export const rong=nen=>W*nen.mat.length;
const coBen=(nen,m)=>m.lat??!!nen.ben;              // hình này có lật theo bên không
// Tên vùng và bên ở góc trái, tên từng hình phía trên nó, nhãn hai bên.
export const lopChu=(nen,S)=>{const hai=nen.mat.length>1,ben0=nen.ghep?nen.benDau:nen.ben,thieu=thieuBen(nen,S);
 return chu(24,48,38,700,thieu?'#b3261e':EDGE,'start',thieu?'CHƯA CHỌN BÊN':(ben0?tenBen({ben:ben0},S.side):nen.ten).toUpperCase())
 +nen.mat.map((m,i)=>{const t=S.side==='T'&&coBen(nen,m),g=m.goc,x0=i*W+W/2;
  return(m.them?chu(x0,54,28,700,EDGE,'middle',(g.chu||g.ten)+(g.ben&&!thieu?(S.side==='T'?' trái':' phải'):''))+chu(x0,86,22,400,EDGE,'middle',m.ten):hai?chu(x0,84,28,600,EDGE,'middle',m.ten):chu(24,84,26,400,EDGE,'start',m.ten))
   +m.nhan.map(([x,y,n])=>chu(i*W+(t?W-x:x),y,26,600,EDGE,'middle',n)).join('')+(m.nguon?chu(i*W+W-14,H-12,16,400,'#4b534e','end',m.nguon):'')}).join('')
 +(hai&&nen.huong?chu(24,84,22,400,EDGE,'start',nen.huong):'')};

// Nền chỉ vẽ lại khi đổi hình hoặc đổi bên; lúc kéo chỉ vẽ lại lớp mảnh. Nhờ vậy máy yếu vẫn mượt.
export const lopNen=(nen,S)=>`<rect width="${rong(nen)}" height="${H}" fill="#fff"/>${nen.defs}<defs><clipPath id="ve-giay"><rect width="${W}" height="${H}"/></clipPath><clipPath id="ve-to"><rect width="${rong(nen)}" height="${H}"/></clipPath></defs>`
 +nen.mat.map((m,i)=>`<g transform="translate(${i*W},0)" clip-path="url(#ve-giay)"><g${S.side==='T'&&coBen(nen,m)?` transform="translate(${W},0) scale(-1,1)"`:''}>${m.ve}</g></g>`).join('')
 +nen.mat.slice(1).map((_,i)=>`<path d="M${(i+1)*W},110V${H-30}" stroke="#d3d8d1" stroke-width="2"/>`).join('');
// Chú thích: các số có ghi lời thì in thành danh sách dưới ảnh, chia cột theo số hình.
const loi=S=>S.items.filter(i=>i.t==='so'&&i.w.trim()).sort((a,b)=>a.stt-b.stt);
const HANG=46,DAI=48;
const day=nen=>H+(choDuyet(nen).length?DAI:0);        // dải ghi trạng thái duyệt nằm dưới hình nên không che nét vẽ
export const cao=(nen,S)=>{const n=loi(S).length;return day(nen)+(n?44+Math.ceil(n/nen.mat.length)*HANG:0)};
const lopDuyet=nen=>{const ds=choDuyet(nen);return ds.length?`<g pointer-events="none"><rect y="${H-1}" width="${rong(nen)}" height="${DAI+2}" fill="#fff"/>${ds.map(i=>chu(i*W+24,H+33,28,600,'#a11f17','start',CHUADUYET)).join('')}</g>`:''};
const lopLoi=(nen,S)=>{const ds=loi(S);if(!ds.length)return '';const Y=day(nen),hang=Math.ceil(ds.length/nen.mat.length);
 return `<g pointer-events="none"><rect y="${Y-1}" width="${rong(nen)}" height="${cao(nen,S)-Y+1}" fill="#fff"/><path d="M24,${Y+8}H${rong(nen)-24}" stroke="#d3d8d1" stroke-width="2"/>`+ds.map((o,i)=>chu(24+Math.floor(i/hang)*W,Y+54+i%hang*HANG,28,400,EDGE,'start',`${o.stt}. ${o.w.trim()}`)).join('')+'</g>'};
// Đánh lại số 1, 2, 3... theo thứ tự đã đặt, để xóa một số không bị hụt.
export const danhSo=S=>S.items.filter(i=>i.t==='so').map((o,i)=>[o,i]).sort((a,b)=>a[0].stt-b[0].stt||a[1]-b[1]).forEach(([o],i)=>{o.stt=i+1});
export const lopManh=(nen,S,{sua=false,sel=null}={})=>{const o=sua&&S.items.find(i=>i.id===sel);
 const ds=S.items.map(it=>sua?`<g data-id="${it.id}">${hit(it)}${body(it)}</g>`:body(it)).join(''),mat=lopMat(nen,S);return(sua?`<g clip-path="url(#ve-to)">${mat}${ds}</g>`:mat+ds)+lopDuyet(nen)+lopLoi(nen,S)+(o?handles(o):'')};

// Tọa độ mảnh là đúng chỗ nhìn thấy. Đổi bên thì từng mảnh soi gương trong mặt của nó, nên mặt trước vẫn ở bên trái.
export const guong=(it,nen)=>{const i=oCua(it,nen.mat.length),f=x=>(2*i+1)*W-x,o=structuredClone(it);if(!coBen(nen,nen.mat[i]))return o;
 if(o.p){o.p=o.p.map(([x,y])=>[f(x),y]);return o}
 o.x=f(o.x);if(isL(o)){o.x2=f(o.x2);if('c'in o)o.c=-o.c;if('d'in o)o.d=-o.d;if(o.t==='drain'&&!('c'in o))o.c=.09*Math.hypot(o.x2-o.x,o.y2-o.y)}
 else if(isB(o)){o.a=-o.a;if(o.t!=='trocar'&&o.t!=='so')o.lat=!o.lat}
 return o};
export const doiBen=(nen,S,side)=>({...S,side,items:(S.side==='T')!==(side==='T')?S.items.map(i=>guong(i,nen)):S.items});

// Không cho dựng tệp ảnh khi hình cần bên mà chưa chọn.
export const coAnh=(nen,S)=>{const w=[1800,2700,3600,4200][nen.mat.length-1];return[w,Math.round(cao(nen,S)*w/rong(nen))]};
export const tepSvg=(nen,S)=>{if(thieuBen(nen,S))throw new Error('Chưa chọn bên');const[w,h]=coAnh(nen,S);
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${rong(nen)} ${cao(nen,S)}" width="${w}" height="${h}">${lopNen(nen,S)}${lopManh(nen,S)}${lopChu(nen,S)}</svg>`};

const so=n=>Number.isFinite(n),SO=['rg','lo','sx','kg','mm','c','ct','ch','co','d','s','ng','vd'],LOAI=Object.keys(NAME);
// Dữ liệu đọc lại từ máy phải đúng dạng, sai thì bỏ chứ không vẽ hình hỏng.
export const hopLe=S=>!!S&&oHopLe(S.o)&&Array.isArray(S.items)&&[null,'P','T'].includes(S.side)&&so(S.id)&&S.items.every(i=>i&&LOAI.includes(i.t)&&(i.t==='pen'?Array.isArray(i.p)&&i.p.every(q=>so(q[0])&&so(q[1])):so(i.x)&&so(i.y)&&(!isL(i)||so(i.x2)&&so(i.y2)&&(!('c'in i)||so(i.c)))&&(!isB(i)||so(i.a)&&so(i.k))&&(!['text','so','do'].includes(i.t)||typeof i.w==='string')&&(i.t!=='so'||so(i.stt))&&(!('n'in i)||so(i.n)&&i.n<=9&&Array.isArray(i.f))&&SO.every(k=>!(k in i)||so(i[k])&&Math.abs(i[k])<1e5)&&(i.t!=='trocar'||so(i.mm))&&(!['dutlia','momcut','bang','nepbot'].includes(i.t)||i.rg>=20&&i.rg<=800)&&(!['nepng','volarng','vitcungng','nepco'].includes(i.t)||i.vd>=30&&i.vd<=300)&&(!['khung','nepco'].includes(i.t)||so(i.d)&&i.ch>=2&&i.ch<=8)));
