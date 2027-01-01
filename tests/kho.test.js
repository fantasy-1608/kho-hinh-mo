import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync,readFileSync} from 'node:fs';
import {NEN,KHO,timNen,khoCua} from '../src/nen/index.js';
import {NAME,LINE,BOX,NHOM} from '../src/manh.js';
import {DUYET,duDuyet,hinhDaDuyet} from '../src/duyet.js';
import {choDuyet,tepSvg,hopLe,lopManh,doiBen,guong,cao,coAnh,danhSo} from '../src/hinh.js';
import {taoMau,docMau,tuMau,mauHopLe,doiMaCu} from '../src/mau.js';
import {OM,cacNgon,omNgon,omTai,mucNgon,chonNgon,ngonKe} from '../src/om.js';
import {timManh,KHAC} from '../src/tim.js';
import {thanhKe,cacKhe,cacTang,tangCua,sangTang,choTrong} from '../src/tang.js';
import {tam,themO,boO,cacO} from '../src/tam.js';
const du=n=>n.manh.filter(k=>k!=='pen').map(k=>({t:k,...n.moi[k]}));
const voi=(n,items,side)=>({...tuMau(n.id,items),side});

test('mọi hình là tấm trống, mảnh nào cũng có vị trí mặc định, xuất không lỗi số',()=>{
 for(const n of NEN){assert.equal(timNen(n.id),n);
  for(const k of n.manh){assert.ok(NAME[k],k);if(k!=='pen'){assert.ok(n.moi[k],n.id+' '+k);assert.ok(k==='text'||LINE[k]||BOX[k],k)}}
  assert.ok(!('mau'in n),n.id);const S=voi(n,du(n),n.ben?'T':null);assert.ok(hopLe(S),n.id);assert.doesNotMatch(tepSvg(n,S),/NaN|undefined/)}});

test('hình có bên: chưa chọn thì không xuất được, chọn rồi thì in đúng chữ và lật đúng',()=>{
 const n=timNen('dau-duoi-xuong-quay'),it=du(n);
 assert.throws(()=>tepSvg(n,voi(n,it,null)));
 const p=tepSvg(n,voi(n,it,'P')),t=tepSvg(n,voi(n,it,'T'));
 assert.match(p,/TAY PHẢI/);assert.doesNotMatch(p,/TAY TRÁI|translate\(900,0\)/);
 assert.match(t,/TAY TRÁI/);assert.doesNotMatch(t,/TAY PHẢI/);assert.match(t,/translate\(900,0\) scale\(-1,1\)/)});

const DONG=/Hình chưa được duyệt/g,demDong=v=>(v.match(DONG)||[]).length,anhCua=n=>tepSvg(n,voi(n,[],n.ben?'P':null));
const duyetThu=(id,d,f)=>{const cu=DUYET[id];DUYET[id]=d;try{f()}finally{DUYET[id]=cu}};
test('bảng duyệt có đủ mọi hình, không thừa tên; hình đánh dấu đã duyệt phải đủ người và ngày',()=>{assert.deepEqual(Object.keys(DUYET).sort(),NEN.map(n=>n.id).sort());
 for(const[id,d]of Object.entries(DUYET))assert.ok(d.duyet===false&&!d.nguoi&&!d.ngay||duDuyet(d),id);
 const ok={duyet:true,nguoi:'BS. Thử',ngay:'2027-01-02'};assert.ok(duDuyet(ok));for(const x of[{duyet:false},{duyet:'true'},{nguoi:' '},{ngay:''},{ngay:'2027-02-30'},{ngay:'02/01/2027'}])assert.ok(!duDuyet({...ok,...x}),JSON.stringify(x));assert.ok(!hinhDaDuyet('la'))});
test('hình chưa duyệt thì ảnh nào cũng in dòng báo, nằm dưới hình; duyệt rồi thì hết và ảnh về cỡ cũ',()=>{for(const n of NEN)if(!hinhDaDuyet(n.id)){assert.equal(demDong(anhCua(n)),n.mat.length,n.id);assert.ok(cao(n,voi(n,[]))>1080)}
 const n=timNen('ben');duyetThu('ben',{duyet:true,nguoi:'BS. Thử',ngay:'2027-01-02'},()=>{const v=tepSvg(n,voi(n,[],'P'));assert.equal(demDong(v),0);assert.match(v,/viewBox="0 0 900 1080"/);assert.deepEqual(coAnh(n,voi(n,[])),[1800,2160]);
  const o=[['ben',0],['duong-mat',0]],S={nen:'ben',o,side:'P',id:1,items:[]};duyetThu('duong-mat',{duyet:false,nguoi:'',ngay:''},()=>{assert.deepEqual(choDuyet(tam(S)),[1]);assert.equal(demDong(tepSvg(tam(S),S)),1)})})});

