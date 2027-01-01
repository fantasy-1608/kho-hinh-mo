// Cột sống cổ, ngực, thắt lưng - cùng. Mỗi đoạn hai tấm riêng: nhìn sau (đường giữa, không chọn bên) và nhìn nghiêng (có bên).
// Nhìn sau: người xem đứng sau lưng nên bên phải người bệnh nằm bên phải hình. Nhìn nghiêng vẽ theo bên phải: phía trước nằm bên phải hình.
// Hình vẽ theo mẫu chung cho từng đoạn, không phải số đo thật. `tang` là chỗ đặt dụng cụ ở từng đốt, dùng ở src/tang.js.
import {bone,soft,mem,khuat,defs} from './xuong.js';
import {r1} from '../khung.js';
const doi=p=>[...p,...[...p].reverse().filter(([x])=>x).map(([x,y])=>[-x,y])];            // nửa phải soi sang nửa trái
const dat=([x,y,a=0],k=1)=>([u,v])=>{const g=a*Math.PI/180,c=Math.cos(g)*k,s=Math.sin(g)*k;return[r1(x+u*c-v*s),r1(y+u*s+v*c)]};
const o=(f,x,y,r)=>soft(`M${f([x-r,y])}A${r},${r*1.25} 0 1 1 ${f([x+r,y])}A${r},${r*1.25} 0 1 1 ${f([x-r,y])}`,2.5);   // viền chân cung

/* ---------- Nhìn từ sau ---------- */
const X=450,GAI2=[[-9,-10],[9,-10],[12,18],[25,40],[14,50],[0,36],[-14,50],[-25,40],[-12,18]];
const CO=doi([[0,-20],[30,-26],[50,-46],[84,-46],[96,-24],[114,-10],[110,12],[92,16],[90,40],[66,56],[46,44],[32,30],[14,32],[0,28]]);
const C1=doi([[0,-15],[40,-17],[84,-26],[116,-42],[154,-34],[184,-8],[170,16],[130,26],[100,12],[60,9],[20,12],[0,16]]);
const C2=doi([[0,-30],[36,-32],[68,-46],[110,-48],[124,-24],[130,2],[110,16],[96,44],[66,58],[46,46],[30,40],[0,42]]);
const nguc=m=>doi([[0,-14],[16,-18],[24,-34],[36,-32],[38,-16],[38+26*m,-26],[38+44*m,-32],[38+52*m,-18],[38+40*m,-6],[46,4],[32,10],[34,28],[24,40],[12,34],[8,24],[0,26]]);
const LUNG=doi([[0,-28],[26,-34],[42,-62],[64,-68],[76,-42],[84,-24],[128,-32],[152,-18],[144,0],[98,8],[74,14],[54,26],[52,46],[60,72],[50,96],[30,96],[22,72],[16,54],[0,56]]);
const than=(w,h)=>doi([[0,-h],[w*.7,-h],[w,-h*.86],[w*.84,0],[w,h*.86],[w*.7,h],[0,h]]);
const gaiDai=(w,d)=>[[-w*.7,-10],[w*.7,-10],[w,d*.45],[w*1.15,d*.85],[0,d],[-w*1.15,d*.85],[-w,d*.45]];
const nhanBen=y=>[[90,y,'Trái'],[810,y,'Phải']];
const sau=(ds,nhanX,kheCuong,dia)=>({nhan:ds.map(d=>[nhanX(d),d.y+9,d.ten]),tang:ds.map((d,i)=>({ten:d.ten,cuong:kheCuong(d).reverse(),sau:[[X,d.y+(d.ls??10)]],than:[[X,d.y]],...(ds[i+1]&&!d.khongDia?{dia:[[X,(d.y+ds[i+1].y)/2+(dia||0)]],tenDia:d.ten+'-'+ds[i+1].ten}:{})}))});

