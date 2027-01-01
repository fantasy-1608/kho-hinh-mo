// Thêm hình nền mới: tạo một tệp cạnh đây rồi ghi vào danh sách này.
import ngoai from './chi-tren-ngoai.js';
import chan from './chi-duoi-ngoai.js';
import xuong from './xuong.js';
import oBung from './o-bung.js';
import quay from './dau-duoi-xuong-quay.js';
import bung from './thanh-bung.js';
import ruot from './hoi-manh-trang.js';
export const NEN=[...ngoai,...chan,quay,...xuong,bung,...oBung,ruot];
export const timNen=id=>NEN.find(n=>n.id===id);