test('mẫu không mang theo bên, lưu từ bên trái rồi mở lại vẫn đúng chỗ',()=>{for(const n of [timNen('dau-duoi-xuong-quay'),timNen('cang-tay')]){const goc=du(n),P=voi(n,goc,'P'),T=doiBen(n,P,'T'),m=docMau(JSON.stringify(taoMau(T,' Ca của tôi ')));
 assert.equal(m.ten,'Ca của tôi');assert.ok(!('side'in m));const L=tuMau(m.nen,m.items);assert.equal(L.side,null);assert.equal(lopManh(n,doiBen(n,L,'T')),lopManh(n,T));assert.equal(lopManh(n,L),lopManh(n,P))}});

test('tấm hai mặt: đổi bên thì mảnh ở mặt nào vẫn ở mặt đó, chữ không bị lật',()=>{const n=timNen('cang-tay');
 assert.equal(guong({t:'rach',id:1,x:1100,y:5,x2:1200,y2:9,c:14},n).x,1600);assert.equal(guong({t:'matda',id:1,x:300,y:5,a:20,k:1},n).x,600);
 const t=tepSvg(n,voi(n,[],'T'));assert.match(t,/viewBox="0 0 1800 1128"/);assert.match(t,/Mặt trước/);assert.match(t,/Mặt sau/)});

test('mẫu cũ của từng mặt riêng chuyển sang tấm hai mặt',()=>{const c=(nen,x)=>{const m=doiMaCu({kho:1,nen,ten:'a',items:[{t:'matda',x,y:5,a:0,k:1}]});assert.ok(mauHopLe(m),nen);return[m.nen,m.items[0].x]};
 assert.deepEqual(c('cang-tay-sau',300),['cang-tay',1200]);assert.deepEqual(c('ban-chan-mu',300),['ban-chan',300]);assert.deepEqual(c('ban-chan-gan',300),['ban-chan',1200]);assert.deepEqual(c('ben',300),['ben',300])});

test('tệp mẫu hỏng hoặc lạ thì từ chối',()=>{for(const x of['','{}','[]','{"kho":1,"nen":"la","ten":"a","items":[]}','{"kho":1,"nen":"thanh-bung","ten":"a","items":[{"t":"cut","x":1}]}','{"kho":1,"nen":"thanh-bung","ten":"a","items":[{"t":"trocar","x":1,"y":1,"a":0,"k":1,"mm":"<script>"}]}'])assert.equal(docMau(x),null,x)});

test('chữ gõ vào được thoát ký tự',()=>assert.doesNotMatch(lopManh(NEN[0],{side:'P',items:[{t:'text',id:1,x:1,y:1,w:'<img onerror=x>'}]}),/<img/));
test('mẫu dùng chung trong mau/ đều đọc được',()=>{for(const f of readdirSync(new URL('../mau/',import.meta.url)))if(f.endsWith('.json'))assert.ok(docMau(readFileSync(new URL('../mau/'+f,import.meta.url),'utf8')),f)});

test('đường cong: nút giữa nằm đúng độ vồng, c=0 thì thẳng',async()=>{const{cong}=await import('../src/manh.js'),q=cong({x:0,y:0,x2:100,y2:0,c:20},.5);
 assert.deepEqual([Math.round(q.x),Math.round(q.y)],[50,20]);assert.equal(cong({x:0,y:0,x2:100,y2:0},.5).y,0)});
test('hình bên ngoài: một tấm có đủ hai mặt, tên và mã không trùng',()=>{assert.equal(new Set(NEN.map(n=>n.id)).size,NEN.length);
 for(const v of['canh-tay','khuyu','cang-tay','ban-tay','dui','goi','cang-chan','ban-chan','thanh-bung'])assert.equal(timNen(v).mat.length,2,v);
 for(const v of['canh-tay','khuyu','cang-tay','ban-tay','dui','goi','cang-chan','ban-chan'])for(const k of['rach','cut','drain','khau'])assert.ok(timNen(v).manh.includes(k),v+k)});
