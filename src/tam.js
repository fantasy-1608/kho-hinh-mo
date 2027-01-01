// Tấm đang làm: một hoặc nhiều hình đặt cạnh nhau. S.o = [[mã hình nền, mặt số mấy], ...]; không có S.o thì là đủ các mặt của S.nen.
import {W} from './khung.js';
import {timNen} from './nen/index.js';
export const TOIDA=4;
export const cacO=S=>S.o||timNen(S.nen).mat.map((_,i)=>[S.nen,i]);
export const oHopLe=o=>o===undefined||Array.isArray(o)&&o.length>0&&o.length<=TOIDA&&o.every(q=>Array.isArray(q)&&!!timNen(q[0])?.mat[q[1]])&&new Set(o.map(String)).size===o.length;
const nho=new Map();
// Trả về đúng dạng một hình nền, để phần vẽ không cần biết là hình ghép.
export const tam=S=>{const o=cacO(S),khoa=o.join('|');if(nho.has(khoa))return nho.get(khoa);
 const goc=o.map(q=>timNen(q[0])),dau=goc[0],rieng=[...new Set(goc)];let t;
 if(rieng.length===1&&o.length===dau.mat.length&&o.every((q,i)=>q[1]===i))t=dau;
 else{const ben=rieng.find(n=>n.ben),duyet=rieng.every(n=>n.the.nguoiDuyet&&n.the.ngayDuyet);
  const mot=o.filter(q=>q[0]===dau.id);
  t={...dau,ten:mot.length===1&&dau.mat[mot[0][1]].rieng||dau.ten,ghep:true,ben:ben?ben.ben:null,benDau:dau.ben,defs:[...new Set(rieng.map(n=>n.defs))].join(''),manh:[...new Set(rieng.flatMap(n=>n.manh))],the:duyet?dau.the:{nguon:dau.the.nguon,nguoiDuyet:'',ngayDuyet:''},
   mat:o.map(([,i],j)=>({...goc[j].mat[i],goc:goc[j],lat:!!goc[j].ben,...(goc[j]===dau?{}:{them:true})}))}}
 nho.set(khoa,t);return t};
export const gocCua=(t,i)=>t.mat[i].goc||t;
export const tenO=(n,i)=>n.mat.length>1?`${n.ten}, ${n.mat[i].ten.toLowerCase()}`:n.ten;
// Ô mà mảnh đang nằm, tính theo điểm giữa.
const giua=it=>it.p?it.p.reduce((s,q)=>s+q[0],0)/it.p.length:'x2'in it?(it.x+it.x2)/2:it.x;
export const oCua=(it,so)=>Math.max(0,Math.min(so-1,Math.floor(giua(it)/W)));
export const themO=(S,q)=>({...S,o:[...cacO(S),q]});
// Bỏ một hình thì bỏ luôn các mảnh đặt trên nó, mảnh ở các hình sau dồn sang trái.
export const boO=(S,i)=>{const o=cacO(S);if(o.length<2)return S;const con=o.filter((_,j)=>j!==i);
 return{...S,o:con,nen:con[0][0],items:S.items.filter(it=>oCua(it,o.length)!==i).map(it=>{if(oCua(it,o.length)<i)return it;const c=structuredClone(it);if(c.p)c.p=c.p.map(([x,y])=>[x-W,y]);else{c.x-=W;if('x2'in c)c.x2-=W}return c})}};
