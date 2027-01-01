// Thêm hình nền mới: tạo một tệp cạnh đây rồi ghi vào danh sách này.
import ngoai from './chi-tren-ngoai.js';
import chan from './chi-duoi-ngoai.js';
import xuong from './xuong.js';
import oBung from './o-bung.js';
import quay from './dau-duoi-xuong-quay.js';
import bung from './thanh-bung.js';
import ruot from './hoi-manh-trang.js';
const [toanCanh,duongMat,ben]=oBung;
// Hai kho lớn. Trong mỗi kho, hình chia tiếp theo `nhom` của từng hình nền.
export const KHO=[
 {ten:'Tổng quát',nen:[bung,ben,toanCanh,duongMat,ruot]},
 {ten:'CTCH',nen:[...ngoai,...chan,quay,...xuong]}
];
export const NEN=KHO.flatMap(k=>k.nen);
export const timNen=id=>NEN.find(n=>n.id===id);
export const khoCua=id=>KHO.find(k=>k.nen.some(n=>n.id===id));
