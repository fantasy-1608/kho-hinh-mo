// Hình bên ngoài da của chi trên: bàn tay, cẳng tay, cánh tay, mỗi vùng hai mặt. Tất cả vẽ theo bên phải.
// Mặt sau dùng lại đường viền của mặt trước, lật ngang rồi vẽ chi tiết riêng.
import {smooth,r1} from '../khung.js';
const VIEN='#22282a',DA='#fbeee4',NEP='#b08f7e';
const khoi=ds=>`<g fill="${VIEN}" stroke="${VIEN}" stroke-width="10" stroke-linejoin="round">${ds.map(d=>`<path d="${d}"/>`).join('')}</g><g fill="${DA}">${ds.map(d=>`<path d="${d}"/>`).join('')}</g>`;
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
const defs='<defs><linearGradient id="ve-mo" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><linearGradient id="ve-ben" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff"/></linearGradient></defs>';

/* ---------- Bàn tay, ngón hướng lên ---------- */
const NG=[[[566,612],[616,236],82,62],[[488,560],[498,184],84,64],[[404,570],[382,226],80,60],[[338,650],[280,352],74,52]];
const CAI=[null,[[672,736],[772,558]]];
const MOCAI=smooth([[480,800],[520,930],[566,944],[610,896],[660,838],[706,780],[746,706],[784,626],[808,560],[796,524],[766,514],[738,534],[714,592],[680,652],[640,694],[596,690],[520,700]]);
const GAN=smooth([[296,620],[292,710],[306,800],[334,890],[350,970],[344,1120],[556,1120],[552,970],[576,890],[612,800],[622,710],[612,610],[580,566],[490,548],[400,556],[326,586]]);
const tay=khoi([GAN,MOCAI,...NG.map(n=>ngon(...n))]);
const ngonLong=NG.map(([a,b,w,k])=>[[.17,w*.72],[.52,k*.8],[.8,k*.74]].map(([t,r])=>net(ngang(a,b,t,r))).join('')).join('')+net(ngang(...CAI[1].slice(0,2),.55,58))+net(ngang(...CAI[1].slice(0,2),.1,70));
const tayLong=tay+ngonLong+net('M606,668 C540,676 482,740 470,896',4.5)+net('M604,660 C520,668 420,730 326,776',4.5)+net('M304,706 C392,690 470,664 510,606',4.5)+net('M356,938 Q452,956 548,938')+net('M358,958 Q452,976 546,958');
const ngonMu=NG.map(([a,b,w,k])=>[[.5,k*.55],[.54,k*.62],[.58,k*.5],[.79,k*.5],[.82,k*.5]].map(([t,r])=>net(ngang(a,b,t,r,-4),3)).join('')+mong(a,b,k*.72)).join('')+net(ngang(CAI[1][0],CAI[1][1],.52,46,-4),3)+net(ngang(CAI[1][0],CAI[1][1],.58,42,-4),3)+mong(CAI[1][0],CAI[1][1],50);
const tayMu=lat(tay+ngonMu+NG.map(([a])=>net(`M${a[0]-20},${a[1]+38}Q${a[0]},${a[1]+22} ${a[0]+20},${a[1]+38}`)).join('')
 +net('M566,650 C548,740 510,830 482,920',3,'#d9bfb0')+net('M486,640 C484,740 474,830 464,920',3,'#d9bfb0')+net('M406,644 C414,740 430,830 446,920',3,'#d9bfb0')+net('M340,670 C360,760 400,840 428,920',3,'#d9bfb0')+net('M362,948 C350,966 354,990 372,1000'));

/* ---------- Cẳng tay, bàn tay ở trên ---------- */
const CANG=smooth([[318,40],[322,140],[356,240],[366,330],[348,460],[314,600],[292,740],[302,860],[326,950],[322,1040],[316,1260],[592,1260],[592,1040],[606,950],[626,850],[620,740],[592,600],[560,460],[542,330],[552,240],[596,140],[604,40]]);
const cang=khoi([CANG,smooth([[470,250],[520,330],[552,322],[592,272],[652,196],[712,110],[744,30],[650,30],[606,110],[560,150]])]);
const cangLong=cang+net('M366,292 Q454,310 542,292')+net('M368,312 Q454,330 541,312')+net('M462,340 C464,400 462,450 458,510')+net('M490,340 C494,400 496,450 498,510')+net('M330,944 Q462,990 602,934',4.5)+net('M486,962 C484,1010 478,1050 470,1076')+net('M520,640 C536,740 530,840 506,920',3,'#d9bfb0')+net('M476,230 C440,200 424,150 420,110',4)+mo(96,80);
const cangMu=lat(cang+net('M372,300 C388,284 412,294 410,320 C408,344 384,350 370,338',4)+net('M470,340 C480,440 500,520 520,600',3,'#d9bfb0')+net('M430,400 C410,520 390,660 384,800',3,'#d9bfb0')+net('M404,930 C420,904 470,904 484,934 C496,966 470,1000 444,1000 C418,1000 394,966 404,930',4)+net('M380,1040 Q446,1064 510,1040')+mo(96,80));