const coS=[['C1',196],['C2',292],['C3',402],['C4',506],['C5',610],['C6',714],['C7',820],['T1',940]].map(([ten,y])=>({ten,y,khongDia:ten==='C1',ls:ten==='C1'?0:10}));
const veCoS=(()=>{let s=mem([[250,70],[650,70],[620,118],[540,146],[450,154],[360,146],[280,118]]);const f=y=>dat([X,y]);
 s+=bone(nguc(.95).map(dat([X,940],1.5)))+bone(gaiDai(8,76).map(dat([X,944],1.2)));
 s+=bone(CO.map(dat([X,820],1.06)))+bone(gaiDai(11,78).map(f(822)));
 for(const d of coS.slice(2,6).reverse())s+=bone(CO.map(f(d.y)))+bone(GAI2.map(f(d.y)));
 s+=khuat([[-22,-30],[-24,-96],[-12,-124],[12,-124],[24,-96],[22,-30]].map(f(292)))+bone(C2.map(f(292)))+bone(GAI2.map(dat([X,294],1.35)))+bone(C1.map(f(196)),'url(#ve-gb)')+soft('M442,186 H458');
 return s})();
const nS=Array.from({length:12},(_,i)=>({ten:'T'+(i+1),y:150+i*76,ls:6}));
const veNgucS=(()=>{let s='';for(const[i,d]of nS.entries()){const L=i<10?118:84;for(const k of[1,-1])s+=mem([[30,-26],[64,-38],[L,-34],[L+44,-16],[L+46,-2],[L-4,-16],[64,-20],[32,-8]].map(([x,y])=>[X+k*x,d.y+y]))}
 for(const d of nS)s+=bone(than(31,32).map(dat([X,d.y-2])),'#fff');
 for(const[i,d]of[...nS.entries()].reverse()){const m=i<9?1.05-i*.04:i===9?.6:.25;s+=bone(nguc(m).map(dat([X,d.y])))+bone(gaiDai(6.5,i>9?44:84-Math.abs(i-5)*3).map(dat([X,d.y])))}
 return s})();
const lS=Array.from({length:5},(_,i)=>({ten:'L'+(i+1),y:186+i*139})).concat({ten:'S1',y:868,ls:0});
const veLungS=(()=>{let s='';for(const d of lS.slice(0,5))s+=bone(than(66,55).map(dat([X,d.y-2])),'#fff');
 s+=bone(doi([[0,-58],[30,-58],[44,-84],[66,-86],[78,-58],[120,-62],[168,-44],[176,-6],[150,50],[112,120],[74,178],[36,206],[0,210]]).map(dat([X,868])));
 for(const k of[1,-1]){for(const[x,y]of[[62,-8],[56,44],[48,94],[38,140]])s+=`<ellipse cx="${X+k*x}" cy="${868+y}" rx="10" ry="12" fill="#eef3f1" stroke="#8b918c" stroke-width="3"/>`}
 s+=bone([[-9,-46],[9,-46],[12,0],[10,60],[8,120],[0,140],[-8,120],[-10,60],[-12,0]].map(dat([X,868])));
 for(const[i,d]of[...lS.slice(0,5).entries()].reverse()){const r=1+i*.035;s+=bone(LUNG.map(([x,y])=>[x*r,y]).map(dat([X,d.y])))+bone(gaiDai(11,72).map(dat([X,d.y-4])));for(const k of[1,-1])s+=o(dat([X+k*62*r,d.y-14]),0,0,13)}
 return s})();

