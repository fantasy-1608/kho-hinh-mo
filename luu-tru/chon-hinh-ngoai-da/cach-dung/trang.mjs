// Xếp trang chọn hình ngoài da. Chạy: node trang.mjs <thư mục ảnh kết xuất> <thư mục hình Servier>
import {readFileSync as rd,writeFileSync as ghi} from 'node:fs';
import {timNen} from '../../../src/nen/index.js';
import {lopManh} from '../../../src/hinh.js';
const[,,ra,sv]=process.argv;
const b64=(f,t)=>`data:${t};base64,${rd(f,'base64')}`;
const vet=[{t:'rach',id:1,x:395,y:655,x2:560,y2:610,c:16},{t:'cut',id:2,x:490,y:200,x2:480,y2:400,c:0}];
const o=(ten,trong)=>`<figure><svg viewBox="0 0 900 1080" role="img" aria-label="${ten}"><rect width="900" height="1080" fill="#fff"/>${trong}</svg><figcaption>${ten}</figcaption></figure>`;
const manh=lopManh(timNen('goi'),{side:'P',items:vet});
const cu=(id,i)=>{const n=timNen(id);return n.defs.replaceAll('ve-',`v${id}${i}-`)+n.mat[i].ve.replaceAll('ve-',`v${id}${i}-`)};
const net=(d,m)=>`<path d="${d}" fill="none" stroke="${m}" stroke-width="4" stroke-linecap="round"/>`;
const banhChe=m=>net('M405,500C408,455 438,432 470,434M520,455C534,480 534,520 520,548M424,560C440,582 470,590 494,580',m);
const kheo=m=>net('M372,560C400,574 440,574 470,560',m);
const ve=(k,s)=>`<image width="900" height="1080" href="${b64(`${ra}/${k}_${s}.jpg`,'image/jpeg')}"/>`;
const ser=(f,x,y,c,lat)=>{const w=c*900/1080;return `<g${lat?' transform="translate(900,0) scale(-1,1)"':''}><svg width="900" height="1080" viewBox="${x-w/2} ${y-c/2} ${w} ${c}"><image width="390" height="390" href="${b64(`${sv}/${f}.svg`,'image/svg+xml')}"/></svg></g>`};
const nhom=[
 ['Đang có','Hình tự vẽ hiện nay, để so.',[cu('goi',0),cu('goi',1),cu('ban-tay',1),cu('ban-chan',0)]],
 ['Mẫu 1: màu da, tô bóng','Chụp từ mô hình người 3D MakeHuman. Miễn phí hoàn toàn (CC0), không phải ghi nguồn. Chụp được mọi vùng, mọi góc.',[ve('goi_truoc','da')+banhChe('#a86f55'),ve('goi_sau','da')+kheo('#a86f55'),ve('tay_a','da'),ve('chan_mu','da')]],
 ['Mẫu 2: nền sáng, nét đậm','Cùng mô hình với mẫu 1, màu nhạt để vết thương và dụng cụ nổi hơn, đỡ tốn mực khi in.',[ve('goi_truoc','net')+banhChe('#8f8078'),ve('goi_sau','net')+kheo('#8f8078'),ve('tay_a','net'),ve('chan_mu','net')]],
 ['Mẫu 3: nét vẽ sách y khoa (Servier)','Có sẵn, phải ghi nguồn (CC BY). Chỉ có vài hình chân và một hình mu tay, chưa thấy lòng tay, gan chân, cánh tay.',[ser('leg-front',190,190,110,true),ser('leg-behin',193,190,110),ser('hand',195,195,390),ser('leg',195,195,390)]]];
const ten=['Gối, mặt trước','Gối, mặt sau','Bàn tay, mặt mu','Bàn chân, mặt mu'];
ghi(new URL('../chon-hinh.html',import.meta.url),`<!DOCTYPE html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Chọn kiểu hình ngoài da</title>
<style>body{font:16px/1.45 system-ui;margin:20px;color:#22282a;background:#eef0ec}h1{font-size:24px;margin:0 0 4px}h2{font-size:19px;margin:0}p{margin:2px 0 10px}section{background:#fff;border:1px solid #cfd5ce;border-radius:8px;padding:14px;margin:14px 0}.l{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}@media(max-width:640px){.l{grid-template-columns:repeat(2,1fr)}}figure{margin:0}svg{display:block;width:100%;height:auto}figcaption{text-align:center;font-size:14px}</style>
<h1>Chọn kiểu hình ngoài da</h1><p>Gối mặt trước có đặt sẵn một vết rách và một đường mổ để xem dụng cụ có nổi không.</p>
${nhom.map(([t,p,h])=>`<section><h2>${t}</h2><p>${p}</p><div class="l">${h.map((x,i)=>o(ten[i],x+(i?'':manh))).join('')}</div></section>`).join('')}
<p>Nguồn: MakeHuman (CC0). Servier Medical Art, <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>, qua Bioicons, có cắt và lật.</p></html>`);