test('khung ngoài hỏng thì từ chối',()=>assert.equal(hopLe({side:null,id:1,items:[{t:'khung',x:1,y:1,x2:9,y2:9,d:9,ch:1e9}]}),false));
test('mọi loại mảnh đều có chỗ trong cột công cụ',()=>{const co=NHOM.flatMap(g=>g[1]);assert.deepEqual([...co].sort(),Object.keys(NAME).sort())});
test('hai kho: Tổng quát và CTCH, mỗi hình nằm đúng một kho',()=>{assert.deepEqual(KHO.map(k=>k.ten),['Tổng quát','CTCH']);assert.equal(NEN.length,46);assert.equal(new Set(NEN).size,46);
 assert.equal(khoCua('ben').ten,'Tổng quát');assert.equal(khoCua('xuong-got').ten,'CTCH');assert.equal(khoCua('dui').ten,'CTCH')});
test('tấm chi có đủ vết thương nặng và cách xử trí mới; bề rộng hỏng thì từ chối',()=>{for(const v of['canh-tay','khuyu','cang-tay','ban-tay','dui','goi','cang-chan','ban-chan'])for(const k of['cua','dapnat','dutlia','momcut','logan','hoaitu','bong','danbinh','penrose','vac','nepbot','ghim'])assert.ok(timNen(v).manh.includes(k),v+k);
 assert.equal(hopLe({side:null,id:1,items:[{t:'dutlia',x:1,y:1,x2:9,y2:9}]}),false)});
test('tấm bụng mở sẵn nhóm có trocar; mọi hình mở sẵn một nhóm có thật',()=>{const co=t=>NHOM.find(g=>g[0]===t)?.[1];assert.ok(co(timNen('thanh-bung').dau).includes('trocar'));for(const n of NEN)assert.ok(co(n.dau)?.some(k=>n.manh.includes(k)),n.id);
 for(const mm of[5,10,12])assert.match(BOX.trocar({mm}),new RegExp('>'+mm+'</text>'))});
test('ghép hình: bụng thêm ruột thừa, bỏ mặt sau thì mảnh vẫn theo đúng hình của nó',()=>{const b={nen:'thanh-bung',side:null,id:9,items:[{t:'trocar',id:1,x:450,y:500,a:0,k:1,mm:10},{t:'bam',id:2,x:1300,y:500,a:0,k:1}]};
 let S=themO(b,['hoi-manh-trang',0]);S.items.push({t:'cut',id:3,x:2200,y:500,x2:2300,y2:560,c:0});assert.ok(hopLe(S));let t=tam(S);assert.equal(t.mat.length,3);for(const k of['trocar','clip','thung'])assert.ok(t.manh.includes(k),k);
 assert.match(tepSvg(t,S),/viewBox="0 0 2700 1128"/);assert.match(tepSvg(t,S),/ruột thừa/);
 S=boO(S,1);assert.deepEqual(S.items.map(i=>[i.t,i.x]),[['trocar',450],['cut',1300]]);assert.equal(tam(S).mat.length,2);assert.doesNotMatch(tepSvg(tam(S),S),/Mặt sau/);
 const m=docMau(JSON.stringify(taoMau(S,'a')));assert.deepEqual(m.o,S.o);assert.equal(boO(boO(S,0),0).o.length,1)});
test('ghép hình có bên với hình không bên: bắt chọn bên, chỉ hình có bên bị lật',()=>{const S=themO({nen:'thanh-bung',side:null,id:3,items:[{t:'bam',id:1,x:300,y:5,a:0,k:1}]},['ben',0]),t=tam(S);assert.throws(()=>tepSvg(t,S));
 S.items.push({t:'bam',id:2,x:2000,y:5,a:0,k:1});const T=doiBen(t,S,'T');assert.deepEqual(T.items.map(i=>i.x),[300,2500]);const v=tepSvg(t,T),dem=x=>x.split('translate(900,0) scale(-1,1)').length;assert.equal(dem(v),dem(tepSvg(t,{...S,side:'P'}))+1);assert.match(v,/Vùng bẹn trái/)});
