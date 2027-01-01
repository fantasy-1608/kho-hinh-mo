// Mẫu lưu theo bên phải. Dạng: {kho:1, nen, ten, items, o: các hình ghép nếu có}. Không bao giờ lưu bên phải/trái, để mỗi lần dùng phải chọn lại.
import {hopLe,doiBen} from './hinh.js';
import {timNen} from './nen/index.js';
import {tam} from './tam.js';
export const mauHopLe=m=>!!m&&m.kho===1&&typeof m.ten==='string'&&!!m.ten.trim()&&m.ten.length<=50&&!!timNen(m.nen)&&hopLe({side:null,id:1,items:m.items,o:m.o});
export const taoMau=(S,ten)=>({kho:1,nen:S.nen,ten:ten.trim().slice(0,50),...(S.o?{o:S.o}:{}),items:doiBen(tam(S),S,null).items.map(({id,...o})=>structuredClone(o))});
export const docMau=chu=>{let m;try{m=JSON.parse(chu)}catch{return null}return mauHopLe(m)?{kho:1,nen:m.nen,ten:m.ten.trim(),...(m.o?{o:m.o}:{}),items:m.items}:null};
export const tuMau=(nen,items,o)=>{let id=1;const ds=items.map(o=>({...structuredClone(o),id:id++}));return{nen,side:null,items:ds,id,...(o?{o:structuredClone(o)}:{})}};
// Trước đây mỗi mặt là một hình riêng (vd. cang-tay-sau). Chuyển mẫu cũ sang tấm hai mặt để khỏi mất.
const MAT2=['sau','mu'],CU=/^(canh-tay|cang-tay|dui|cang-chan)-(truoc|sau)$|^(ban-tay)-(long|mu)$|^(ban-chan)-(mu|gan)$/;
export const doiMaCu=m=>{const k=CU.exec(m?.nen);if(!k||!Array.isArray(m.items))return m;const vung=k[1]||k[3]||k[5],mat=k[2]||k[4]||k[6],d=(vung==='ban-chan'?mat==='gan':MAT2.includes(mat))?900:0;
 return{...m,nen:vung,items:m.items.map(o=>({...o,...(o.p?{p:o.p.map(([x,y])=>[x+d,y])}:{x:o.x+d}),...('x2'in o?{x2:o.x2+d}:{})}))}};
