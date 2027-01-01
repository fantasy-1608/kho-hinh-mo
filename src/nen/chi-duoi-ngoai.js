// Hình bên ngoài da của chi dưới: đùi, gối, cẳng chân, bàn chân, mỗi vùng một tấm hai mặt và hai tấm nhìn từ ngoài, nhìn từ trong. Tất cả vẽ theo bên phải.
// Nét vẽ của Servier (servier.js), ở đây chỉ đặt chỗ. Đùi, gối, cẳng chân dùng chung một hình cả chân, khác độ phóng.
import {smooth} from '../khung.js';
import {dat,chanTruoc,chanSau,chanBen,chanTrong,muChan,ganChan} from './servier.js';
import {net,day,mo,nen,servier} from './da.js';

// Chân trước vẽ theo bên trái nên lật ngang. Nếp bẹn ở tấm đùi là nét vẽ thêm.
// Hai mặt cùng tâm và cùng bề ngang tại chỗ mảnh rơi xuống, để mỏm cụt, băng mặc định khớp cả hai.
const chan=(ky,[kt,xt,yt],[ks,xs,ys],vien)=>[dat(chanTruoc,-kt,ky,xt,yt)+vien,dat(chanSau,ks,ky,xs,ys)+vien];
const dui=chan(3.4,[3.4,615,70],[3.4,230,50],mo(96,40)+day(1010));
dui[0]+=net('M305,112 C400,150 500,230 552,318',4);
const goi=chan(2.35,[2.9,572,-237],[2.65,297,-240],mo(96,50));
const cang=chan(3.26,[3.9,610,-698],[3.4,256,-710],mo(70,26));

/* ---------- Bàn chân, ngón hướng lên. Mu chân phải: ngón cái bên trái hình; gan chân phải: ngón cái bên phải ---------- */
const mu=dat(muChan,-1.85,-1.85,615,1145),gan=dat(ganChan,2.5,2.5,-355,-153);
// vien: viền thật của ngón 1-5. Ngón chân sát nhau nên cắt một ngón phải chừa đúng viền ngón bên.
// Trục ngón 1-5 và bề ngang bàn theo mức của từng mặt, để mảnh tự ôm (om.js). Đổi chỗ đặt hình thì phải đo lại.
const MU={vien:[[[278,305],[282,235],[289,160],[295,135],[312,118],[332,116],[355,118],[370,132],[380,155],[382,190],[384,225],[389,255],[392,290],[393,305]],
  [[393,305],[392,245],[383,215],[381,180],[383,160],[395,142],[415,137],[438,142],[450,165],[448,190],[442,215],[444,260],[446,305]],
  [[448,320],[444,280],[442,235],[444,205],[450,175],[468,170],[485,176],[498,192],[500,220],[498,270],[498,330]],
  [[498,330],[497,270],[500,220],[518,218],[538,228],[552,250],[558,275],[555,310],[548,350],[546,365]],
  [[546,380],[548,355],[555,315],[558,276],[570,271],[585,279],[594,298],[600,330],[608,370],[610,390]]].map(smooth),
 ngon:[[[336,310],[335,173],110,90],[[420,310],[415,180],58,66],[[472,325],[470,208],54,58],[[523,370],[525,252],54,56],[[578,400],[572,302],60,46]],
 than:{dau:540,het:[278,612],muc:[[320,279,598],[380,280,608],[470,295,608],[570,312,590],[670,321,570],[770,316,552],[820,306,544],[920,323,542],[970,325,533],[1060,322,545]]}};
const GAN={vien:[[[530,220],[523,200],[520,165],[522,135],[540,124],[568,122],[600,132],[620,158],[634,188],[628,220],[624,260],[590,270],[530,260]],
  [[465,210],[464,165],[461,140],[451,122],[465,114],[488,108],[510,116],[520,135],[520,170],[523,201],[525,220],[490,230],[465,225]],
  [[406,230],[415,205],[419,182],[412,165],[402,150],[410,135],[425,122],[445,118],[458,128],[464,150],[465,180],[465,215],[455,235],[410,245]],
  [[339,212],[342,188],[355,165],[372,153],[392,152],[410,160],[418,182],[414,205],[406,230],[402,250],[370,260],[360,235],[345,218]],
  [[282,320],[286,290],[286,262],[302,238],[320,222],[338,216],[355,225],[364,249],[365,280],[320,315]]].map(smooth),
 ngon:[[[578,280],[575,185],106,108],[[493,245],[487,145],60,66],[[438,255],[438,158],60,62],[[395,280],[382,195],62,70],[[340,320],[328,258],62,66]],
 than:{dau:540,het:[262,645],muc:[[320,285,630],[360,265,645],[430,262,615],[530,288,595],[630,290,582],[730,320,574],[830,338,578],[880,340,583],[930,350,575],[980,370,550],[1070,305,570]]}};
const banChan=nen('ban-chan','Bàn chân',[['Mặt mu',mu,[[180,760,'Trong'],[700,760,'Ngoài']]],['Mặt gan',gan,[[720,760,'Trong'],[200,760,'Ngoài']]]],[450,620],{chi:{xa:-1,rg:310,lo:1.5}});
Object.assign(banChan.mat[0],MU);Object.assign(banChan.mat[1],GAN);

