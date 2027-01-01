// Hồi manh tràng và ruột thừa, nhìn từ trước. Bên phải người bệnh nằm bên trái hình.
import {smooth} from '../khung.js';
const ong=(d,w,f)=>`<path d="${d}" fill="none" stroke="#22282a" stroke-width="${w+10}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`;
const soft=(d,w=3,c='#a58f86')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const dai=smooth([[226,60],[196,120],[204,190],[224,222],[190,262],[184,336],[218,388],[178,432],[168,520],[200,584],[166,640],[184,742],[258,806],[352,806],[424,752],[446,672],[424,612],[452,548],[448,470],[414,420],[440,366],[436,286],[404,236],[428,186],[424,110],[400,60]]);
const ve=`<path d="M420,560 C520,580 640,560 716,540 C736,700 700,860 640,934 C590,880 470,800 392,760 Z" fill="#fbefc9" stroke="#b9a66a" stroke-width="4" stroke-linejoin="round"/>`
 +soft('M716,560 C700,650 610,716 530,722',6,'#b3261e')+soft('M618,710 C622,770 632,820 630,880',4,'#b3261e')+soft('M572,720 C566,770 566,800 560,838',4,'#b3261e')+soft('M530,722 C506,742 496,760 492,786',4,'#b3261e')
 +ong('M960,470 C840,430 760,500 690,530 C600,568 520,548 410,540',104,'#fbeee6')
 +soft('M640,496 C650,520 656,540 650,562')+soft('M736,452 C752,474 760,498 756,520')+soft('M836,412 C846,436 850,460 846,484')
 +ong('M380,742 C440,800 540,830 596,884 C626,914 650,930 676,930',44,'#f3cfc4')
 +`<path d="${dai}" fill="#f8e2da" stroke="#22282a" stroke-width="5" stroke-linejoin="round"/>`
 +soft('M308,60 C298,240 318,420 306,600 C302,690 330,730 380,748',13,'#eec3b6')
 +soft('M224,222 C250,238 270,238 288,230')+soft('M404,236 C384,246 356,244 334,234')+soft('M218,388 C244,402 268,402 290,392')+soft('M414,420 C388,426 360,420 336,410')+soft('M200,584 C232,600 262,600 290,588')+soft('M424,612 C398,620 360,616 328,604')
 +soft('M436,492 C418,512 418,566 438,588',6,'#22282a')
 +'<rect width="900" height="96" fill="#fff"/><rect y="95" width="900" height="60" fill="url(#ve-mo)"/>';
const defs='<defs><linearGradient id="ve-mo" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>';
const clip=(x,y,a)=>({t:'clip',x,y,a,k:1}),cat={t:'cut',x:508,y:766,x2:470,y2:856};
export default {
 id:'hoi-manh-trang', ten:'Manh tràng, ruột thừa', nhom:'Trong ổ bụng', ben:null, huong:'Nhìn từ trước',
 ve, defs, phong:[270,440,510,612],
 manh:['thung','clip','khau','cut','drain','arrow','text','pen'],
 moi:{thung:{x:560,y:852,a:0,k:1},clip:{x:452,y:794,a:30,k:1},khau:{x:220,y:700,x2:380,y2:700},cut:{x:508,y:766,x2:470,y2:856},drain:{x:300,y:870,x2:90,y2:960},arrow:{x:800,y:800,x2:690,y2:900},text:{x:760,y:780,w:'Ghi chú'}},
 nhan:[[92,600,'Phải'],[820,640,'Trái']],
 mau:[
  {id:'cat',ten:'Cắt ruột thừa',items:[clip(436,782,35),clip(464,798,32),cat]},
  {id:'thung',ten:'Ruột thừa thủng',items:[{t:'thung',x:588,y:876,a:0,k:1}]},
  {id:'none',ten:'Để trống',items:[]}],
 the:{nguon:'Tự vẽ bằng mã, không chép từ sách',nguoiDuyet:'',ngayDuyet:''}
};
