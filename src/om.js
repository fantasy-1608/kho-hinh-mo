// Đứt lìa, mỏm cụt, băng, nẹp bột tự ôm theo ngón tay, ngón chân hoặc ngang cả bàn.
// Mặt có `ngon`: [[gốc],[đầu],rộng gốc,rộng đầu] theo thứ tự ngón 1 đến 5, và `than`: {muc:[[y,trái,phải]...],het:[trái,phải],cai:y}.
// it.ng: 1-5 là đang ôm ngón đó, 0 là ngang cả bàn, không có là người dùng tự chỉnh.
import {W,r1} from './khung.js';
import {oCua} from './tam.js';
import {ngon} from './nen/da.js';
export const OM=['dutlia','momcut','bang','nepbot'];
const CAT=['dutlia','momcut'],kep=(v,a,b)=>Math.max(a,Math.min(b,v));
const lat=(nen,S,i)=>S.side==='T'&&(nen.mat[i].lat??!!nen.ben);
// Mọi ngón đang thấy trên ảnh, đúng chỗ nhìn thấy.
export const cacNgon=(nen,S)=>nen.mat.flatMap((m,o)=>(m.ngon||[]).map(([a,b,w,k],i)=>{const f=([x,y])=>[(lat(nen,S,o)?W-x:x)+o*W,y];return{o,so:i+1,a:f(a),b:f(b),w,k,vien:m.vien?.[i],bien:lat(nen,S,o)?`translate(${(o+1)*W},0) scale(-1,1)`:`translate(${o*W},0)`}}));
const chieu=(d,x,y)=>{const u=d.b[0]-d.a[0],v=d.b[1]-d.a[1],L=Math.hypot(u,v),t=((x-d.a[0])*u+(y-d.a[1])*v)/L/L,c=kep(t,0,1);return{t,L,xa:Math.hypot(x-d.a[0]-u*c,y-d.a[1]-v*c)}};
// Mức (0 là gốc ngón, 1 là đầu ngón) mà mảnh đang nằm.
const tam=it=>CAT.includes(it.t)?[it.x,it.y]:[(it.x+it.x2)/2,(it.y+it.y2)/2];
const rongNgon=(d,t)=>d.w+(d.k-d.w)*kep(t/.62,0,1);
export const mucNgon=(it,d)=>chieu(d,...tam(it)).t;
export const omNgon=(it,d,t=.5)=>{const u=d.b[0]-d.a[0],v=d.b[1]-d.a[1],L=Math.hypot(u,v),cat=CAT.includes(it.t),p=t=>[r1(d.a[0]+u*t),r1(d.a[1]+v*t)],rong=t=>rongNgon(d,t);
 let a,b,rg;
 if(cat){t=kep(t,.14,.88);a=t;b=1;rg=rong(t)+4;it.lo=Math.round(Math.min(1,d.k*1.08/rg)*100)/100;if(it.t==='dutlia')it.sx=1}
 else if(it.t==='bang'){const n=kep(50/L,.1,.22);t=kep(t,.1+n,1-n);a=t-n;b=t+n;rg=rong(t)+12}
 else{a=.02;b=1.08;rg=d.k*.8}
 [it.x,it.y]=p(a);[it.x2,it.y2]=p(b);it.rg=Math.max(24,Math.round(rg));it.ng=d.so;return it};
export const omThan=(it,nen,S,o,y)=>{const{muc,het,cai}=nen.mat[o].than,cat=CAT.includes(it.t),f=x=>(lat(nen,S,o)?W-x:x)+o*W;if(!cat)y=kep(y,420,760);
 y=kep(y,muc[0][0],muc.at(-1)[0]);let i=1;while(i<muc.length-1&&muc[i][0]<y)i++;
 const[p,q]=[muc[i-1],muc[i]],t=(y-p[0])/(q[0]-p[0]),l=p[1]+(q[1]-p[1])*t,r=p[2]+(q[2]-p[2])*t,c=(l+r)/2,h=(r-l)/2,x=r1(f(c));
 it.ng=0;it.x=it.x2=x;
 // cắt dưới gốc ngón cái thì che rộng ngay từ mặt cắt; cắt trên đó thì chừa ngón cái lại
 if(cat){it.y=r1(y);it.y2=90;it.rg=Math.round(2*h+4);it.lo=cai&&y<cai?1.25:Math.round(Math.max(1.3,(Math.max(het[1]-c,c-het[0])+6)/h)*100)/100;if(it.t==='dutlia'&&!it.sx)it.sx=1}
 else{const d=it.t==='bang'?65:230;it.y=r1(y-d);it.y2=r1(y+d);it.rg=Math.round(it.t==='bang'?2*h+16:h)}
 return it};
// Kéo tới (x,y): gần ngón nào thì ôm ngón đó, xa các ngón thì ngang cả bàn. Trả về false nếu hình ở đó không có ngón.
export const omTai=(it,nen,S,x,y)=>{const o=kep(Math.floor(x/W),0,nen.mat.length-1);if(!nen.mat[o].ngon)return false;
 const ds=cacNgon(nen,S).filter(d=>d.o===o).map(d=>({d,...chieu(d,x,y)})).sort((a,b)=>a.xa-b.xa),g=ds[0];
 if(g.xa<80&&g.t>-.12)omNgon(it,g.d,g.t);else omThan(it,nen,S,o,y);return true};