/* ---------- Nhìn từ ngoài: chân phải, mũi chân hướng sang phải hình ---------- */
// chu: tên in khi ghép cạnh hình khác, để không thành "nhìn từ ngoài trái".
const ben=(id,ten,ve,cao,tam,o)=>Object.assign(nen(id+'-ben',ten+' nhìn từ ngoài',[['Mặt ngoài',ve,o.nhan||[[170,cao,'Sau'],[750,cao,'Trước']]]],tam,{...o,ben:ten}),{chu:ten});
// Bàn chân nằm ngang nên mảnh cắt, băng đi dọc theo bàn chân, không đi dọc theo cẳng.
const MANH={momcut:{x:496,y:842,x2:880,y2:885,rg:292,lo:1.12},dutlia:{x:496,y:842,x2:880,y2:885,rg:292,lo:1.12,sx:2},bang:{x:440,y:832,x2:580,y2:852,rg:300},nepbot:{x:232,y:150,x2:232,y2:640,rg:200}};
const benBan=ben('ban-chan','Bàn chân',dat(chanBen,6.4,6.4,-254,-2315)+mo(70,40),500,[300,560],{huong:'Cẳng chân ở trên',nhan:[[120,1040,'Sau'],[780,740,'Trước']],them:MANH});

/* ---------- Nhìn từ trong: cùng chỗ đặt với tấm nhìn từ ngoài, soi gương. Chân phải, mũi chân hướng sang trái hình ---------- */
const guong=v=>'x2'in v?{...v,x:900-v.x,x2:900-v.x2}:{...v,x:900-v.x};
const trong=(id,ten,ve,cao,[x,y],{them={},...o})=>Object.assign(nen(id+'-trong',ten+' nhìn từ trong',[['Mặt trong',ve,o.nhan||[[150,cao,'Trước'],[730,cao,'Sau']]]],[900-x,y],{...o,ben:ten,them:Object.fromEntries(Object.entries(them).map(([k,v])=>[k,guong(v)]))}),{chu:ten});
// Nếp bẹn đi vòng từ trước ra nếp mông là nét vẽ thêm.
const duiTrong=dat(chanTrong,-3,3.5,720,68)+net('M327,262 C380,385 540,455 642,449',4);

export default [
 nen('dui','Đùi',[['Mặt trước',dui[0],[[170,640,'Ngoài'],[730,640,'Trong']]],['Mặt sau',dui[1],[[750,640,'Ngoài'],[190,640,'Trong']]]],[435,600],{huong:'Háng ở trên',chi:{xa:1,rg:290,lo:1.12}}),
 nen('goi','Gối',[['Mặt trước',goi[0],[[220,420,'Ngoài'],[690,420,'Trong']]],['Mặt sau',goi[1],[[680,420,'Ngoài'],[210,420,'Trong']]]],[450,400],{huong:'Đùi ở trên',chi:{xa:1,rg:176,lo:1.26}}),
 nen('cang-chan','Cẳng chân',[['Mặt trước',cang[0],[[190,560,'Mác'],[690,560,'Chày']]],['Mặt sau',cang[1],[[710,560,'Mác'],[210,560,'Chày']]]],[450,520],{huong:'Gối ở trên',chi:{xa:1,rg:214,sx:2,lo:1.2}}),
 banChan,
 ben('dui','Đùi',dat(chanBen,3,3.5,180,68)+mo(96,40)+day(1010),640,[435,600],{huong:'Háng ở trên',chi:{xa:1,rg:288,lo:1.12}}),
 ben('goi','Gối',dat(chanBen,2.35,2.45,243,-247)+mo(96,50),420,[450,400],{huong:'Đùi ở trên',chi:{xa:1,rg:176,lo:2.5}}),
 ben('cang-chan','Cẳng chân',dat(chanBen,3.3,3.3,202,-686)+mo(70,26),560,[450,520],{huong:'Gối ở trên',chi:{xa:1,rg:194,sx:2,lo:3.5}}),
 benBan,
 trong('dui','Đùi',duiTrong+mo(96,40)+day(1010),640,[435,600],{huong:'Háng ở trên',chi:{xa:1,rg:288,lo:1.12}}),
 trong('goi','Gối',dat(chanTrong,-2.35,2.45,657,-247)+mo(96,50),420,[450,400],{huong:'Đùi ở trên',chi:{xa:1,rg:176,lo:2.5}}),
 trong('cang-chan','Cẳng chân',dat(chanTrong,-3.3,3.3,698,-686)+mo(70,26),560,[450,520],{huong:'Gối ở trên',chi:{xa:1,rg:194,sx:2,lo:3.5}}),
 trong('ban-chan','Bàn chân',dat(chanTrong,-6.4,6.4,1154,-2315)+mo(70,40),500,[300,560],{huong:'Cẳng chân ở trên',nhan:[[780,1040,'Sau'],[120,740,'Trước']],them:{...MANH,momcut:{x:496,y:824,x2:880,y2:876,rg:254,lo:1.15},dutlia:{x:496,y:824,x2:880,y2:876,rg:254,lo:1.15,sx:2},bang:{x:440,y:815,x2:580,y2:838,rg:276}}})
].map(n=>servier(n));