/* ---------- Nhìn nghiêng ---------- */
// Mỗi đốt: tâm thân đốt, góc nghiêng, nửa bề trước-sau q, nửa chiều cao h.
const thanN=(q,h)=>[[-q,-h],[-q*.3,-h*.94],[q*.4,-h*.94],[q,-h],[q*.9,-h*.3],[q*.9,h*.3],[q*1.02,h],[q*.4,h*.95],[-q*.3,h*.95],[-q,h],[-q*.9,h*.3],[-q*.9,-h*.3]];
const diaN=(a,b)=>{const A=dat(a),B=dat(b),i=3;return mem([A([-a[3]+i,a[4]]),A([0,a[4]*.95]),A([a[3]-i,a[4]]),B([b[3]-i,-b[4]]),B([0,-b[4]*.95]),B([-b[3]+i,-b[4]])])};
const nghieng=(ds,ten,cung,nhanX,khe)=>({ve:ds.slice(0,-1).map((d,i)=>diaN(d,ds[i+1])).join('')+ds.map((d,i)=>bone(cung(d,i).map(dat(d)))).reverse().join('')+ds.map(d=>bone(thanN(d[3],d[4]).map(dat(d)))).join(''),
 tang:ds.map((d,i)=>({ten:ten[i],ngang:[[...dat(d)([-d[3]-khe[0],khe[1]]),d[2]]],sau:[[...dat(d)([-d[3]-khe[0]-khe[2],12]),d[2]]],than:[[d[0],d[1],d[2]]],...(ds[i+1]?{dia:[[...dat(d)([0,d[4]]).map((v,j)=>r1((v+dat(ds[i+1])([0,-ds[i+1][4]])[j])/2)),r1((d[2]+ds[i+1][2])/2)]],tenDia:ten[i]+'-'+ten[i+1]}:{})})),
 nhan:ds.map((d,i)=>{const[x,y]=dat(d)([d[3]+nhanX,0]);return[x,r1(y+9),ten[i]]})});
const cungCo=dai=>(d,i)=>{const q=d[3],g=dai[i]||0;return[[-q+6,-20],[-q-20,-24],[-q-30,-46],[-q-52,-50],[-q-60,-26],[-q-66,-4],[-q-104-g,6+g*.1],[-q-132-g,22+g*.14],[-q-134-g,40+g*.14],[-q-106-g,42+g*.1],[-q-70,30],[-q-68,44],[-q-48,50],[-q-34,26],[-q-18,8],[-q+6,4]]};
const coN=[[484,402,-5],[493,503,-2],[493,604,3],[483,705,8],[463,806,13],[434,906,17]].map(d=>[...d,47,34]);
const nghiengCo=(()=>{const t=nghieng(coN,['C3','C4','C5','C6','C7','T1'],cungCo([0,0,4,16,62,66]),88,[46,-8,40]),c=dat([470,296,-7]);
 const C2N=[[-48,-4],[-34,-34],[-24,-88],[-10,-114],[10,-114],[22,-88],[28,-38],[46,-6],[54,40],[20,46],[-48,38]].map(c),cung2=[[-40,-22],[-70,-24],[-98,-18],[-140,-30],[-184,-10],[-196,26],[-180,48],[-140,38],[-104,34],[-98,50],[-76,56],[-62,30],[-40,16]].map(c);
 const ve=diaN([470,300,-7,48,38],coN[0])+bone([[-46,-92],[-96,-96],[-150,-92],[-182,-78],[-178,-58],[-148,-62],[-96,-70],[-46,-66]].map(c))+bone(cung2)+bone(C2N)+bone([[34,-108],[50,-112],[60,-92],[56,-70],[42,-66],[34,-84]].map(c))+khuat([[-50,-102],[0,-106],[34,-100],[32,-70],[4,-56],[-48,-58]].map(c));
 const a=([x,y],g=-7)=>[...c([x,y]),g];
 return{ve:ve+t.ve,tang:[{ten:'C1',than:[a([-4,-84])],sau:[a([-130,-78])]},{ten:'C2',ngang:[a([-94,4])],sau:[a([-140,4])],than:[a([0,0])],dia:[[479,350,-6]],tenDia:'C2-C3'},...t.tang],nhan:[[...c([132,-80]),'C1'],[...c([136,8]),'C2'],...t.nhan]}})();