test('danh sách hình ghép hỏng thì từ chối',()=>{for(const o of[[],[['la',0]],[['ben',3]],[['ben',0],['ben',0]],'x'])assert.equal(hopLe({side:null,id:1,items:[],o}),false)});
test('nơ Roeder có ở mọi hình trong bụng, đứng trước clip',()=>{for(const v of['hoi-manh-trang','o-bung','duong-mat','ben']){const m=timNen(v).manh;assert.ok(m.includes('roeder')&&m.indexOf('roeder')<m.indexOf('clip'),v)}});
test('chú thích số: xóa thì đánh lại, có lời thì in dưới ảnh và ảnh cao thêm, không có lời thì giữ cỡ',()=>{const n=timNen('hoi-manh-trang'),c=(id,stt,w)=>({t:'so',id,stt,w,x:100*id,y:100,a:0,k:1}),S={side:null,id:9,items:[c(1,1,'Gốc <b>'),c(3,99,'Manh tràng'),c(2,3,'')]};
 danhSo(S);assert.deepEqual(S.items.map(i=>i.stt),[1,3,2]);assert.ok(hopLe(S));const v=tepSvg(n,S);assert.match(v,/3\. Manh tràng/);assert.doesNotMatch(v,/<b>/);assert.ok(cao(n,S)>cao(n,{...S,items:[]}));
 const[w,h]=coAnh(n,S);assert.ok(Math.abs(h/w-cao(n,S)/900)<.001);assert.deepEqual(coAnh(n,{...S,items:[c(1,1,' ')]}),coAnh(n,{...S,items:[]}))});
