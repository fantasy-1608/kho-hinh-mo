// Tạo trang thử và trang so sánh tấm gối. Không ghi gì vào src/ hay docs/. Chạy: node luu-tru/thu-goi/tao.mjs
import {build} from 'esbuild';
import {readFileSync as rd,writeFileSync as ghi} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {timNen} from '../../src/nen/index.js';
import {tepSvg} from '../../src/hinh.js';
import {goiThu} from './hinh-goi-dbcls.js';
const day=fileURLToPath(new URL('.',import.meta.url)),goc=fileURLToPath(new URL('../../',import.meta.url));
const thay=(s,a,b)=>{if(!s.includes(a))throw new Error('Mã chính đã đổi, không tìm thấy: '+a);return s.replaceAll(a,b)};
// Chèn tấm thử ngay sau tấm cũ, chỉ trong bản gộp này. Khóa lưu riêng để không lẫn với trang thật.
const chen={name:'chen',setup(b){
 b.onLoad({filter:/src\/nen\/index\.js$/},a=>({loader:'js',contents:`import {goiThu} from ${JSON.stringify(day+'hinh-goi-dbcls.js')};\n`+thay(rd(a.path,'utf8'),"x('xuong-goi'),","x('xuong-goi'),goiThu(x('xuong-goi')),")}));
 b.onLoad({filter:/src\/app\.js$/},a=>({loader:'js',contents:thay(rd(a.path,'utf8'),"'kho-hinh-mo-","'thu-goi-kho-hinh-mo-")}))}};
const js=(await build({entryPoints:[goc+'src/app.js'],bundle:true,minify:true,format:'iife',target:'chrome109',charset:'utf8',define:{MAU_CHUNG:'[]'},plugins:[chen],write:false})).outputFiles[0].text.replaceAll('</script','<\\/script');
ghi(day+'trang-thu.html',rd(goc+'src/index.html','utf8').replace('/*CSS*/',()=>rd(goc+'src/style.css','utf8')).replace('/*JS*/',()=>js));

const cu=timNen('xuong-goi'),moi=goiThu(cu);
const ca=[{t:'fx',id:1,x:370,y:770,x2:610,y2:690,s:3},{t:'straight',id:2,x:590,y:780,a:0,k:.8,n:6,f:[0,1,4,5]},{t:'screw',id:3,x:340,y:645,x2:570,y2:655},{t:'text',id:4,x:760,y:700,w:'Nẹp mâm chày'}];
const o=(n,items,side,ten)=>`<figure><figcaption>${ten}</figcaption>${tepSvg(n,{nen:n.id,side,items}).replaceAll('ve-',`v${Math.random().toString(36).slice(2,7)}-`)}</figure>`;
ghi(day+'so-sanh.html',`<!DOCTYPE html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>So sánh tấm gối</title>
<style>body{font:16px system-ui;margin:16px;color:#22282a;background:#eef0ec}h1{font-size:22px;margin:0 0 12px}.l{display:grid;grid-template-columns:repeat(auto-fit,minmax(480px,1fr));gap:14px}figure{margin:0;background:#fff;border:1px solid #cfd5ce}figcaption{padding:8px 12px;font-weight:600}svg{display:block;width:100%;height:auto}</style>
<h1>Tấm xương gối: cũ và thử</h1><div class="l">${o(cu,[],'P','Cũ, để trống')}${o(moi,[],'P','Thử, để trống')}${o(cu,ca,'P','Cũ, có đường gãy, nẹp, vít (chỉ để so nét)')}${o(moi,ca,'P','Thử, có đường gãy, nẹp, vít (chỉ để so nét)')}${o(cu,[],'T','Cũ, bên trái')}${o(moi,[],'T','Thử, bên trái')}</div>
<p>Hình tấm thử: DBCLS (TogoTV), <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, có chỉnh cỡ và vị trí.</p></html>`);