/* ---------- Cánh tay, vai ở trên ---------- */
const CANH='M920,170 C800,164 660,158 560,172 C430,190 334,262 308,384 C292,470 322,560 330,660 C336,760 326,850 318,930 C312,990 312,1050 316,1130 L562,1130 C574,1040 584,980 580,920 C574,840 590,760 596,680 C602,600 610,548 634,512 C668,480 700,530 712,610 C724,700 728,900 726,1130 L920,1130 Z';
const ria='<rect x="760" y="120" width="141" height="970" fill="url(#ve-ben)"/>';
const canh=khoi([CANH]);
const canhTruoc=canh+net('M880,236 C790,214 700,244 600,214',4.5)+net('M652,252 C610,330 560,420 486,520',4)+net('M634,512 C690,462 760,452 850,474',4.5)+net('M396,580 C386,670 398,770 432,850')+net('M560,600 C556,700 546,780 528,856')+net('M326,918 Q452,962 576,908',4.5)+net('M470,900 C474,930 470,960 462,990')+ria;
const canhSau=lat(canh+net('M860,330 C770,286 680,262 590,232',4.5)+net('M590,236 C560,340 520,440 430,540',4)+net('M634,512 C680,486 740,500 800,540',4)+net('M452,540 C446,640 448,720 456,790')+net('M400,600 C392,690 404,760 430,820',3,'#d9bfb0')+net('M530,600 C532,690 516,760 490,820',3,'#d9bfb0')+net('M416,930 C430,900 480,900 494,932 C504,966 480,996 456,996 C430,996 406,966 416,930',4)+net('M396,1030 Q456,1052 516,1030')+ria);

const DS=['cut','rach','matda','loxuong','xat','bam','khau','drain','thung','arrow','text','pen'];
const L=(t,x,y,x2,y2,c=0)=>({t,x,y,x2,y2,c}),B=(t,x,y,k=1,a=0)=>({t,x,y,a,k}),dl=(x,y,x2,y2)=>({t:'drain',x,y,x2,y2});
const moi=(x,y)=>({cut:{x,y:y-130,x2:x,y2:y+130,c:0},rach:{x:x-80,y:y-30,x2:x+80,y2:y+30,c:14},matda:{x,y,a:0,k:1},loxuong:{x,y,a:0,k:1},xat:{x,y,a:0,k:1},bam:{x,y,a:0,k:1},khau:{x,y:y-100,x2:x,y2:y+100,c:0},drain:{x:x+10,y:y+60,x2:x+260,y2:y+130},thung:{x,y,a:0,k:.8},arrow:{x:820,y:y-120,x2:x+110,y2:y-30},text:{x:780,y:y+230,w:'Ghi chú'}});
const nen=(id,ten,ben,huong,ve,tam,nhan,mau)=>({id,ten,nhom:'Bên ngoài',ben,huong,ve,defs,manh:DS,moi:moi(...tam),phong:[Math.max(0,Math.min(390,tam[0]-255)),Math.min(468,tam[1]-306),510,612],nhan,
 mau:[...mau.map(([i,t,items])=>({id:i,ten:t,items})),{id:'none',ten:'Để trống',items:[]}],the:{nguon:'Tự vẽ bằng mã, không chép từ sách',nguoiDuyet:'',ngayDuyet:''}});

export default [
 nen('canh-tay-truoc','Cánh tay, mặt trước','Cánh tay','Nhìn từ trước, vai ở trên',canhTruoc,[450,680],[[190,700,'Ngoài'],[654,860,'Trong']],[
  ['delta','Đường delta ngực',[L('cut',648,262,476,520,-10)]],
  ['truocngoai','Đường trước ngoài',[L('cut',392,560,424,850,12)]],
  ['vt','Vết rách',[L('rach',400,640,530,690,16)]]]),
 nen('canh-tay-sau','Cánh tay, mặt sau','Cánh tay','Nhìn từ sau, vai ở trên',canhSau,[450,680],[[710,700,'Ngoài'],[246,860,'Trong']],[
  ['giua','Đường mổ phía sau',[L('cut',446,520,444,880)]],
  ['dl','Khâu và dẫn lưu',[L('khau',446,520,444,860),dl(470,840,700,930)]]]),
 nen('cang-tay-truoc','Cẳng tay, mặt lòng','Cẳng tay','Nhìn từ mặt lòng, bàn tay ở trên',cangLong,[456,640],[[720,700,'Quay'],[200,700,'Trụ']],[
  ['henry','Đường mổ phía trước',[L('cut',508,336,530,900,-16)]],
  ['rach','Vết rách',[L('rach',380,560,540,600,18)]],
  ['dl','Khâu và dẫn lưu',[L('khau',500,420,520,780,-10),dl(530,760,740,850)]]]),
 nen('cang-tay-sau','Cẳng tay, mặt mu','Cẳng tay','Nhìn từ mặt mu, bàn tay ở trên',cangMu,[450,640],[[180,700,'Quay'],[710,700,'Trụ']],[
  ['tru','Đường mổ xương trụ',[L('cut',520,370,500,890,-34)]],
  ['mat','Mất da',[B('matda',440,620,1.2,10)]]]),
 nen('ban-tay-long','Bàn tay, mặt lòng','Bàn tay','Nhìn từ mặt lòng',tayLong,[460,760],[[720,1000,'Quay'],[200,1000,'Trụ']],[
  ['oct','Đường mổ ống cổ tay',[L('cut',446,800,450,926,8)]],
  ['rach','Rách lòng bàn tay',[L('rach',370,720,540,760,14)]],
  ['ngon','Vết rách ngón',[L('rach',462,420,530,400,6)]]]),
 nen('ban-tay-mu','Bàn tay, mặt mu','Bàn tay','Nhìn từ mặt mu',tayMu,[440,760],[[180,1000,'Quay'],[700,1000,'Trụ']],[
  ['mat','Mất da mu tay',[B('matda',440,760,1.1)]],
  ['rach','Rách mu tay',[L('rach',360,700,520,750,-14)]]])
];
