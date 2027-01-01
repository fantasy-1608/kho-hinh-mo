// Gộp mã, kiểu chữ và phông thành một tệp HTML duy nhất để mở thẳng, không cần mạng.
import {build} from 'esbuild';
import {readFileSync as rd,writeFileSync,mkdirSync,copyFileSync,readdirSync} from 'node:fs';
const goc=new URL('..',import.meta.url).pathname;
// Mỗi tệp .json trong mau/ là một mẫu dùng chung, tự vào kho khi gộp.
const mau=readdirSync(goc+'mau').filter(f=>f.endsWith('.json')).sort().map(f=>JSON.parse(rd(goc+'mau/'+f,'utf8')));
const js=(await build({entryPoints:[goc+'src/app.js'],bundle:true,minify:true,format:'iife',target:'chrome109',charset:'utf8',define:{MAU_CHUNG:JSON.stringify(mau)},write:false})).outputFiles[0].text.replaceAll('</script','<\\/script');
const V={vietnamese:'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB',latin:'U+0000-00FF,U+2000-206F,U+2190-2199,U+22EF'};
const phong=[400,600,700].flatMap(w=>Object.entries(V).map(([k,r])=>`@font-face{font-family:'Be Vietnam Pro';font-weight:${w};src:url(data:font/woff2;base64,${rd(`${goc}node_modules/@fontsource/be-vietnam-pro/files/be-vietnam-pro-${k}-${w}-normal.woff2`,'base64')}) format('woff2');unicode-range:${r}}`)).join('');
const html=rd(goc+'src/index.html','utf8').replace('/*CSS*/',()=>phong+rd(goc+'src/style.css','utf8')).replace('/*JS*/',()=>js);
const ra=goc+'docs/';mkdirSync(ra,{recursive:true});
writeFileSync(ra+'index.html',html);copyFileSync(goc+'src/sw.js',ra+'sw.js');
writeFileSync(ra+'icon.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#d8a24a"/><path d="M196 96h120v320H196z" fill="#fff" stroke="#16191a" stroke-width="18" stroke-linejoin="round"/><path d="M196 270l34-26 26 30 28-34 32 20" fill="none" stroke="#b3261e" stroke-width="18" stroke-linejoin="round"/></svg>');
writeFileSync(ra+'manifest.webmanifest',JSON.stringify({name:'Kho hình mổ',short_name:'Kho hình mổ',lang:'vi',start_url:'./',display:'standalone',background_color:'#ffffff',theme_color:'#d8a24a',icons:[{src:'icon.svg',sizes:'any',type:'image/svg+xml'}]}));
writeFileSync(ra+'.nojekyll','');
console.log('docs/index.html',Math.round(html.length/1024)+' KB');
