// Dựng hình SVG từ trạng thái {side,items}. Không đụng tới màn hình nên kiểm thử được.
import {W,H,r1,esc} from './khung.js';
import {EDGE,LINE,BOX,size,cong,duong,UON,isL,isB,NAME} from './manh.js';

const F='system-ui,-apple-system,Arial,sans-serif';
export const daDuyet=nen=>!!(nen.the.nguoiDuyet&&nen.the.ngayDuyet);
export const tenBen=(nen,side)=>nen.ben+(side==='T'?' trái':' phải');
export const thieuBen=(nen,S)=>!!nen.ben&&S.side!=='P'&&S.side!=='T';

const body=(it,m)=>{
 if(isL(it))return LINE[it.t](it);
 if(isB(it))return `<g transform="translate(${r1(it.x)},${r1(it.y)}) rotate(${r1(it.a)}) scale(${it.lat?-it.k:it.k},${it.k})">${BOX[it.t](it)}</g>`;
 if(it.t==='pen')return `<path d="M${it.p.map(q=>q.map(r1)).join('L')}" fill="none" stroke="${EDGE}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
 return `<g transform="translate(${r1(it.x)},${r1(it.y)})${m?' scale(-1,1)':''}"><text text-anchor="middle" font-size="${it.co||34}" font-weight="700" font-family="${F}" fill="${EDGE}" stroke="#fff" stroke-width="9" paint-order="stroke" stroke-linejoin="round">${esc(it.w||' ')}</text></g>`};
const hit=it=>isL(it)?`<path d="${duong(it)}" fill="none" stroke="transparent" stroke-width="58" stroke-linecap="round"/>`:it.t==='pen'?`<path d="M${it.p.join('L')}" fill="none" stroke="transparent" stroke-width="50"/>`:it.t==='text'?`<rect x="${it.x-Math.max(60,it.w.length*10)}" y="${it.y-44}" width="${Math.max(120,it.w.length*20)}" height="66" fill="transparent"/>`:it.t==='head'?`<circle cx="${it.x}" cy="${it.y}" r="34" fill="transparent"/>`:'';
const knob=(x,y,h)=>`<g data-h="${h}" style="cursor:pointer"><circle cx="${r1(x)}" cy="${r1(y)}" r="46" fill="transparent"/><circle cx="${r1(x)}" cy="${r1(y)}" r="17" fill="#d8a24a" stroke="#16191a" stroke-width="4"/></g>`;
const loc=(it,x,y)=>{if(it.lat)x=-x;const a=it.a*Math.PI/180;return[it.x+it.k*(x*Math.cos(a)-y*Math.sin(a)),it.y+it.k*(x*Math.sin(a)+y*Math.cos(a))]};
const handles=it=>{if(isL(it))return knob(it.x,it.y,'1')+knob(it.x2,it.y2,'2')+(UON.includes(it.t)?knob(cong(it,.5).x,cong(it,.5).y,'c'):'');
 if(!isB(it)||it.t==='head')return '';
 const b=size(it),c=[[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]].map(p=>loc(it,...p).map(r1));
 return `<path d="M${c.join('L')}Z" fill="none" stroke="#8a5608" stroke-width="3" stroke-dasharray="10 8" pointer-events="none"/>`+knob(...loc(it,(b[0]+b[2])/2,b[1]-44/it.k),'r')+knob(...loc(it,b[2],b[3]),'s')};

const chu=(x,y,s,w,f,an,t)=>`<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" text-anchor="${an}" font-family="${F}" fill="${f}" stroke="#fff" stroke-width="8" paint-order="stroke">${esc(t)}</text>`;
const caption=(nen,side)=>(nen.ben?chu(24,48,38,700,side?EDGE:'#b3261e','start',side?tenBen(nen,side).toUpperCase():'CHƯA CHỌN BÊN'):chu(24,48,38,700,EDGE,'start',nen.ten.toUpperCase()))+chu(24,84,26,400,EDGE,'start',nen.huong)
 +nen.nhan.map(([x,y,t])=>chu(side==='T'?W-x:x,y,26,600,EDGE,'middle',t)).join('');
const lat=S=>S.side==='T'?` transform="translate(${W},0) scale(-1,1)"`:'';

// Tách hai lớp: nền chỉ vẽ lại khi đổi hình hoặc đổi bên, lúc kéo chỉ vẽ lại lớp mảnh. Nhờ vậy máy yếu vẫn mượt.
export const lopNen=(nen,S)=>`<rect width="${W}" height="${H}" fill="#fff"/>${nen.defs}<defs><clipPath id="ve-giay"><rect width="${W}" height="${H}"/></clipPath></defs><g clip-path="url(#ve-giay)"><g${lat(S)}>${nen.ve}</g></g>`;
export const lopManh=(nen,S,{sua=false,sel=null}={})=>{const m=S.side==='T',o=sua&&S.items.find(i=>i.id===sel);
 return `<g${lat(S)}>${S.items.map(it=>sua?`<g data-id="${it.id}">${hit(it)}${body(it,m)}</g>`:body(it,m)).join('')}${o?handles(o):''}</g>`};
export const lopChu=(nen,S)=>caption(nen,S.side);

// Không cho dựng tệp ảnh khi hình cần bên mà chưa chọn.
export const tepSvg=(nen,S)=>{if(thieuBen(nen,S))throw new Error('Chưa chọn bên');
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W*2}" height="${H*2}">${lopNen(nen,S)}${lopManh(nen,S)}${lopChu(nen,S)}${daDuyet(nen)?'':chu(876,44,20,400,'#4b534e','end','Bản thử, chưa duyệt')}</svg>`};

const so=n=>Number.isFinite(n),SO=['mm','c','ct','ch','co','d','s'],LOAI=Object.keys(NAME);
// Dữ liệu đọc lại từ máy phải đúng dạng, sai thì bỏ chứ không vẽ hình hỏng.
export const hopLe=S=>!!S&&Array.isArray(S.items)&&[null,'P','T'].includes(S.side)&&so(S.id)&&S.items.every(i=>i&&LOAI.includes(i.t)&&(i.t==='pen'?Array.isArray(i.p)&&i.p.every(q=>so(q[0])&&so(q[1])):so(i.x)&&so(i.y)&&(!isL(i)||so(i.x2)&&so(i.y2)&&(!('c'in i)||so(i.c)))&&(!isB(i)||so(i.a)&&so(i.k))&&(i.t!=='text'||typeof i.w==='string')&&(!('n'in i)||so(i.n)&&i.n<=9&&Array.isArray(i.f))&&SO.every(k=>!(k in i)||so(i[k])&&Math.abs(i[k])<1e5)&&(i.t!=='trocar'||so(i.mm))&&(i.t!=='khung'||so(i.d)&&i.ch>=2&&i.ch<=8)));
