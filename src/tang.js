// Chọn tầng cột sống: mặt hình có `tang` thì vít chân cung, lồng, vùng cắt bản sống, khung đánh dấu nhảy đúng chỗ của đốt đã chọn.
import {W} from './khung.js';
import {oCua} from './tam.js';
const KHE={vitcung:'cuong',vitcungng:'ngang',long:'dia',bansong:'sau',tang:'than'};
// Mọi chỗ đặt được của mảnh này trên hình nó đang nằm, đúng chỗ nhìn thấy (đã lật theo bên).
export const cacKhe=(it,nen,S)=>{const o=oCua(it,nen.mat.length),m=nen.mat[o],k=KHE[it.t];if(!k||!m.tang)return[];const l=S.side==='T'&&(m.lat??!!nen.ben);
 return m.tang.flatMap(d=>(d[k]||[]).map(([x,y,a=0])=>({ten:k==='dia'?d.tenDia:d.ten,x:(l?W-x:x)+o*W,y,a:l?-a:a})))};
const xa=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const gan=(it,ds)=>ds.reduce((a,b)=>xa(it,b)<xa(it,a)?b:a);
const vao=(it,k)=>{it.x=k.x;it.y=k.y;it.a=k.a;return it};
export const coTang=(it,nen,S)=>cacKhe(it,nen,S).length>0;
export const cacTang=(it,nen,S)=>[...new Set(cacKhe(it,nen,S).map(k=>k.ten))];
// Đang ở đúng tầng nào; đã kéo lệch ra ngoài thì trả về rỗng.
export const tangCua=(it,nen,S)=>{const ds=cacKhe(it,nen,S);if(!ds.length)return '';const k=gan(it,ds);return xa(it,k)<26?k.ten:''};
// Sang tầng khác thì giữ nguyên bên phải/trái của vít.
export const sangTang=(it,nen,S,ten)=>{const ds=cacKhe(it,nen,S).filter(k=>k.ten===ten);return ds.length?vao(it,ds.reduce((a,b)=>Math.abs(it.x-b.x)<Math.abs(it.x-a.x)?b:a)):it};
// Thêm mới hoặc nhân đôi: chỗ trống kế tiếp (bên kia cùng đốt trước, rồi xuống đốt dưới).
export const choTrong=(it,nen,S)=>{const ds=cacKhe(it,nen,S);if(!ds.length)return it;const i=ds.indexOf(gan(it,ds)),t=ds[i].ten,sau=[...ds.filter(k=>k.ten===t),...ds.slice(i).filter(k=>k.ten!==t),...ds.slice(0,i).filter(k=>k.ten!==t)],day=k=>S.items.some(x=>x!==it&&x.t===it.t&&xa(x,k)<12);
 const dau=day(ds[i])?sau.find(k=>!day(k)):ds[i];return dau?vao(it,dau):it};
// Hình nhìn sau: thanh dọc thứ hai tự nằm đối xứng sang bên kia.
export const thanhKe=(it,nen,S)=>{const o=oCua(it,nen.mat.length);if(it.t!=='thanh'||!nen.mat[o].tang?.some(d=>d.cuong))return false;const trai=i=>i.x<(o+.5)*W,ds=S.items.filter(i=>i!==it&&i.t==='thanh'&&oCua(i,nen.mat.length)===o);
 if(!ds.some(i=>trai(i)===trai(it))||ds.some(i=>trai(i)!==trai(it)))return false;const f=x=>(2*o+1)*W-x;it.x=f(it.x);it.x2=f(it.x2);it.c=-(it.c||0);return true};