export const coNgon=(it,nen)=>OM.includes(it.t)&&!!nen.mat[oCua(it,nen.mat.length)]?.ngon;
// Chọn thẳng ngón số mấy (0 là cả bàn), giữ nguyên mức đang cắt.
export const chonNgon=(it,nen,S,so)=>{const o=oCua(it,nen.mat.length),ds=cacNgon(nen,S).filter(d=>d.o===o);if(!so)return omThan(it,nen,S,o,nen.mat[o].than.dau);
 const cu=ds.find(d=>d.so===it.ng);return omNgon(it,ds[so-1],cu?mucNgon(it,cu):.5)};
// Nhân đôi thì sang ngón kế tiếp còn trống.
export const ngonKe=(it,nen,S)=>{const o=oCua(it,nen.mat.length);for(let i=1;i<5;i++){const so=(it.ng-1+i)%5+1;if(!S.items.some(x=>x.t===it.t&&x.ng===so&&oCua(x,nen.mat.length)===o))return so}return it.ng%5+1};
// Che phần ngón đã mất nhưng chừa ngón bên cạnh ra, rồi vẽ bù viền của ngón bên cạnh ở chỗ hai ngón từng dính nhau.
const mep=(d,t0,t1,w0,w1)=>{const L=Math.hypot(d.b[0]-d.a[0],d.b[1]-d.a[1]),u=(d.b[0]-d.a[0])/L,v=(d.b[1]-d.a[1])/L,p=(t,w)=>`${r1(d.a[0]+u*L*t-v*w)},${r1(d.a[1]+v*L*t+u*w)}`;return `M${p(t0,-w0)}L${p(t1,-w1)}L${p(t1,w1)}L${p(t0,w0)}Z`};
export const lopMat=(nen,S)=>{const cat=S.items.filter(i=>CAT.includes(i.t)&&i.ng>0&&coNgon(i,nen));if(!cat.length)return '';
 const n=nen.mat.length,ds=cacNgon(nen,S),muc=d=>Math.min(9,...cat.filter(i=>i.ng===d.so&&oCua(i,n)===d.o).map(i=>mucNgon(i,d)));
 // Mặt có khai báo viền thật: xóa đúng hình ngón bị cắt, chừa đúng hình ngón bên (ngón bên cũng cắt thì chỉ chừa phần còn lại).
 const vienCat=(it,d)=>{const nua=(x,a,b)=>{const L=Math.hypot(x.b[0]-x.a[0],x.b[1]-x.a[1]);return mep(x,a??-200/L,b??1+300/L,200,200)},id='ve-mat'+it.id,hinh=x=>`<path d="${x.vien}" transform="${x.bien}"/>`;let clip=`<clipPath id="${id}"><path d="${nua(d,mucNgon(it,d))}"/></clipPath>`;
  const ben=ds.filter(x=>x.o===d.o&&x.so!==d.so).map(x=>{const m=muc(x);if(m>1)return hinh(x);clip+=`<clipPath id="${id}-${x.so}"><path d="${nua(x,null,m)}"/></clipPath>`;return `<g clip-path="url(#${id}-${x.so})">${hinh(x)}</g>`}).join(''),trang=`<g fill="#fff" stroke="#fff" stroke-width="24" stroke-linejoin="round">${hinh(d)}</g>`;
  return `<defs>${clip}<mask id="${id}b" maskUnits="userSpaceOnUse" x="${d.o*W}" y="0" width="${W}" height="1080">${trang}<g fill="#000">${ben}</g></mask></defs><g clip-path="url(#${id})" pointer-events="none"><g mask="url(#${id}b)">${trang}<g fill="none" stroke="#22282a" stroke-width="5.5">${ben}</g></g></g>`};
 return cat.map(it=>{const d=ds.find(d=>d.so===it.ng&&d.o===oCua(it,n));if(d.vien)return vienCat(it,d);const t=mucNgon(it,d),L=Math.hypot(d.b[0]-d.a[0],d.b[1]-d.a[1]),vung=mep(d,t,1+(d.k*.63+10)/L,rongNgon(d,t)/2+11,d.k/2+14),
  ben=ds.filter(x=>x.o===d.o&&x.so!==d.so).map(x=>{const m=muc(x);return `<path d="${m>1?ngon(x.a,x.b,x.w,x.k):mep(x,0,m,x.w/2,rongNgon(x,m)/2)}"/>`}).join(''),id='ve-mat'+it.id;
  return `<defs><clipPath id="${id}"><path d="${vung}"/></clipPath><mask id="${id}b" maskUnits="userSpaceOnUse" x="${d.o*W}" y="0" width="${W}" height="1080"><rect x="${d.o*W}" width="${W}" height="1080" fill="#fff"/><g fill="#000">${ben}</g></mask></defs><g clip-path="url(#${id})" pointer-events="none"><g mask="url(#${id}b)"><path d="${vung}" fill="#fff"/><g fill="none" stroke="#22282a" stroke-width="10">${ben}</g></g></g>`}).join('')};
