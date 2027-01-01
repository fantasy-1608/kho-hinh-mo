// Mảnh rời: dụng cụ, đường gãy, ghi chú. Thêm loại mới thì thêm ở đây.
import {r1} from './khung.js';
const STEEL='#dde3e6',EDGE='#22282a';
const holes=it=>it.t==='volar'?[[-66,-118],[-22,-130],[24,-141],[68,-150],[-46,-76],[0,-88],[46,-99],...Array.from({length:it.n},(_,i)=>[0,16+i*58])]:Array.from({length:it.n},(_,i)=>[0,(i-(it.n-1)/2)*58]);
const outline=it=>{if(it.t==='volar'){const e=16+(it.n-1)*58+20;return `M-94,-116C-98,-140 -92,-148 -76,-151L70,-184C92,-188 98,-176 97,-158L92,-116C86,-72 52,-52 40,-22L38,${e}C38,${e+34} -38,${e+34} -38,${e}L-40,-22C-48,-48 -88,-72 -94,-116Z`}
 const h=it.n*29+6;return `M-34,${-h}C-34,${-h-24} 34,${-h-24} 34,${-h}L34,${h}C34,${h+24} -34,${h+24} -34,${h}Z`};
const head=(x,y)=>`<circle cx="${x}" cy="${y}" r="15" fill="#4a5458" stroke="${EDGE}" stroke-width="3"/><path d="M${x-7},${y}h14M${x-3.5},${y-6}l7,12M${x+3.5},${y-6}l-7,12" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;
const plate=it=>`<path d="${outline(it)}" fill="${STEEL}" stroke="${EDGE}" stroke-width="5" stroke-linejoin="round"/>`+holes(it).map(([x,y],i)=>`<g data-hole="${i}">${it.f.includes(i)?head(x,y):`<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="${EDGE}" stroke-width="3.5"/>`}<circle cx="${x}" cy="${y}" r="24" fill="transparent"/></g>`).join('');
const rnd=(s,i)=>{const v=Math.sin(s*91.7+i*47.3)*9973;return v-Math.floor(v)};
const jag=it=>{const L=Math.hypot(it.x2-it.x,it.y2-it.y)||1,n=Math.max(3,Math.round(L/26)),ux=(it.x2-it.x)/L,uy=(it.y2-it.y)/L;let d='';for(let i=0;i<=n;i++){const k=i/n*L,o=i&&i<n?(i%2?1:-1)*(4+rnd(it.s||1,i)*9):0;d+=(i?'L':'M')+r1(it.x+ux*k-uy*o)+','+r1(it.y+uy*k+ux*o)}return d};
const ang=it=>Math.atan2(it.y2-it.y,it.x2-it.x)*180/Math.PI,len=it=>Math.hypot(it.x2-it.x,it.y2-it.y);
const LINE={
 fx:it=>{const d=jag(it);return `<path d="${d}" fill="none" stroke="#fff" stroke-width="14" stroke-linejoin="round" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#b3261e" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`},
 wire:it=>{const L=len(it);return `<g transform="translate(${r1(it.x)},${r1(it.y)}) rotate(${r1(ang(it))})"><path d="M-2,-5H${r1(L-16)}L${r1(L)},0L${r1(L-16)},5H-2Z" fill="${STEEL}" stroke="${EDGE}" stroke-width="3.5" stroke-linejoin="round"/></g>`},
 screw:it=>{const L=Math.max(40,len(it));let t='';for(let x=22;x<L-12;x+=13)t+=`M${x},-11L${x+7},11`;return `<g transform="translate(${r1(it.x)},${r1(it.y)}) rotate(${r1(ang(it))})"><path d="M0,-7H${r1(L-14)}L${r1(L)},0L${r1(L-14)},7H0Z" fill="${STEEL}" stroke="${EDGE}" stroke-width="3.5" stroke-linejoin="round"/><path d="${t}" stroke="${EDGE}" stroke-width="3.5" stroke-linecap="round"/><path d="M-12,-17Q-16,0 -12,17L4,9V-9Z" fill="#4a5458" stroke="${EDGE}" stroke-width="3.5" stroke-linejoin="round"/></g>`},
 cut:it=>`<path d="M${r1(it.x)},${r1(it.y)}L${r1(it.x2)},${r1(it.y2)}" stroke="#fff" stroke-width="13"/><path d="M${r1(it.x)},${r1(it.y)}L${r1(it.x2)},${r1(it.y2)}" stroke="#1d4f91" stroke-width="7" stroke-dasharray="24 13"/>`,
 khau:it=>{const L=len(it);let t='';for(let x=10;x<L-2;x+=22)t+=`M${x-5},-14L${x+5},14`;return `<g transform="translate(${r1(it.x)},${r1(it.y)}) rotate(${r1(ang(it))})"><path d="M0,0H${r1(L)}${t}" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M0,0H${r1(L)}${t}" fill="none" stroke="#1d4f91" stroke-width="5" stroke-linecap="round"/></g>`},
 drain:it=>{const q=`M${r1(it.x)},${r1(it.y)}Q${r1((it.x+it.x2)/2+(it.y2-it.y)*.18)},${r1((it.y+it.y2)/2-(it.x2-it.x)*.18)} ${r1(it.x2)},${r1(it.y2)}`;return `<path d="${q}" fill="none" stroke="${EDGE}" stroke-width="19" stroke-linecap="round"/><path d="${q}" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="${q}" fill="none" stroke="${EDGE}" stroke-width="5" stroke-dasharray="2 20"/>`},
 arrow:it=>{const L=len(it);return `<g transform="translate(${r1(it.x)},${r1(it.y)}) rotate(${r1(ang(it))})"><path d="M0,0H${r1(L-20)}" stroke="#fff" stroke-width="15"/><path d="M0,0H${r1(L-20)}" stroke="${EDGE}" stroke-width="6"/><path d="M${r1(L)},0l-32,-16v32Z" fill="${EDGE}"/></g>`}};