const nN=Array.from({length:12},(_,i)=>{const y=152+i*76,f=i=>430+ -74*Math.sin(Math.PI*(i+.6)/12.6)+44;return[r1(f(i)),y,r1(-Math.atan2(f(i+.5)-f(i-.5),76)*180/Math.PI),r1(30+i*1.5),r1(28+i*.25)]});
const cungNguc=(d,i)=>{const q=d[3],s=i<9?1:i===9?.75:.5,x=i>9?0:1;return[[-q+4,-22],[-q-16,-24],[-q-18,-42],[-q-30,-46],[-q-37,-26],[-q-42,-8],[-q-42-38*s,-4+24*s*x],[-q-42-70*s,2+48*s*x],[-q-42-74*s,16+48*s*x],[-q-42-54*s,22+44*s*x],[-q-54,34],[-q-38,26],[-q-38,42],[-q-26,48],[-q-20,30],[-q-14,2],[-q+4,0]]};
const nghiengNguc=nghieng(nN,nN.map((_,i)=>'T'+(i+1)),cungNguc,46,[34,-10,30]);
const lN=[[470,176,-8],[490,316,-6],[502,458,-1],[498,600,7],[474,738,19]].map(d=>[...d,66,50]);
const cungLung=d=>{const q=d[3];return[[-q+5,-38],[-q-22,-42],[-q-26,-76],[-q-46,-84],[-q-58,-50],[-q-62,-20],[-q-104,-14],[-q-150,-6],[-q-160,26],[-q-148,58],[-q-102,56],[-q-72,46],[-q-70,80],[-q-52,94],[-q-38,78],[-q-35,30],[-q-18,2],[-q+5,0]]};
const nghiengLung=(()=>{const t=nghieng(lN,['L1','L2','L3','L4','L5'],cungLung,64,[50,-18,46]);
 const cung=bone([[370,754],[386,740],[396,768],[392,800],[366,850],[344,910],[330,980],[324,1060],[322,1130],[268,1130],[272,1056],[260,1032],[277,1002],[282,954],[270,928],[291,900],[303,862],[298,836],[320,816],[350,796]]);   // mấu khớp trên và mào giữa xương cùng
 const ve=diaN(lN[4],[436,832,38,64,0])+cung+bone([[498,880],[470,906],[432,936],[402,980],[384,1030],[376,1120],[300,1120],[304,1040],[312,970],[326,900],[348,838],[384,792],[412,812],[456,846]])+soft('M330,930 C360,920 384,920 410,930')+soft('M316,1006 C340,1000 360,1000 384,1008');
 return{ve:ve+t.ve,tang:[...t.tang.slice(0,4),{...t.tang[4],dia:[[...dat(lN[4])([0,0]).map((v,j)=>r1((dat(lN[4])([0,50])[j]+[436,832][j])/2)),28]],tenDia:'L5-S1'},{ten:'S1',ngang:[[342,850,22]],sau:[[320,880,38]],than:[[410,872,38]]}],nhan:[...t.nhan,[540,930,'S1']]}})();

