# Kho hình mổ (TTPT)

## Overview
Trang web tĩnh tạo hình minh họa phẫu thuật 2D: chọn hình, kéo thả chỉnh, tải PNG/SVG. Người dùng tự đưa ảnh đi nơi khác. Không liên quan HIS, không có dữ liệu người bệnh, không máy chủ, không gọi mạng ngoài (CSP chặn).

## Architecture Diagram
```text
src/nen/*.js (hình nền + mẫu) ─┐
src/manh.js (dụng cụ rời) ─────┼─> src/hinh.js (dựng SVG, không đụng màn hình) ─> src/app.js (giao diện)
mau/*.json (mẫu dùng chung) ───┘        src/mau.js (đọc/ghi tệp mẫu)
scripts/build.mjs gộp tất cả ─> docs/index.html (một tệp, kèm sw.js để chạy khi mất mạng)
```
Lệnh: `pnpm test`, `pnpm run build`. `docs/` là bản để đưa lên web, sửa ở `src/` rồi gộp lại.

## Thêm hình
- Hình nền mới: tạo `src/nen/<tên>.js` theo khung 900×1080, thêm vào đúng kho trong `src/nen/index.js`. `ben` là chữ in trước Phải/Trái (vd. `Tay`), để `null` nếu không lật. Id gradient phải bắt đầu bằng `ve-` để không trùng nút trên trang.
- Mẫu mới: chỉnh trên trang, bấm ⋯ → Tải tệp mẫu, bỏ tệp vào `mau/` rồi gộp lại.

- Hai kho (chốt 01/01/2027): **Tổng quát** và **CTCH**, khai báo ở `KHO` trong `src/nen/index.js`. Nhóm trong kho lấy từ `nhom` của từng hình nền. `chi-tren-ngoai.js` (cánh tay, cẳng tay, bàn tay) và `chi-duoi-ngoai.js` (đùi, cẳng chân, bàn chân) là hình bên ngoài da, mỗi vùng hai mặt, dùng chung `da.js`; mặt sau thường là đường viền mặt trước lật ngang.
- `xuong.js` có 9 hình xương, `o-bung.js` có toàn cảnh ổ bụng, đường mật, vùng bẹn. Tổng 27 hình nền (01/01/2027).
- Mảnh có trường số mới thì thêm tên trường vào `SO` trong `hinh.js` để tệp mẫu hỏng bị từ chối.
- Đường mổ, đường khâu, vết rách uốn cong bằng `c` (độ vồng ở giữa, 0 là thẳng).

## Blast Radius Matrix
| Phần | Ảnh hưởng | Sai thì sao |
|---|---|---|
| `hinh.js` lật và chữ bên | Mọi ảnh có bên | Nhầm phải/trái |
| `manh.js` thứ tự lỗ nẹp | Mẫu đã lưu | Vít nhảy sang lỗ khác |
| `mau.js`, `hopLe` | Mẫu riêng trên máy người dùng | Mất mẫu cũ |

## Known Issues & Key Decisions
- **Bên phải/trái:** tọa độ luôn lưu theo bên phải, bên trái là hình lật. Mở mẫu nào cũng xóa bên; chưa chọn thì không tải được ảnh.
- **Duyệt hình:** chưa điền `the.nguoiDuyet` và `the.ngayDuyet` thì ảnh tải về in "Bản thử, chưa duyệt". Hình bụng cần bác sĩ Ngoại tổng hợp duyệt.
- **Mẫu Cắt túi mật:** từng đặt nhầm clip lên ống gan chung, đã khóa bằng kiểm thử. Mẫu mới phải phóng to soát vị trí dụng cụ.
- **Đưa lên web:** chủ dự án muốn hoàn thiện kho và công cụ rồi mới đẩy; hỏi trước mỗi lần đẩy.
- **Nguồn hình:** tự vẽ bằng mã. Không lấy hình AO hay sách phẫu thuật (bản quyền).
- **Chốt 01/01/2027:** bỏ phần dò HIS, đoạn tường trình soạn sẵn, sổ đo thời gian.
- Bản thử 31/12/2026 nằm ở `luu-tru/`.
