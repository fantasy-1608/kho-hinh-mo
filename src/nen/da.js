// Đồ nghề chung cho các hình bên ngoài da: nét da, ngón, móng, mảnh vết thương mặc định.
import {TEN,moiThem} from '../manh-them.js';
import {r1} from '../khung.js';
import {NGUON} from './servier.js';
const VIEN='#22282a',DA='#fde9e0',NEP='#b08f7e';
// Khối da: viền ngoài, nền da, rồi lớp bóng dọc một cạnh cho có độ tròn. Mã lớp cắt tính từ nội dung nên hình giống nhau mới trùng mã.
const ma=t=>{let h=7;for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))>>>0;return h.toString(36)};
const khoi=ds=>{const p=ds.map(d=>`<path d="${d}"/>`).join(''),id='ve-da'+ma(p);
 return `<defs><clipPath id="${id}">${p}</clipPath></defs><g fill="${VIEN}" stroke="${VIEN}" stroke-width="10" stroke-linejoin="round">${p}</g><g clip-path="url(#${id})"><g fill="#f9cebc">${p}</g><g fill="#fbdacc" transform="translate(-9,-3)">${p}</g><g fill="${DA}" transform="translate(-20,-6)">${p}</g></g>`};
// Thu nhỏ, dời hoặc soi gương một nét vẽ (chỉ số đi theo cặp x,y).
const doi=(d,k,x,y,kx=k)=>d.replace(/(-?[\d.]+),(-?[\d.]+)/g,(_,a,b)=>`${r1(a*kx+x)},${r1(b*k+y)}`);
const bau=(x,y,a,b,w=4)=>net(`M${x-a},${y}C${x-a},${y-b*1.3} ${x+a},${y-b*1.3} ${x+a},${y}C${x+a},${y+b*1.3} ${x-a},${y+b*1.3} ${x-a},${y}`,w);
const net=(d,w=3.5,c=NEP)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const lat=s=>`<g transform="translate(900,0) scale(-1,1)">${s}</g>`;
// Ngón tay: thon từ gốc (a) tới đầu (b), bề rộng w1 -> w2.
const truc=([x,y],[x2,y2])=>{const L=Math.hypot(x2-x,y2-y);return{L,u:[(x2-x)/L,(y2-y)/L]}};
const diem=(a,b,t,o)=>{const{L,u}=truc(a,b);return[r1(a[0]+u[0]*L*t-u[1]*o),r1(a[1]+u[1]*L*t+u[0]*o)]};
const ngon=(a,b,w1,w2)=>{const p=(t,o)=>diem(a,b,t,o).join(),h=w1/2,k=w2/2,{L}=truc(a,b),e=k*1.25/L;
 return `M${p(0,-h)}C${p(.3,-h*.94)} ${p(.45,-(h+k)/2*1.04)} ${p(.62,-k*1.06)}S${p(1,-k*1.02)} ${p(1,-k*.9)}C${p(1+e,-k*.75)} ${p(1+e,k*.75)} ${p(1,k*.9)}S${p(.8,k*1.08)} ${p(.62,k*1.06)}C${p(.45,(h+k)/2*1.04)} ${p(.3,h*.94)} ${p(0,h)}Z`};
const ngang=(a,b,t,w,v=5)=>{const q=diem(a,b,t+v/truc(a,b).L,0);return `M${diem(a,b,t,-w/2)}Q${q} ${diem(a,b,t,w/2)}`};
const mong=(a,b,w)=>{const p=(t,o)=>diem(a,b,t,o).join(),{L}=truc(a,b),h=w/2,t0=1-34/L,t1=1+h*.75/L;return `<path d="M${p(t0,-h*.8)}Q${p(t0-12/L,0)} ${p(t0,h*.8)}L${p(t1-8/L,h*.85)}Q${p(t1+10/L,0)} ${p(t1-8/L,-h*.85)}Z" fill="#fffaf6" stroke="${NEP}" stroke-width="3.5" stroke-linejoin="round"/>`};
const mo=(y,cao)=>`<rect width="900" height="${y}" fill="#fff"/><rect y="${y-1}" width="900" height="${cao}" fill="url(#ve-mo)"/>`;
const day=(y=1000)=>`<rect y="${y}" width="900" height="${1081-y}" fill="url(#ve-day)"/>`;
const defs='<defs><linearGradient id="ve-day" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient><linearGradient id="ve-kia" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".72"/></linearGradient><linearGradient id="ve-mo" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="ve-ben" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>';

const DS=['rach','matda','loxuong','xat','bam','thung','cut','khau','drain','wire','khung','arrow','text','pen',...Object.keys(TEN)];
const the={nguon:'Tự vẽ bằng mã, không chép từ sách',nguoiDuyet:'',ngayDuyet:''};
// (x,y): chỗ mảnh rơi xuống khi chạm để thêm.
const moi=(x,y)=>({cut:{x,y:y-130,x2:x,y2:y+130,c:0},rach:{x:x-80,y:y-30,x2:x+80,y2:y+30,c:14},matda:{x,y,a:0,k:1},loxuong:{x,y,a:0,k:1},xat:{x,y,a:0,k:1},bam:{x,y,a:0,k:1},khau:{x,y:y-100,x2:x,y2:y+100,c:0},drain:{x:x+10,y:y+60,x2:x+260,y2:y+130},thung:{x,y,a:0,k:.8},wire:{x:x+60,y:y-90,x2:x-40,y2:y+90},khung:{x:x+170,y:y-200,x2:x+170,y2:y+200,d:170,ch:4},arrow:{x:820,y:y-120,x2:x+110,y2:y-30},text:{x:760,y:y+230,w:'Ghi chú'}});
// mat: [tên mặt, hình, nhãn hai bên]. Mặt trước nằm trái, mặt sau nằm phải.
const nen=(id,ten,mat,tam,{huong='',manh=DS,nhom='Bên ngoài',ben=ten,them={},chi}={})=>({id,ten,nhom,ben,huong,mat:mat.map(([ten,ve,nhan])=>({ten,ve,nhan})),defs,manh,moi:{...moi(...tam),...moiThem(...tam,chi),...them},the});
// Đánh dấu mặt dùng hình Servier: giấy phép bắt ghi nguồn, hinh.js in ở góc dưới của đúng mặt đó.
const servier=(n,ds=n.mat.map((_,i)=>i))=>{ds.forEach(i=>{n.mat[i].nguon=NGUON});n.the={...n.the,nguon:ds.length===n.mat.length?NGUON:`${n.the.nguon}; ${ds.map(i=>n.mat[i].ten.toLowerCase()).join(', ')}: ${NGUON}`};return n};
export {servier,khoi,net,doi,bau,day,lat,ngon,ngang,mong,mo,DS,nen};
