// Thêm hình nền mới: tạo một tệp cạnh đây rồi ghi vào danh sách này.
import ngoai from './chi-tren-ngoai.js';
import chan from './chi-duoi-ngoai.js';
import xuong from './xuong.js';
import nghieng from './xuong-nghieng.js';
import oBung from './o-bung.js';
import quay from './dau-duoi-xuong-quay.js';
import bung from './thanh-bung.js';
import ruot from './hoi-manh-trang.js';
const [toanCanh,duongMat,ben]=oBung;
const [canhTay,khuyu,cangTay,banTay]=ngoai,[dui,goi,cangChan,banChan,duiB,goiB,cangB,banB,duiT,goiT,cangT,banT]=chan,x=id=>[...xuong,...nghieng].find(n=>n.id===id);
// Hai kho lớn. Trong kho chia theo vùng giải phẫu (nhom), từ gốc chi ra ngọn; trong vùng chia theo lớp (loai), từ ngoài vào trong.
// dau: nhóm công cụ mở sẵn khi chọn hình.
const TT='Tổn thương',DV='Đường mổ, trocar',CK='Cột, khâu, nối',KX='Kết hợp xương';
const xep=(nhom,loai,dau,ds)=>ds.map(n=>Object.assign(n,{nhom,loai,dau}));
bung.mat[0].rieng='Bụng';bung.mat[1].rieng='Lưng';   // tên khi chỉ giữ một mặt
export const KHO=[
 {ten:'Tổng quát',nen:[...xep('Bụng','Ngoài da',DV,[bung]),...xep('Bụng','Bên trong',CK,[toanCanh,duongMat,ruot,ben])]},
 {ten:'CTCH',nen:[
  ...xep('Chi trên','Ngoài da',TT,[canhTay,khuyu,cangTay,banTay]),...xep('Chi trên','Xương',TT,[x('xuong-don'),x('xuong-canh-tay'),x('xuong-khuyu'),x('xuong-cang-tay'),quay,x('xuong-ban-tay')]),...xep('Chi trên','Xương nhìn nghiêng',KX,[x('khuyu-nghieng'),x('quay-nghieng')]),
  ...xep('Chi dưới','Ngoài da',TT,[dui,duiB,duiT,goi,goiB,goiT,cangChan,cangB,cangT,banChan,banB,banT]),...xep('Chi dưới','Xương',TT,[x('xuong-hang'),x('xuong-dui'),x('xuong-goi'),x('xuong-cang-chan'),x('xuong-ban-chan'),x('xuong-got')]),...xep('Chi dưới','Xương nhìn nghiêng',KX,[x('hang-nghieng'),x('dui-nghieng'),x('cang-chan-nghieng')])]}
];
export const NEN=KHO.flatMap(k=>k.nen);
// Ghi chú dùng được ở mọi hình.
for(const n of NEN){const{x2:x,y2:y}=n.moi.arrow;n.manh=[...n.manh,'so','do'];n.moi={...n.moi,so:{x:x-50,y,a:0,k:1,stt:99,w:''},do:{x:x-200,y:y+90,x2:x,y2:y+90,w:'… cm'}}}
export const timNen=id=>NEN.find(n=>n.id===id);
export const khoCua=id=>KHO.find(k=>k.nen.some(n=>n.id===id));