const BOX={volar:plate,straight:plate,
 frag:()=>`<path d="M-44,26L-20,-34L36,-22L46,20L4,38Z" fill="#f4f2e8" stroke="#b3261e" stroke-width="6" stroke-linejoin="round"/>`,
 head:()=>head(0,0),
 trocar:it=>`<circle r="30" fill="#fff" stroke="${EDGE}" stroke-width="6"/><circle r="21" fill="#dfe9f5" stroke="#1d4f91" stroke-width="3"/><text y="9" font-size="25" font-weight="700" text-anchor="middle" font-family="system-ui,Arial,sans-serif" fill="${EDGE}">${it.mm}</text>`,
 thung:()=>`<path d="M-24,4L-30,-12L-12,-10L-4,-28L8,-12L26,-18L20,0L32,12L12,14L4,30L-8,14L-28,20Z" fill="#b3261e" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><circle r="9" fill="#3a0d0a"/>`,
 clip:()=>`<path d="M-12,-34V24Q0,42 12,24V-34" fill="none" stroke="#fff" stroke-width="17" stroke-linecap="round"/><path d="M-12,-34V24Q0,42 12,24V-34" fill="none" stroke="${EDGE}" stroke-width="9" stroke-linecap="round"/>`,
 hmnt:()=>`<circle r="42" fill="#f0b9ac" stroke="${EDGE}" stroke-width="5"/><path d="M0,-28Q9,-15 26,-10Q15,0 20,20Q6,16 0,28Q-7,16 -22,18Q-15,2 -27,-9Q-9,-14 0,-28Z" fill="#d98476" stroke="${EDGE}" stroke-width="3"/><circle r="8" fill="#3a0d0a"/>`};
const size=it=>it.t==='volar'?[-98,-188,98,66+(it.n-1)*58]:it.t==='straight'?[-38,-it.n*29-28,38,it.n*29+28]:it.t==='frag'?[-50,-40,52,44]:it.t==='clip'?[-22,-42,22,42]:it.t==='hmnt'?[-46,-46,46,46]:it.t==='thung'?[-34,-32,36,34]:it.t==='trocar'?[-34,-34,34,34]:[-22,-22,22,22];
const isL=it=>it.t in LINE,isB=it=>it.t in BOX;
const NAME={volar:'Nẹp mặt lòng',straight:'Nẹp thẳng',head:'Vít nhìn đầu',screw:'Vít nhìn ngang',wire:'Kim Kirschner',fx:'Đường gãy',frag:'Mảnh xương rời',cut:'Đường rạch, cắt',drain:'Dẫn lưu',khau:'Đường khâu',trocar:'Lỗ trocar',clip:'Clip',thung:'Chỗ thủng',hmnt:'Hậu môn nhân tạo',arrow:'Mũi tên',text:'Chữ',pen:'Vẽ tay'};
export {STEEL,EDGE,holes,head,plate,jag,ang,len,LINE,BOX,size,isL,isB,NAME};
