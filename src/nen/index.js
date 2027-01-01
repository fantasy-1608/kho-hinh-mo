// Thêm hình nền mới: tạo một tệp cạnh đây rồi ghi vào danh sách này.
import quay from './dau-duoi-xuong-quay.js';
import bung from './thanh-bung.js';
import ruot from './hoi-manh-trang.js';
export const NEN=[quay,bung,ruot];
export const timNen=id=>NEN.find(n=>n.id===id);