test('đổi bên thì số và chữ thước đo không bị lật ngược',()=>{const n=timNen('cang-tay'),S=doiBen(n,{nen:'cang-tay',side:'P',id:3,items:[{t:'so',id:1,stt:1,w:'a',x:300,y:5,a:0,k:1},{t:'do',id:2,w:'5 cm',x:200,y:300,x2:400,y2:300}]},'T');assert.ok(!S.items[0].lat);assert.match(lopManh(n,S),/5 cm/)});
test('mảnh nhỏ: nút xoay, đổi cỡ đứng ngoài vùng kéo và vùng kéo nằm trên vùng bắt của nút',()=>{const n=timNen('xuong-ban-tay'),it={t:'frag',id:1,x:400,y:500,a:0,k:.5},v=lopManh(n,{side:'P',items:[it]},{sua:true,sel:1});
 const nut=[...v.matchAll(/data-h="([rs])" style="[^"]*"><circle cx="([\d.]+)" cy="([\d.]+)"/g)];assert.equal(nut.length,2);for(const[,,x,y]of nut)assert.ok(Math.hypot(x-400,y-500)>60);
 assert.ok(v.lastIndexOf('r="46"')<v.lastIndexOf('data-id="1"')&&v.lastIndexOf('data-id="1"')<v.lastIndexOf('<g data-h='))});
test('chỉ giữ một mặt: bụng chỉ còn mặt trước thì tiêu đề là Bụng, mảnh mặt trước còn nguyên',()=>{const S=boO({nen:'thanh-bung',side:null,id:3,items:[{t:'thung',id:1,x:400,y:500,a:0,k:1},{t:'thung',id:2,x:1350,y:500,a:0,k:1}]},1);
 assert.deepEqual(S.items.map(i=>i.id),[1]);assert.equal(tam(S).ten,'Bụng');assert.match(tepSvg(tam(S),S),/>BỤNG</);assert.equal(tam({nen:'thanh-bung'}).ten,'Bụng và lưng')});

test('khuỷu và gối có đủ ngoài da và xương, đứng đúng thứ tự từ gốc chi ra ngọn',()=>{const v=(nhom,loai)=>KHO[1].nen.filter(n=>n.nhom===nhom&&n.loai===loai).map(n=>n.id);
 assert.deepEqual(v('Chi trên','Ngoài da'),['canh-tay','khuyu','cang-tay','ban-tay']);assert.deepEqual(v('Chi dưới','Ngoài da'),['dui','goi','cang-chan','ban-chan'].flatMap(i=>[i,i+'-ben',i+'-trong']));
 for(const i of['xuong-khuyu','xuong-goi']){const n=timNen(i);assert.equal(n.mat.length,2);assert.ok(KHO[1].nen.includes(n));assert.match(tepSvg(n,voi(n,[],'T')),/TRÁI/)}});

test('tìm dụng cụ: không dấu, tên gọi khác, cỡ trocar; mọi dụng cụ đều tìm được bằng chính tên nó',()=>{const het=Object.keys(NAME),m=s=>timManh(s,het).map(n=>n.k);
 assert.equal(m('vet rach')[0],'rach');assert.equal(m('Nẹp bột')[0],'nepbot');assert.ok(m('rouder').includes('roeder'));assert.ok(m('dan luu').includes('penrose'));assert.deepEqual(timManh('trocar 10',het).map(n=>n.mm),[10]);
 assert.deepEqual(m('   '),[]);assert.deepEqual(m('zzz'),[]);assert.deepEqual(timManh('clip',['rach']),[]);
 for(const k of het)assert.ok(m(NAME[k]).includes(k),k);for(const k of Object.keys(KHAC))assert.ok(NAME[k],k)});
test('mảnh tự ôm ngón: đủ 5 ngón ở hai mặt tay và chân, đổi bên vẫn đúng ngón, nhân đôi sang ngón còn trống',()=>{for(const id of['ban-tay','ban-chan']){const n=timNen(id),S={nen:id,side:'P',id:9,items:[]};assert.equal(cacNgon(n,S).length,10);
 for(const d of cacNgon(n,S))for(const t of OM){const it=omNgon({t,id:1,...n.moi[t]},d,.5);assert.equal(it.ng,d.so);const P={...S,items:[it]},T=doiBen(n,P,'T');assert.ok(hopLe(P));assert.doesNotMatch(tepSvg(n,T),/NaN|undefined/);
  const e=cacNgon(n,T).find(x=>x.o===d.o&&x.so===d.so);if(t!=='nepbot')assert.ok(Math.abs(mucNgon(T.items[0],e)-.5)<.02,id+t+d.so);assert.ok(omTai({...it},n,T,T.items[0].x,T.items[0].y))}
 const a=chonNgon({t:'dutlia',id:1,...n.moi.dutlia},n,S,2);S.items=[a];assert.equal(ngonKe(a,n,S),3);chonNgon(a,n,S,0);assert.equal(a.ng,0);assert.ok(a.rg>150);assert.doesNotMatch(tepSvg(n,S),/ve-mat/)}
 const c=timNen('cang-tay');assert.equal(omTai({t:'dutlia',...c.moi.dutlia},c,{nen:'cang-tay',side:'P',items:[]},450,700),false)});

test('hình Servier: mặt nào dùng thì ảnh in nguồn, kể cả khi chỉ giữ một mặt; mặt tự vẽ thì không in',()=>{const in_=(nen,o)=>/Servier, CC BY 4\.0/.test(tepSvg(tam({nen,o}),{nen,o,side:'P',id:1,items:[]}));
 for(const v of['dui','goi','cang-chan','ban-chan'])for(const o of[[[v,0]],[[v,1]],[[v+'-ben',0]],[[v+'-trong',0]]])assert.ok(in_(o[0][0],o),o+'');
 assert.ok(in_('ban-tay',[['ban-tay',1]]));assert.ok(!in_('ban-tay',[['ban-tay',0]]));assert.ok(!in_('canh-tay'));
 const o=[['dui',0],['dui-ben',0]];assert.match(tepSvg(tam({nen:'dui',o}),{nen:'dui',o,side:'T',id:1,items:[]}),/>Đùi trái</)});

test('ngón chân sát nhau: mặt nào của bàn chân cũng có đủ viền thật 5 ngón, cắt ngón không sinh số lỗi',()=>{const n=timNen('ban-chan');
 for(const[o,m]of n.mat.entries()){assert.equal(m.vien.length,5);for(const side of['P','T'])for(let so=1;so<6;so++){const S={nen:'ban-chan',side,id:9,items:[]},it={t:'momcut',id:1,...structuredClone(n.moi.momcut)};it.x+=o*900;it.x2+=o*900;
  chonNgon(it,n,S,so);S.items.push(it);const v=tepSvg(n,S);assert.equal(it.ng,so);assert.match(v,/id="ve-mat1b"/);assert.doesNotMatch(v,/NaN|undefined/)}}});

test('nhìn từ ngoài và từ trong soi gương nhau: nhãn trước, sau và hướng mỏm cụt bàn chân ngược chiều; ghép đủ 4 góc nhìn thì xuất được',()=>{for(const v of['dui','goi','cang-chan','ban-chan']){
  const x=(id,c)=>timNen(id).mat[0].nhan.find(n=>n[2]===c)[0];assert.ok(x(v+'-ben','Sau')<x(v+'-ben','Trước'));assert.ok(x(v+'-trong','Trước')<x(v+'-trong','Sau'));
  const o=[[v,0],[v,1],[v+'-ben',0],[v+'-trong',0]],S={nen:v,o,side:'T',id:1,items:[]};assert.ok(hopLe(S));assert.doesNotMatch(tepSvg(tam(S),S),/NaN|undefined/)}
 const c=timNen('ban-chan-trong').moi.momcut,d=timNen('ban-chan-ben').moi.momcut;assert.ok(c.x2<c.x&&d.x2>d.x)});

const NGHIENG=['quay-nghieng','khuyu-nghieng','dui-nghieng','cang-chan-nghieng','hang-nghieng'];
test('xương nhìn nghiêng: tấm riêng một mặt, có bên, ghi hướng nhìn và hai nhãn, đủ dụng cụ nhìn nghiêng',()=>{for(const id of NGHIENG){const n=timNen(id),[m]=n.mat;assert.equal(n.mat.length,1);assert.ok(n.ben);assert.match(m.ten,/^Nhìn nghiêng từ phía/);
  const x=c=>m.nhan.find(q=>q[2]===c)?.[0];assert.ok(id==='quay-nghieng'?x('Lòng')<x('Mu'):x('Sau')<x('Trước'),id);for(const k of['nepng','vitng','wireng','dinhng'])assert.ok(n.manh.includes(k),id+k);assert.throws(()=>tepSvg(n,voi(n,[])))}
 for(const id of['xuong-dui','xuong-hang','xuong-cang-chan','dau-duoi-xuong-quay'])assert.equal(timNen(id).mat.length,1,id)});   // không thêm mặt vào tấm cũ
test('dụng cụ nhìn nghiêng đổi bên thì soi gương, đổi về thì y như cũ; độ dài vít hỏng thì từ chối',()=>{const n=timNen('cang-chan-nghieng'),P=voi(n,du(n),'P'),T=doiBen(n,P,'T'),q=(S,t)=>S.items.find(i=>i.t===t);
 assert.equal(q(T,'nepng').lat,!q(P,'nepng').lat);assert.equal(q(T,'dinhng').c,-q(P,'dinhng').c);assert.equal(q(T,'wireng').d,-q(P,'wireng').d);assert.equal(lopManh(n,doiBen(n,T,'P')),lopManh(n,P).replaceAll('rotate(-0)','rotate(0)'));
 const it={...q(P,'nepng'),id:1};assert.ok(hopLe({side:null,id:2,items:[it]}));for(const vd of[undefined,0,1e4,'x'])assert.ok(!hopLe({side:null,id:2,items:[{...it,vd}]}),String(vd))});

const SAU=['cs-co-sau','cs-nguc-sau','cs-that-lung-sau'],NGH=['cs-co-nghieng','cs-nguc-nghieng','cs-that-lung-nghieng'];
test('cột sống và sọ: hình đường giữa không bắt chọn bên nhưng có nhãn Phải, Trái; hình nghiêng thì bắt chọn',()=>{const x=(n,c)=>n.mat[0].nhan.find(q=>q[2]===c)?.[0];
 for(const id of[...SAU,'so-tren']){const n=timNen(id),v=tepSvg(n,voi(n,[],null));assert.equal(n.ben,null);assert.ok(x(n,'Trái')<x(n,'Phải'),id);assert.match(v,/>Phải</);assert.match(v,/>Trái</);assert.doesNotMatch(v,/CHƯA CHỌN BÊN|scale\(-1,1\)/)}
 for(const id of[...NGH,'so-ben']){const n=timNen(id);assert.throws(()=>tepSvg(n,voi(n,[],null)));assert.ok(x(n,'Sau')<x(n,'Trước'),id);assert.match(tepSvg(n,voi(n,[],'P')),/BÊN PHẢI/);assert.match(tepSvg(n,voi(n,[],'T')),/BÊN TRÁI/)}
 assert.deepEqual(KHO[1].nen.filter(n=>n.nhom==='Cột sống').length,6);assert.deepEqual(KHO[1].nen.filter(n=>n.nhom==='Sọ não').length,2)});
test('nhãn đốt sống đủ tầng, mỗi dụng cụ chọn tầng nào thì tới đúng ngang nhãn đó',()=>{const co=['C1','C2','C3','C4','C5','C6','C7','T1'],ng=Array.from({length:12},(_,i)=>'T'+(i+1)),tl=['L1','L2','L3','L4','L5','S1'];
 for(const[ids,ds]of[[['cs-co-sau','cs-co-nghieng'],co],[['cs-nguc-sau','cs-nguc-nghieng'],ng],[['cs-that-lung-sau','cs-that-lung-nghieng'],tl]])for(const id of ids){const n=timNen(id),nhan=t=>n.mat[0].nhan.find(q=>q[2]===t);for(const t of ds)assert.ok(nhan(t),id+t);
  for(const side of n.ben?['P','T']:[null]){const S={nen:id,side,id:9,items:[]};for(const t of['vitcung','vitcungng','long','bansong','tang'].filter(t=>n.manh.includes(t))){const it={t,id:1,...structuredClone(n.moi[t])};
   for(const ten of cacTang(it,n,S)){sangTang(it,n,S,ten);assert.equal(tangCua(it,n,S),ten);const[a,b]=ten.split('-');if(t==='tang')assert.ok(Math.abs(nhan(a)[1]-it.y)<70,id+t+ten);if(b){const y=[nhan(a)[1],nhan(b)[1]].map(v=>v-9);assert.ok(it.y>y[0]&&it.y<y[1],id+ten)}assert.ok(hopLe({...S,items:[it]}))}}}}
 assert.ok(cacTang({t:'long',...timNen('cs-that-lung-sau').moi.long},timNen('cs-that-lung-sau'),{items:[]}).includes('L5-S1'))});
test('vít chân cung: thêm tiếp thì sang bên kia cùng đốt rồi xuống đốt dưới; đổi tầng giữ nguyên bên; đổi bên hình thì vẫn đúng tầng',()=>{const n=timNen('cs-that-lung-sau'),S={nen:n.id,side:null,id:9,items:[]};
 for(let i=0;i<4;i++){const o=choTrong({t:'vitcung',id:i+1,...n.moi.vitcung},n,S);S.items.push(o)}assert.deepEqual(S.items.map(o=>[tangCua(o,n,S),o.x>450]),[['L4',true],['L4',false],['L5',true],['L5',false]]);
 const a=sangTang(structuredClone(S.items[1]),n,S,'L2');assert.ok(a.x<450);assert.equal(tangCua(a,n,S),'L2');
 const m=timNen('cs-that-lung-nghieng'),P={nen:m.id,side:'P',id:2,items:[{t:'vitcungng',id:1,...m.moi.vitcungng}]},T=doiBen(m,P,'T');assert.equal(tangCua(P.items[0],m,P),'L4');assert.equal(tangCua(T.items[0],m,T),'L4');
 const o=[[m.id,0],[n.id,0]],G={nen:m.id,o,side:'T',id:3,items:[{t:'vitcung',id:1,x:900+832,y:10,a:0,k:1}]},g=tam(G);assert.deepEqual(cacKhe(G.items[0],g,G).map(k=>k.x>900&&k.x<1800),Array(12).fill(true));assert.match(tepSvg(g,G),/thắt lưng - cùng, bên trái|CÙNG, BÊN TRÁI/)});
test('thanh dọc thứ hai ở hình nhìn sau nằm đối xứng; hình nghiêng thì không nhảy',()=>{const n=timNen('cs-nguc-sau'),a={t:'thanh',id:1,...n.moi.thanh,c:9},S={nen:n.id,side:null,id:3,items:[a]},b={...a,id:2};assert.ok(thanhKe(b,n,S));assert.deepEqual([b.x,b.x2,b.c],[900-a.x,900-a.x2,-9]);S.items.push(b);assert.ok(!thanhKe({...a,id:3},n,S));
 const m=timNen('cs-nguc-nghieng');assert.ok(!thanhKe({t:'thanh',id:2,...m.moi.thanh},m,{nen:m.id,side:'P',items:[{t:'thanh',id:1,...m.moi.thanh}]}))});
test('chữ trên vùng máu tụ đứng thẳng khi lật và xoay',()=>{const v=BOX.mautu({kg:1,lat:true,a:40});assert.match(v,/scale\(-1,1\) rotate\(-40\)/);for(const kg of[0,1,2,7,-3,1.5])for(const t of['mautu','rachso','napso','bansong'])assert.doesNotMatch(BOX[t]({kg}),/undefined|NaN/)});
