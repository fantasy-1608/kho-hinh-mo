// Tìm dụng cụ theo tên hoặc tên gọi khác. Gõ không dấu cũng ra; mỗi chữ gõ vào phải khớp đầu một từ.
import {NAME} from './manh.js';
export const khongDau=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/gi,'d').toLowerCase();
export const CO=[5,10,12];   // cỡ trocar, mỗi cỡ một nút
export const KHAC={rach:'vết thương đứt da',cua:'máy cưa',dapnat:'nghiền nát',dutlia:'cụt chi ngón tay ngón chân đứt rời',matda:'khuyết da lóc da',loxuong:'gãy hở',logan:'đứt gân mạch máu thần kinh',thung:'lỗ thủng vết đâm',xat:'xước da',bam:'tụ máu',fx:'gãy xương',frag:'mảnh gãy rời',
 bong:'phỏng cháy',phongnuoc:'bóng nước bỏng',hoaitu:'hoại thư',loet:'tì đè',nhiemtrung:'mủ áp xe viêm',cut:'rạch da đường rạch',trocar:'nội soi',trocarcam:'nội soi',trocarkhau:'nội soi khâu',roeder:'rouder cột buộc thắt chỉ',clip:'kẹp',khau:'chỉ khâu da may',muiroi:'khâu chỉ',ghim:'stapler bấm kim',noi:'khâu nối ruột',momcut:'cắt cụt đoạn chi khâu ngón tay ngón chân',hmnt:'hmnt mở thông ra da',luoi:'mesh vá thoát vị',
 volar:'nẹp vít khóa quay',straight:'nẹp vít',screw:'vis bắt vít',head:'vis mũ vít',wire:'k-wire kim k xuyên đinh',nepng:'nẹp vít nghiêng bên',volarng:'nẹp vít khóa quay nghiêng',vitng:'vis bắt vít long đền nghiêng',wireng:'k-wire kim k xuyên đinh bẻ đầu',dinhng:'đinh kín rod nghiêng',vitcung:'pedicle screw vis cuống khối bên',vitcungng:'pedicle screw vis cuống nghiêng',thanh:'rod nối dọc',long:'cage đĩa đệm',nepco:'acdf nẹp vít cột sống cổ',bansong:'laminectomy giải ép mở cung sau',tang:'đốt sống mức level',rachso:'đường mổ da đầu dấu hỏi móng ngựa',khoan:'burr hole khoan sọ',napso:'mở sọ volet vạt xương',mautu:'ngoài màng cứng dưới màng cứng trong não xuất huyết',thep:'buộc vòng néo ép',dinh:'đinh kín rod',khung:'cố định ngoài fixator',khop:'thay khớp chỏm',drain:'ống redon sonde',danbinh:'redon ống bình hút',penrose:'dẫn lưu lá cao su',ghepda:'vá da mảnh',vat:'xoay vạt',vac:'hút vết thương',gac:'băng đắp',bang:'băng thun ngón',nepbot:'bó bột cố định nẹp ngón',
 so:'đánh số ghi chú',arrow:'chỉ vào',do:'đo kích thước cm',text:'ghi chú nhãn viết',pen:'vẽ bút'};
// Mỗi nút trong cột công cụ: mã, cỡ (chỉ trocar), tên hiện ra.
export const nut=k=>k==='trocar'?CO.map(mm=>({k,mm,ten:'Lỗ trocar '+mm})):[{k,ten:NAME[k]}];
const tach=s=>khongDau(s).split(/[^a-z0-9]+/).filter(Boolean);
// Khớp theo tên đứng trước, khớp theo tên gọi khác đứng sau.
export const timManh=(chu,ds)=>{const tu=tach(chu);if(!tu.length)return[];const khop=s=>{const t=tach(s);return tu.every(x=>t.some(y=>y.startsWith(x)))},v=ds.flatMap(nut),a=v.filter(n=>khop(n.ten));
 return[...a,...v.filter(n=>!a.includes(n)&&khop(n.ten+' '+(KHAC[n.k]||'')))]};
