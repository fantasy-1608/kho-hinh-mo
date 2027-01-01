// Trạng thái duyệt của từng hình trong kho. Đây là chỗ duy nhất quyết định có in dòng "Hình chưa được duyệt" hay không.
// Chỉ bác sĩ duyệt mới được đổi. Duyệt xong thì sửa dòng của hình đó, ví dụ: {duyet:true,nguoi:'BS. Nguyễn Văn A',ngay:'2027-01-15'}.
// Thiếu một trong ba thứ, sai dạng ngày, hoặc hình không có tên ở đây thì coi như chưa duyệt. Sửa nét vẽ của hình đã duyệt thì phải đổi lại thành chưa duyệt.
const chua=()=>({duyet:false,nguoi:'',ngay:''});
export const DUYET={
 // Tổng quát: Bụng
 'thanh-bung':chua(),   // Bụng và lưng
 'o-bung':chua(),   // Toàn cảnh ổ bụng
 'duong-mat':chua(),   // Gan, túi mật, đường mật
 'hoi-manh-trang':chua(),   // Manh tràng, ruột thừa
 'ben':chua(),   // Vùng bẹn
 // CTCH: Chi trên
 'canh-tay':chua(),   // Cánh tay
 'khuyu':chua(),   // Khuỷu tay
 'cang-tay':chua(),   // Cẳng tay
 'ban-tay':chua(),   // Bàn tay
 'xuong-don':chua(),   // Xương đòn và vai
 'xuong-canh-tay':chua(),   // Xương cánh tay và khuỷu
 'xuong-khuyu':chua(),   // Xương khuỷu
 'xuong-cang-tay':chua(),   // Xương cẳng tay
 'dau-duoi-xuong-quay':chua(),   // Đầu dưới xương quay
 'xuong-ban-tay':chua(),   // Xương bàn và ngón tay
 'khuyu-nghieng':chua(),   // Xương khuỷu, nhìn nghiêng
 'quay-nghieng':chua(),   // Đầu dưới xương quay, nhìn nghiêng
 // CTCH: Chi dưới
 'dui':chua(),   // Đùi
 'dui-ben':chua(),   // Đùi nhìn từ ngoài
 'dui-trong':chua(),   // Đùi nhìn từ trong
 'goi':chua(),   // Gối
 'goi-ben':chua(),   // Gối nhìn từ ngoài
 'goi-trong':chua(),   // Gối nhìn từ trong
 'cang-chan':chua(),   // Cẳng chân
 'cang-chan-ben':chua(),   // Cẳng chân nhìn từ ngoài
 'cang-chan-trong':chua(),   // Cẳng chân nhìn từ trong
 'ban-chan':chua(),   // Bàn chân
 'ban-chan-ben':chua(),   // Bàn chân nhìn từ ngoài
 'ban-chan-trong':chua(),   // Bàn chân nhìn từ trong
 'xuong-hang':chua(),   // Khớp háng
 'xuong-dui':chua(),   // Xương đùi và gối
 'xuong-goi':chua(),   // Xương gối
 'xuong-cang-chan':chua(),   // Xương cẳng chân và cổ chân
 'xuong-ban-chan':chua(),   // Xương bàn chân
 'xuong-got':chua(),   // Xương gót
 'hang-nghieng':chua(),   // Khớp háng, nhìn nghiêng
 'dui-nghieng':chua(),   // Xương đùi và gối, nhìn nghiêng
 'cang-chan-nghieng':chua(),   // Xương cẳng chân và cổ chân, nhìn nghiêng
 // CTCH: Cột sống
 'cs-co-sau':chua(),   // Cột sống cổ, nhìn sau
 'cs-nguc-sau':chua(),   // Cột sống ngực, nhìn sau
 'cs-that-lung-sau':chua(),   // Cột sống thắt lưng - cùng, nhìn sau
 'cs-co-nghieng':chua(),   // Cột sống cổ, nhìn nghiêng
 'cs-nguc-nghieng':chua(),   // Cột sống ngực, nhìn nghiêng
 'cs-that-lung-nghieng':chua(),   // Cột sống thắt lưng - cùng, nhìn nghiêng
 // CTCH: Sọ não
 'so-tren':chua(),   // Sọ nhìn trên
 'so-ben':chua(),   // Sọ nhìn nghiêng
};
const dungNgay=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&!Number.isNaN(Date.parse(s))&&new Date(s).toISOString().slice(0,10)===s;
export const duDuyet=d=>!!d&&d.duyet===true&&typeof d.nguoi==='string'&&!!d.nguoi.trim()&&typeof d.ngay==='string'&&dungNgay(d.ngay);
export const hinhDaDuyet=id=>Object.hasOwn(DUYET,id)&&duDuyet(DUYET[id]);
