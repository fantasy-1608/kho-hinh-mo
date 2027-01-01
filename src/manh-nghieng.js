// Dụng cụ nhìn nghiêng. Gốc tọa độ của nẹp là mặt nẹp áp vào xương; xương nằm về phía +x, vít bắt về phía đó.
// `vd` là độ dài vít của cả nẹp, `d` là phía bẻ đầu kim.
import {r1} from './khung.js';
const EDGE='#22282a',STEEL='#dde3e6',VAN='#4a5458';
export const lo=it=>it.t==='volarng'?[[-43,-140],[-30,-96],...Array.from({length:it.n},(_,i)=>[-7,i*58])]:Array.from({length:it.n},(_,i)=>[-7,(i-(it.n-1)/2)*58]);
const ren=(a,b,h)=>{let t='';for(let x=a;x<b;x+=12)t+=`M${r1(x)},${-h}L${r1(x+6)},${h}`;return t};
// Thân vít nằm ngang, mũ ở bên trái gốc.
const than=vd=>`<path d="M0,-6H${r1(vd-12)}L${r1(vd)},0L${r1(vd-12)},6H0Z" fill="${STEEL}" stroke="${EDGE}" stroke-width="3" stroke-linejoin="round"/><path d="${ren(12,vd-12,9)}" stroke="${EDGE}" stroke-width="3" stroke-linecap="round"/>`;
const mu=`<path d="M-9,-14Q-19,0 -9,14L7,9V-9Z" fill="${VAN}" stroke="${EDGE}" stroke-width="3" stroke-linejoin="round"/>`;
const nep=it=>{const h=it.n*29+6,ds=lo(it),vit=i=>it.f.includes(i),goc=i=>it.t==='volarng'&&i<2?-7:0,dat=(i,s)=>`<g transform="translate(${ds[i][0]},${ds[i][1]}) rotate(${goc(i)})">${s}</g>`;
 const tam=it.t==='volarng'?(d=>`<path d="${d}" fill="none" stroke="${EDGE}" stroke-width="21" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${STEEL}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`)(`M-45,-158C-42,-120 -12,-70 -8,-36V${(it.n-1)*58+26}`):`<rect x="-15" y="${-h}" width="15" height="${2*h}" rx="6" fill="${STEEL}" stroke="${EDGE}" stroke-width="4"/>`;
 return ds.map((_,i)=>vit(i)?dat(i,than(it.vd+(it.t==='volarng'&&i<2?24:0))):'').join('')+tam+ds.map((_,i)=>`<g data-hole="${i}">${dat(i,(vit(i)?mu:`<path d="M-7,-9H7M-7,9H7" stroke="${EDGE}" stroke-width="3"/><rect x="-6" y="-7" width="12" height="14" fill="#fff"/>`)+'<circle r="26" fill="transparent"/>')}</g>`).join('')};
export const BOX={nepng:nep,volarng:nep};
export const taoNghieng=({cong,len,ang})=>{const dat=(it,s)=>`<g transform="translate(${r1(it.x)},${r1(it.y)}) rotate(${r1(ang(it))})">${s}</g>`;return{
 // Vít xốp: có long đền, chỉ ren ở phần đầu.
 vitng:it=>{const L=Math.max(50,len(it)),a=L*.58;return dat(it,`<path d="M0,-5H${r1(a)}V5H0Z" fill="${STEEL}" stroke="${EDGE}" stroke-width="3"/><path d="M${r1(a)},-7H${r1(L-12)}L${r1(L)},0L${r1(L-12)},7H${r1(a)}Z" fill="${STEEL}" stroke="${EDGE}" stroke-width="3" stroke-linejoin="round"/><path d="${ren(a+4,L-12,13)}" stroke="${EDGE}" stroke-width="4" stroke-linecap="round"/><path d="M-12,-15Q-17,0 -12,15L2,9V-9Z" fill="${VAN}" stroke="${EDGE}" stroke-width="3" stroke-linejoin="round"/><rect x="0" y="-22" width="7" height="44" rx="3" fill="${STEEL}" stroke="${EDGE}" stroke-width="3"/>`)},
 // Kim đã bẻ đầu ở ngoài xương.
 wireng:it=>{const L=Math.max(50,len(it)),k=it.d<0?-1:1,d=`M-10,${-36*k}Q-12,0 12,0H${r1(L-12)}`;return dat(it,`<path d="${d}" fill="none" stroke="${EDGE}" stroke-width="12" stroke-linecap="round"/><path d="M${r1(L-14)},-6L${r1(L+3)},0L${r1(L-14)},6Z" fill="${EDGE}"/><path d="${d}" fill="none" stroke="${STEEL}" stroke-width="6" stroke-linecap="round"/>`)},
 // Đinh nhìn nghiêng: cong theo ống tủy, vít chốt nhìn đầu.
 dinhng:it=>{const n=24,L=len(it)||1,w=t=>t<.12?16:t<.18?16-(t-.12)/.06*4:12,m=k=>Array.from({length:n+1},(_,i)=>{const q=cong(it,i/n),o=k*w(i/n);return r1(q.x+q.nx*o)+','+r1(q.y+q.ny*o)}),q1=cong(it,1),d=`M${m(-1).join('L')}Q${r1(q1.x+q1.ny*18)},${r1(q1.y-q1.nx*18)} ${m(1).reverse().join('L')}Z`,ct=it.ct||0;
  const c=(x,co)=>{const q=cong(it,Math.max(.04,Math.min(.96,x/L)));return co?`<g transform="translate(${r1(q.x)},${r1(q.y)})"><circle r="12" fill="${VAN}" stroke="${EDGE}" stroke-width="3"/><path d="M-6,0h12M-3,-5l6,10M3,-5l-6,10" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g>`:`<circle cx="${r1(q.x)}" cy="${r1(q.y)}" r="5.5" fill="#fff" stroke="${EDGE}" stroke-width="2.5"/>`};
  return `<path d="${d}" fill="${STEEL}" stroke="${EDGE}" stroke-width="4" stroke-linejoin="round"/>`+c(44,ct&1)+c(L-66,ct&2)+c(L-32,ct&2)}}};
export const coNghieng=it=>it.t==='volarng'?[-62,-166,it.vd+6,(it.n-1)*58+38]:[-28,-it.n*29-10,it.vd+4,it.n*29+10];
export const TENNG={nepng:'Nẹp nhìn nghiêng',volarng:'Nẹp mặt lòng nhìn nghiêng',vitng:'Vít xốp nhìn nghiêng',wireng:'Kim Kirschner nhìn nghiêng',dinhng:'Đinh nội tủy nhìn nghiêng'};
