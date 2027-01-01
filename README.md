# Kho hình mổ

Trang web tạo hình minh họa phẫu thuật 2D: chọn một tấm trống (mặt trước và mặt sau), kéo vết thương, đường mổ, dẫn lưu, dụng cụ vào cho đúng từng ca, tải ảnh PNG, JPEG hoặc SVG.

Mở trang: https://hinhmo.vercel.app (bản dự phòng: https://fantasy-1608.github.io/kho-hinh-mo/). Đẩy lên nhánh `main` là cả hai tự cập nhật.

- Chạy ngay trên trình duyệt, dùng được khi mất mạng sau lần mở đầu tiên.
- Không có máy chủ, không thu thập dữ liệu, không có ô nhập thông tin người bệnh.
- Xương có hình nhìn thẳng và nhìn nghiêng; có nhóm Cột sống và Sọ não, chọn được tầng đốt sống.
- Ghép tối đa 4 hình trong một ảnh, đánh số chú thích, thêm thước đo, xuất ảnh màu hoặc đen trắng.
- Hình tự vẽ, trừ các tấm ngoài da chi dưới và mu bàn tay: lấy từ [Servier Medical Art](https://smart.servier.com/), giấy phép [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), đã đổi cỡ, màu, nét. Ảnh tải về có ghi nguồn ở góc. Hình chưa được bác sĩ duyệt thì cả màn hình lẫn ảnh tải về, ảnh chép đều có dòng "Hình chưa được duyệt" ngay dưới hình. Duyệt hình nào thì điền người và ngày duyệt ở `src/duyet.js`.

Sửa mã trong `src/`, rồi chạy `pnpm install`, `pnpm test`, `pnpm run build`. Cách thêm hình: xem `ARCHITECTURE_MAP.md`.

Phông chữ Be Vietnam Pro theo giấy phép SIL OFL 1.1 (`docs/GIAY-PHEP-PHONG-CHU.txt`).
