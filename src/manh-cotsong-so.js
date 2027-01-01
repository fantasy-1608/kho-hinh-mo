// Dụng cụ cột sống và sọ não.
// vitcungng, nepco: `vd` là độ dài vít. nepco: `ch` số vít, `d` phía bắt vít. `kg`: kiểu của đường rạch, nắp sọ, máu tụ, vùng cắt bản sống.
import {r1} from './khung.js';
const EDGE='#22282a',STEEL='#dde3e6',VAN='#4a5458',DO='#b3261e',XANH='#1d4f91',MANG='#f0c0b4';
const F='system-ui,-apple-system,Arial,sans-serif';
// Chữ trên mảnh luôn đứng thẳng, không ngược khi lật hay xoay.
const thang=(it,s)=>`<g transform="scale(${it.lat?-1:1},1) rotate(${r1(-(it.a||0))})">${s}</g>`;
const ren=(a,b,h)=>{let t='';for(let x=a;x<b;x+=12)t+=`M${r1(x)},${-h}L${r1(x+6)},${h}`;return t};
const vit=(vd,h=7)=>`<path d="M0,${-h}H${r1(vd-16)}L${r1(vd)},0L${r1(vd-16)},${h}H0Z" fill="${STEEL}" stroke="${EDGE}" stroke-width="3.5" stroke-linejoin="round"/><path d="${ren(8,vd-16,h+3)}" stroke="${EDGE}" stroke-width="3.5" stroke-linecap="round"/>`;
const net=d=>`<path d="${d}" fill="none" stroke="transparent" stroke-width="46"/><path d="${d}" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${XANH}" stroke-width="6" stroke-dasharray="18 10"/>`;
const NAP='M-88,44C-98,10 -96,-30 -70,-56C-40,-88 30,-90 66,-62C98,-36 102,14 80,46C58,80 -4,88 -44,78C-66,74 -80,64 -88,44Z',LO=[[-84,34],[-66,-58],[62,-64],[84,40]];
const TU=['M-96,10C-70,-50 70,-50 96,10C60,52 -60,52 -96,10Z','M-104,34C-96,-60 96,-60 104,34C70,-14 -70,-14 -104,34Z','M-64,8C-80,-30 -40,-62 -6,-48C30,-66 74,-34 62,0C78,36 34,62 4,48C-30,62 -66,42 -64,8Z'];
export const LOAITU=['Ngoài màng cứng','Dưới màng cứng','Trong não'],KIEURACH=['dấu hỏi','móng ngựa','vòng qua đỉnh'];
const kieu=(it,n)=>Math.min(n-1,Math.max(0,Math.trunc(it.kg||0)));
export const BOX={
 vitcung:()=>`<circle r="19" fill="${STEEL}" stroke="${EDGE}" stroke-width="4"/><path d="M-7,-17V17M7,-17V17" stroke="${EDGE}" stroke-width="3"/><circle r="8" fill="${VAN}" stroke="${EDGE}" stroke-width="2.5"/>`,
 vitcungng:it=>vit(it.vd)+`<path d="M2,-17H-38V-8H-10V8H-38V17H2Z" fill="${VAN}" stroke="${EDGE}" stroke-width="3.5" stroke-linejoin="round"/><path d="M-36,0H-12" stroke="transparent" stroke-width="30"/>`,
 long:()=>{let r='';for(let x=-34;x<=26;x+=10)r+=`M${x},-13l5,-6l5,6M${x},13l5,6l5,-6`;return `<path d="${r}" fill="${STEEL}" stroke="${EDGE}" stroke-width="2.5" stroke-linejoin="round"/><rect x="-40" y="-13" width="80" height="26" rx="7" fill="#b9c9d6" stroke="${EDGE}" stroke-width="4"/><rect x="-17" y="-6" width="34" height="12" rx="4" fill="#f6ecd0" stroke="${EDGE}" stroke-width="2.5"/>`},
 bansong:it=>{const nua=kieu(it,2)===1,a=nua?0:-50,w=nua?50:100;let g='';for(let t=-44;t<w+44;t+=13){const x1=Math.max(a,a+t),y1=x1-(a+t)-46,x2=Math.min(a+w,a+t+92),y2=x2-(a+t)-46;if(x2>x1)g+=`M${x1},${y1}L${x2},${y2}`}return `<rect x="${a}" y="-46" width="${w}" height="92" rx="10" fill="#fff" fill-opacity=".55"/><path d="${g}" stroke="${DO}" stroke-width="2.5" stroke-opacity=".6"/><rect x="${a}" y="-46" width="${w}" height="92" rx="10" fill="none" stroke="${DO}" stroke-width="5" stroke-dasharray="14 8"/>`},
 tang:()=>`<rect x="-92" y="-48" width="184" height="96" rx="18" fill="#d8a24a" fill-opacity=".26" stroke="#8a5608" stroke-width="5"/>`,
 rachso:it=>net(['M44,104C50,70 30,48 -20,62C-84,80 -122,40 -116,-16C-108,-84 -20,-112 112,-88','M-72,92C-88,-50 -66,-92 0,-92C66,-92 88,-50 72,92','M-150,58C-120,-62 120,-62 150,58'][kieu(it,3)]),
 khoan:()=>`<circle r="22" fill="#fffdf3" stroke="${EDGE}" stroke-width="4"/><circle r="14" fill="${MANG}" stroke="${EDGE}" stroke-width="3.5"/>`,
 napso:it=>kieu(it,2)?`<path d="${NAP}" fill="${MANG}" stroke="${EDGE}" stroke-width="6" stroke-linejoin="round"/><path d="M-60,20C-30,-10 -10,30 20,0S56,-20 70,-6M-10,20C-6,44 10,50 14,70M-20,2C-26,-26 -20,-44 -30,-60" fill="none" stroke="#c8453b" stroke-width="3" stroke-linecap="round"/>`
  :`<path d="${NAP}" fill="#fffdf3" stroke="#fff" stroke-width="12"/><path d="${NAP}" fill="none" stroke="${EDGE}" stroke-width="5" stroke-dasharray="16 7"/>${LO.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="11" fill="${MANG}" stroke="${EDGE}" stroke-width="3.5"/>`).join('')}${[[-2,-84,90],[97,-8,0],[-93,-8,0],[8,82,90]].map(([x,y,a])=>`<g transform="translate(${x},${y}) rotate(${a})"><rect x="-19" y="-5" width="38" height="10" rx="5" fill="${STEEL}" stroke="${EDGE}" stroke-width="2.5"/><circle cx="-12" r="2.6" fill="${EDGE}"/><circle cx="12" r="2.6" fill="${EDGE}"/></g>`).join('')}`,
 mautu:it=>{const k=kieu(it,3);return `<path d="${TU[k]}" fill="#8e1b14" fill-opacity=".62" stroke="#5c0f0a" stroke-width="5" stroke-linejoin="round"/>`+thang(it,`<text y="${k===1?-58:8}" font-size="22" font-weight="700" text-anchor="middle" font-family="${F}" fill="#16191a" stroke="#fff" stroke-width="6" paint-order="stroke" stroke-linejoin="round">${LOAITU[k]}</text>`)}
};
export const taoCotSong=({cong,duong})=>({
 thanh:it=>{const d=duong(it);return `<path d="${d}" fill="none" stroke="${EDGE}" stroke-width="19" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#aebdc6" stroke-width="12" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-opacity=".8" stroke-linecap="round"/>`},
 nepco:it=>{const n=it.ch,k=it.d<0?-1:1,d=duong(it);let v='',m='';for(let i=0;i<n;i++){const q=cong(it,.08+.84*i/(n-1)),a=Math.atan2(q.ny*k,q.nx*k)*180/Math.PI,g=`<g transform="translate(${r1(q.x)},${r1(q.y)}) rotate(${r1(a)})">`;v+=g+vit(it.vd,5)+'</g>';m+=g+`<path d="M-9,-10Q-15,0 -9,10L4,8V-8Z" fill="${VAN}" stroke="${EDGE}" stroke-width="3" stroke-linejoin="round"/></g>`}
  return v+`<path d="${d}" fill="none" stroke="${EDGE}" stroke-width="18" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${STEEL}" stroke-width="10" stroke-linecap="round"/>`+m}});
const CO={vitcung:[-22,-22,22,22],long:[-43,-21,43,21],bansong:[-54,-50,54,50],tang:[-95,-51,95,51],rachso:[-154,-114,154,110],khoan:[-25,-25,25,25],napso:[-104,-92,106,90],mautu:[-108,-72,108,62]};
export const coCSS=it=>it.t==='vitcungng'?[-42,-22,it.vd+4,22]:CO[it.t];
export const TENCSS={vitcung:'Vít chân cung',vitcungng:'Vít chân cung nhìn nghiêng',thanh:'Thanh dọc',long:'Lồng liên thân đốt',nepco:'Nẹp cổ trước',bansong:'Vùng cắt bản sống',tang:'Đánh dấu tầng mổ',rachso:'Đường rạch da đầu',khoan:'Lỗ khoan sọ',napso:'Nắp sọ',mautu:'Vùng máu tụ'};
