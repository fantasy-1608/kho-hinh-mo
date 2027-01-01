// Sọ: nhìn từ trên (đường giữa, không chọn bên) và nhìn nghiêng (có bên, vẽ theo bên phải: mặt hướng sang phải hình).
// Nhìn từ trên xuống, trán ở phía trên hình: bên phải người bệnh nằm bên phải hình, NGƯỢC với phim CT cắt ngang.
import {bone,soft,defs} from './xuong.js';
import {smooth,r1} from '../khung.js';
// Khớp sọ: đường răng cưa đi qua các điểm.
const khop=(p,b=5)=>{let d='';for(let i=0;i<p.length-1;i++){const[a,c]=[p[i],p[i+1]],L=Math.hypot(c[0]-a[0],c[1]-a[1]),n=Math.max(2,Math.round(L/13)),nx=-(c[1]-a[1])/L,ny=(c[0]-a[0])/L;for(let j=0;j<n;j++){const t=j/n,o=(j%2?1:-1)*b;d+=(d?'L':'M')+r1(a[0]+(c[0]-a[0])*t+nx*o)+','+r1(a[1]+(c[1]-a[1])*t+ny*o)}}return `<path d="${d}L${p.at(-1)}" fill="none" stroke="#6c736e" stroke-width="3" stroke-linejoin="round"/>`};
const tron=(a,b,c,n=10)=>Array.from({length:n+1},(_,i)=>{const t=i/n,s=1-t;return[r1(s*s*a[0]+2*s*t*b[0]+t*t*c[0]),r1(s*s*a[1]+2*s*t*b[1]+t*t*c[1])]});
const doi=p=>[...p,...[...p].reverse().filter(([x])=>x!==450).map(([x,y])=>[900-x,y])];

const tren=bone(doi([[450,150],[474,158],[484,190],[470,214],[450,216]]))
 +bone([[640,300],[694,330],[716,420],[704,510],[672,540],[664,440]])+bone([[260,300],[206,330],[184,420],[196,510],[228,540],[236,440]])
 +bone(doi([[450,184],[540,192],[620,232],[670,310],[700,430],[728,570],[730,700],[690,830],[610,930],[520,978],[450,990]]))
 +khop(tron([218,452],[450,400],[682,452],14))+khop([[450,426],[450,600],[450,780],[450,872]])+khop([[450,872],[530,894],[618,922]])+khop([[450,872],[370,894],[282,922]])
 +soft('M500,222 C560,232 600,262 628,310')+soft('M400,222 C340,232 300,262 272,310')+soft('M650,560 C664,640 656,740 620,820')+soft('M250,560 C236,640 244,740 280,820');

const ben=bone([[470,706],[498,692],[512,724],[530,764],[554,742],[576,690],[598,700],[596,780],[630,806],[700,806],[772,800],[794,836],[786,884],[738,902],[640,896],[544,876],[492,826],[474,764]])
 +bone([[742,520],[754,478],[746,400],[704,286],[606,194],[470,152],[330,172],[212,250],[142,366],[128,486],[152,594],[196,664],[270,708],[340,722],[390,704],[480,694],[560,690],[640,650],[700,590]])
 +bone([[346,664],[388,640],[424,650],[428,700],[406,752],[382,766],[358,730]])
 +bone([[700,560],[738,520],[758,540],[776,576],[794,604],[772,620],[764,656],[780,690],[784,734],[768,756],[700,766],[632,760],[612,716],[624,660],[660,620]])
 +`<path d="${smooth([[770,620],[758,636],[752,668],[768,686],[778,676],[772,650]])}" fill="#eef3f1" stroke="#22282a" stroke-width="4"/>`
 +`<path d="${smooth([[670,520],[712,512],[732,544],[722,592],[688,612],[654,590],[646,552]])}" fill="#eef3f1" stroke="#22282a" stroke-width="5"/>`
 +bone([[448,654],[520,646],[592,634],[634,596],[656,594],[690,622],[706,650],[692,690],[650,702],[606,676],[530,676],[450,680]])
 +Array.from({length:7},(_,i)=>`<path d="${smooth([[636+i*20,760],[652+i*20,760],[653+i*20,778],[644+i*20,784],[635+i*20,778]])}${smooth([[638+i*20,806],[652+i*20,806],[653+i*20,792],[645+i*20,786],[637+i*20,792]])}" fill="#fff" stroke="#22282a" stroke-width="2.5"/>`).join('')
 +'<ellipse cx="436" cy="672" rx="11" ry="13" fill="#4a5458" stroke="#22282a" stroke-width="3"/>'
 +khop(tron([548,172],[556,350],[604,512],12))+khop([[604,512],[562,502]])+khop(tron([562,502],[420,390],[338,640],12),4)+khop(tron([174,304],[240,500],[338,640],10))
 +soft('M604,512 C620,548 618,590 600,630')+soft('M604,512 C630,508 648,514 660,524')+soft('M690,430 C600,300 360,280 262,470');

const MANH=['rach','bam','fx','frag','rachso','cut','khoan','napso','mautu','khau','muiroi','ghim','drain','danbinh','arrow','text','pen'];
const moi=(x,y,them)=>{const b={x,y,a:0,k:1};return{rach:{x:x-60,y,x2:x+60,y2:y-10,c:8},bam:b,fx:{x:x-90,y:y+20,x2:x+90,y2:y-20},frag:b,rachso:{...b,kg:0},cut:{x,y:y-130,x2:x,y2:y+130,c:0},khoan:b,napso:{...b,kg:0},mautu:{...b,kg:0},khau:{x,y:y-110,x2:x,y2:y+110,c:0},muiroi:{x,y:y-110,x2:x,y2:y+110,c:0},ghim:{x,y:y-110,x2:x,y2:y+110,c:0},
 drain:{x,y,x2:x-280,y2:y+130},danbinh:{x,y:y+30,x2:x-220,y2:y+190,c:30},arrow:{x:810,y:y-200,x2:x+120,y2:y-60},text:{x:790,y:y+300,w:'Ghi chú'},...them}};
const the={nguon:'Tự vẽ bằng mã, không chép từ sách'};
export default [
 {id:'so-tren',ten:'Sọ nhìn trên',ben:null,huong:'',mat:[{ten:'Nhìn từ trên xuống, trán ở phía trên hình',ve:tren,nhan:[[100,600,'Trái'],[812,600,'Phải'],[450,134,'Trước'],[450,1034,'Sau']]}],defs,phong:[195,270,510,612],manh:MANH,
  moi:moi(450,600,{rachso:{x:450,y:520,a:0,k:1.5,kg:2},drain:{x:450,y:760,x2:470,y2:1040}}),the},   // đặt sẵn ở đường giữa, để bác sĩ tự kéo sang bên cần
 {id:'so-ben',ten:'Sọ nhìn nghiêng',ben:'Sọ, bên',huong:'',mat:[{ten:'Nhìn nghiêng',ve:ben,nhan:[[846,440,'Trước'],[66,440,'Sau']]}],defs,phong:[200,190,510,612],manh:MANH,
  moi:moi(430,420,{rachso:{x:440,y:430,a:0,k:1.7,kg:0},napso:{x:450,y:410,a:0,k:1.3,kg:0}}),the,chu:'Sọ, bên'}
];
