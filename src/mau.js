// Mẫu: {kho:1, nen, ten, items}. Không bao giờ lưu bên phải/trái, để mỗi lần dùng phải chọn lại.
import {hopLe} from './hinh.js';
import {timNen} from './nen/index.js';
export const mauHopLe=m=>!!m&&m.kho===1&&typeof m.ten==='string'&&!!m.ten.trim()&&m.ten.length<=50&&!!timNen(m.nen)&&hopLe({side:null,id:1,items:m.items});
export const taoMau=(S,ten)=>({kho:1,nen:S.nen,ten:ten.trim().slice(0,50),items:S.items.map(({id,...o})=>structuredClone(o))});
export const docMau=chu=>{let m;try{m=JSON.parse(chu)}catch{return null}return mauHopLe(m)?{kho:1,nen:m.nen,ten:m.ten.trim(),items:m.items}:null};
export const tuMau=(nen,items)=>{let id=1;const ds=items.map(o=>({...structuredClone(o),id:id++}));return{nen,side:null,items:ds,id}};
