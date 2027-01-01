// Thêm hình nền mới: tạo một tệp cạnh đây rồi ghi vào danh sách này.
import ngoai from './chi-tren-ngoai.js';
import quay from './dau-duoi-xuong-quay.js';
import bung from './thanh-bung.js';
import ruot from './hoi-manh-trang.js';
export const NEN=[...ngoai,quay,bung,ruot];
export const timNen=id=>NEN.find(n=>n.id===id);