/* ---------- Khai báo ---------- */
const CHUNG=['fx','frag','cut','khau','ghim','drain','danbinh','screw','arrow','text','pen'];
const the={nguon:'Tự vẽ bằng mã, không chép từ sách'};
const tam=(id,ten,ben,huong,g,nhan,manh,moi)=>({id,ten,ben,huong:'',mat:[{ten:huong,ve:g.ve,nhan:[...g.nhan,...nhan],tang:g.tang}],defs,manh:[...manh,...CHUNG],moi,the});
const so=(t,ten,khe)=>t.find(d=>d.ten===ten)[khe];
const chung=(x,y,y2)=>({fx:{x:x-60,y:y+10,x2:x+60,y2:y-10},frag:{x:x+10,y,a:0,k:.6},cut:{x,y,x2:x,y2,c:0},khau:{x,y,x2:x,y2,c:0},ghim:{x,y,x2:x,y2,c:0},drain:{x:x+20,y:y2-60,x2:x+260,y2:y2+50},danbinh:{x:x+20,y:y2-90,x2:x+210,y2:y2,c:-30},screw:{x:x-110,y:y-30,x2:x+10,y2:y},arrow:{x:800,y:y-90,x2:x+110,y2:y-20},text:{x:740,y:y+190,w:'Ghi chú'}});
const S=['vitcung','thanh','long','bansong','tang'],N=['vitcungng','thanh','long','bansong','tang'];
const nhinSau=(id,ten,g,mau,d1,d2,ks)=>{const[[x,ya]]=so(g.tang,d1,'cuong'),y1=ya,yb=so(g.tang,d2,'cuong')[0][1];return tam(id,ten+', nhìn sau',null,'Nhìn từ sau',g,nhanBen(mau),S,{...chung(X,y1,yb+40),vitcung:{x,y:ya,a:0,k:ks[0]},thanh:{x,y:ya-30,x2:x,y2:yb+30,c:0},long:{x:X,y:so(g.tang,d1,'dia')[0][1],a:0,k:ks[1]},bansong:{x:X,y:so(g.tang,d1,'sau')[0][1],a:0,k:ks[2],kg:0},tang:{x:X,y:so(g.tang,d1,'than')[0][1],a:0,k:ks[3]}})};
const nhinNghieng=(id,ten,g,mau,d1,d2,ks,vd,them=[],moi={})=>{const v=so(g.tang,d1,'ngang')[0],w=so(g.tang,d2,'ngang')[0],b=so(g.tang,d1,'than')[0],lo=so(g.tang,d1,'dia')[0],bs=so(g.tang,d1,'sau')[0];
 const t=tam(id,ten+', nhìn nghiêng',ten+', bên','Nhìn nghiêng',g,mau,[...them,...N],{...chung(b[0],b[1],b[1]+260),cut:{x:200,y:v[1]-60,x2:200,y2:w[1]+60,c:0},khau:{x:200,y:v[1]-60,x2:200,y2:w[1]+60,c:0},ghim:{x:200,y:v[1]-60,x2:200,y2:w[1]+60,c:0},drain:{x:v[0]-30,y:v[1]+40,x2:v[0]-230,y2:v[1]+120},danbinh:{x:v[0]-20,y:v[1]+20,x2:v[0]-150,y2:v[1]+120,c:20},
  vitcungng:{x:v[0],y:v[1],a:v[2],k:ks[0],vd},thanh:{x:v[0]-20*ks[0],y:v[1]-24,x2:w[0]-20*ks[0],y2:w[1]+24,c:0},long:{x:lo[0],y:lo[1],a:lo[2],k:ks[1]},bansong:{x:bs[0],y:bs[1],a:bs[2],k:ks[2],kg:0},tang:{x:b[0],y:b[1],a:b[2],k:ks[3]},...moi});t.chu=ten+', bên';return t};
const gCo={ve:veCoS,...sau(coS,()=>238,d=>d.ten==='C1'?[[X-116,d.y-6],[X+116,d.y-6]]:d.ten==='T1'?[[X-58,d.y-10],[X+58,d.y-10]]:[[X-72,d.y-2],[X+72,d.y-2]],8)};
const gNguc={ve:veNgucS,...sau(nS,()=>226,d=>[[X-34,d.y-14],[X+34,d.y-14]],2)};
const gLung={ve:veLungS,...sau(lS,d=>d.ten==='S1'?232:250,d=>d.ten==='S1'?[[X-70,d.y-44],[X+70,d.y-44]]:[[X-68,d.y-16],[X+68,d.y-16]],-6)};
export default [
 nhinSau('cs-co-sau','Cột sống cổ',gCo,560,'C4','C6',[.9,.8,1,1]),
 nhinNghieng('cs-co-nghieng','Cột sống cổ',nghiengCo,[[130,560,'Sau'],[760,560,'Trước']],'C4','C6',[.62,.95,.62,.72],90,['nepco'],{nepco:{x:551,y:470,x2:541,y2:734,c:-8,d:1,ch:3,vd:66}}),
 nhinSau('cs-nguc-sau','Cột sống ngực',gNguc,560,'T6','T8',[.72,.62,.62,.72]),
 nhinNghieng('cs-nguc-nghieng','Cột sống ngực',nghiengNguc,[[130,560,'Sau'],[700,560,'Trước']],'T6','T8',[.55,.75,.5,.6],100),
 nhinSau('cs-that-lung-sau','Cột sống thắt lưng - cùng',gLung,560,'L4','L5',[1.15,1.35,1.05,1.3]),
 nhinNghieng('cs-that-lung-nghieng','Cột sống thắt lưng - cùng',nghiengLung,[[110,560,'Sau'],[790,560,'Trước']],'L4','L5',[1,1.45,1,1.1],118)
];
