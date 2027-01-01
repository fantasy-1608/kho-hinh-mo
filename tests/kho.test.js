import test from 'node:test';
import assert from 'node:assert/strict';
import {readdirSync,readFileSync} from 'node:fs';
import {NEN,KHO,timNen,khoCua} from '../src/nen/index.js';
import {NAME,LINE,BOX} from '../src/manh.js';
import {tepSvg,hopLe,lopManh} from '../src/hinh.js';
import {taoMau,docMau,tuMau} from '../src/mau.js';
const voi=(n,items,side)=>({...tuMau(n.id,items),side});

test('mọi hình: mẫu hợp lệ, mảnh nào cũng có vị trí mặc định, xuất không lỗi số',()=>{
 for(const n of NEN){assert.equal(timNen(n.id),n);
  for(const k of n.manh){assert.ok(NAME[k],k);if(k!=='pen'){assert.ok(n.moi[k],n.id+' '+k);assert.ok(k==='text'||LINE[k]||BOX[k],k)}}
  for(const m of [...n.mau,{items:n.manh.filter(k=>k!=='pen').map(k=>({t:k,...n.moi[k]}))}]){const S=voi(n,m.items,n.ben?'T':null);assert.ok(hopLe(S),n.id);assert.doesNotMatch(tepSvg(n,S),/NaN|undefined/)}}});

test('hình có bên: chưa chọn thì không xuất được, chọn rồi thì in đúng chữ và lật đúng',()=>{
 const n=timNen('dau-duoi-xuong-quay'),it=n.mau[0].items;
 assert.throws(()=>tepSvg(n,voi(n,it,null)));
 const p=tepSvg(n,voi(n,it,'P')),t=tepSvg(n,voi(n,it,'T'));
 assert.match(p,/TAY PHẢI/);assert.doesNotMatch(p,/TAY TRÁI|translate\(900,0\)/);
 assert.match(t,/TAY TRÁI/);assert.doesNotMatch(t,/TAY PHẢI/);assert.match(t,/translate\(900,0\) scale\(-1,1\)/)});

test('chưa duyệt thì ảnh phải in dòng chưa duyệt',()=>{for(const n of NEN){const s=S=>tepSvg(S,voi(S,[],S.ben?'P':null));
 assert.match(s({...n,the:{...n.the,nguoiDuyet:''}}),/chưa duyệt/);assert.doesNotMatch(s({...n,the:{nguoiDuyet:'A',ngayDuyet:'2027-01-02'}}),/chưa duyệt/)}});

test('mẫu không mang theo bên phải trái, đọc lại còn nguyên',()=>{const n=timNen('dau-duoi-xuong-quay'),S=voi(n,n.mau[0].items,'T'),m=docMau(JSON.stringify(taoMau(S,' Nẹp của tôi ')));
 assert.equal(m.ten,'Nẹp của tôi');assert.ok(!('side'in m));const L=tuMau(m.nen,m.items);assert.equal(L.side,null);assert.deepEqual(L.items.map(({id,...o})=>o),S.items.map(({id,...o})=>o))});

test('tệp mẫu hỏng hoặc lạ thì từ chối',()=>{for(const x of['','{}','[]','{"kho":1,"nen":"la","ten":"a","items":[]}','{"kho":1,"nen":"thanh-bung","ten":"a","items":[{"t":"cut","x":1}]}','{"kho":1,"nen":"thanh-bung","ten":"a","items":[{"t":"trocar","x":1,"y":1,"a":0,"k":1,"mm":"<script>"}]}'])assert.equal(docMau(x),null,x)});

test('chữ gõ vào được thoát ký tự',()=>assert.doesNotMatch(lopManh(NEN[0],{side:'P',items:[{t:'text',id:1,x:1,y:1,w:'<img onerror=x>'}]}),/<img/));
test('mẫu dùng chung trong mau/ đều đọc được',()=>{for(const f of readdirSync(new URL('../mau/',import.meta.url)))if(f.endsWith('.json'))assert.ok(docMau(readFileSync(new URL('../mau/'+f,import.meta.url),'utf8')),f)});

test('đường cong: nút giữa nằm đúng độ vồng, c=0 thì thẳng',async()=>{const{cong}=await import('../src/manh.js'),q=cong({x:0,y:0,x2:100,y2:0,c:20},.5);
 assert.deepEqual([Math.round(q.x),Math.round(q.y)],[50,20]);assert.equal(cong({x:0,y:0,x2:100,y2:0},.5).y,0)});
test('hình bên ngoài: đủ hai mặt cho từng vùng, tên và mã không trùng',()=>{assert.equal(new Set(NEN.map(n=>n.id)).size,NEN.length);
 for(const v of['canh-tay','cang-tay','ban-tay','dui','cang-chan','ban-chan'])assert.equal(NEN.filter(n=>n.id.startsWith(v)&&n.ben).length,2,v)});

test('mẫu dùng mảnh có trong bộ công cụ của hình đó; khung ngoài hỏng thì từ chối',()=>{for(const n of NEN)for(const m of n.mau)for(const i of m.items)assert.ok(n.manh.includes(i.t),n.id+' '+m.ten+' '+i.t);
 assert.equal(hopLe({side:null,id:1,items:[{t:'khung',x:1,y:1,x2:9,y2:9,d:9,ch:1e9}]}),false)});
test('mẫu Cắt túi mật: không clip nào nằm trên ống gan chung, ống mật chủ',()=>{const m=timNen('duong-mat').mau.find(x=>x.id==='cat');for(const i of m.items)assert.ok(Math.max(i.x,i.x2||0)<514,JSON.stringify(i))});

test('hai kho: Tổng quát và CTCH, mỗi hình nằm đúng một kho',()=>{assert.deepEqual(KHO.map(k=>k.ten),['Tổng quát','CTCH']);assert.equal(NEN.length,27);assert.equal(new Set(NEN).size,27);
 assert.ok(NEN.every(Boolean));assert.equal(khoCua('ben').ten,'Tổng quát');assert.equal(khoCua('xuong-got').ten,'CTCH');assert.equal(khoCua('dui-truoc').ten,'CTCH')});
