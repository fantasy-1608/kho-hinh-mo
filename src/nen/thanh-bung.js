// Thành bụng trước, người bệnh nằm ngửa, nhìn từ trước. Bên phải người bệnh nằm bên trái hình.
const nua='C178,210 232,330 240,440 C246,540 196,620 184,730 C176,830 184,960 196,1100';
const than=`M176,90 ${nua} L704,1100 C716,960 724,830 716,730 C704,620 654,540 660,440 C668,330 722,210 724,90 Z`;
const soft=(d,w=3)=>`<path d="${d}" fill="none" stroke="#8b918c" stroke-width="${w}" stroke-linecap="round"/>`;
const doi=f=>f+`<g transform="translate(900,0) scale(-1,1)">${f}</g>`;
const ve=`<path d="${than}" fill="url(#ve-da)"/><path d="M176,90 ${nua}M724,90 C722,210 668,330 660,440 C654,540 704,620 716,730 C724,830 716,960 704,1100" fill="none" stroke="#22282a" stroke-width="5" stroke-linecap="round"/>`
 +doi(soft('M436,232 C400,262 330,330 262,428',4)+soft('M362,330 C338,460 346,700 402,880')+soft('M214,690 C226,676 246,676 258,692',5)+soft('M232,742 C276,806 336,862 398,900',4))
 +soft('M450,214 C440,226 440,242 450,254 C460,242 460,226 450,214',3)+soft('M450,270 V520')+soft('M450,606 V880')
 +soft('M404,912 C430,930 470,930 496,912',4)+soft('M450,990 V1100',5)+soft('M384,1000 C410,990 430,985 450,990 C470,985 490,990 516,1000')
 +'<ellipse cx="450" cy="562" rx="17" ry="22" fill="#e6d3c4" stroke="#22282a" stroke-width="4"/><path d="M441,556Q450,548 459,556" fill="none" stroke="#22282a" stroke-width="3"/>'
 +'<rect y="85" width="900" height="70" fill="url(#ve-mo)"/><rect y="0" width="900" height="86" fill="#fff"/>';
const defs='<defs><linearGradient id="ve-da" x1="0" x2="1"><stop offset="0" stop-color="#efe3d8"/><stop offset=".3" stop-color="#fffdfa"/><stop offset=".7" stop-color="#fffdfa"/><stop offset="1" stop-color="#efe3d8"/></linearGradient><linearGradient id="ve-mo" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>';
const tr=(x,y,mm)=>({t:'trocar',x,y,a:0,k:1,mm}),cut=(x,y,x2,y2)=>({t:'cut',x,y,x2,y2});
export default {
 id:'thanh-bung', ten:'Thành bụng trước', nhom:'Thành bụng, bẹn', ben:null, huong:'Nhìn từ trước',
 ve, defs, phong:[195,400,510,612],
 manh:['trocar','cut','khau','drain','hmnt','arrow','text','pen'],
 moi:{trocar:{x:450,y:500,a:0,k:1,mm:10},cut:{x:450,y:620,x2:450,y2:850},khau:{x:450,y:300,x2:450,y2:500},drain:{x:330,y:700,x2:130,y2:790},hmnt:{x:330,y:640,a:0,k:1},arrow:{x:800,y:420,x2:690,y2:500},text:{x:760,y:640,w:'Ghi chú'}},
 nhan:[[92,600,'Phải'],[808,600,'Trái']],
 mau:[
  {id:'nsrt',ten:'Nội soi ruột thừa',items:[tr(450,510,10),tr(450,840,5),tr(590,720,5)]},
  {id:'nstm',ten:'Nội soi túi mật',items:[tr(450,620,10),tr(450,310,10),tr(330,420,5),tr(262,500,5)]},
  {id:'giua',ten:'Đường giữa dưới rốn',items:[cut(450,606,450,870)]},
  {id:'mcb',ten:'Đường mổ ruột thừa',items:[cut(276,716,352,786)]},
  {id:'none',ten:'Để trống',items:[]}],
 the:{nguon:'Tự vẽ bằng mã, không chép từ sách',nguoiDuyet:'',ngayDuyet:''}
};
