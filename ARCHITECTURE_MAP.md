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
- Hình nền mới: tạo `src/nen/<tên>.js` theo khung 900×1080, thêm vào `src/nen/index.js`. `ben` là chữ in trước Phải/Trái (vd. `Tay`), để `null` nếu không lật. Id gradient phải bắt đầu bằng `ve-` để không trùng nút trên trang.
- Mẫu mới: chỉnh trên trang, bấm ⋯ → Tải tệp mẫu, bỏ tệp vào `mau/` rồi gộp lại.

- Nhóm trong kho lấy từ `nhom` của từng hình nền. `chi-tren-ngoai.js` chứa 6 hình bên ngoài da (cánh tay, cẳng tay, bàn tay, mỗi vùng hai mặt); mặt sau là đường viền mặt trước lật ngang.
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
- **Nguồn hình:** tự vẽ bằng mã. Không lấy hình AO hay sách phẫu thuật (bản quyền).
- **Chốt 01/01/2027:** bỏ phần dò HIS, đoạn tường trình soạn sẵn, sổ đo thời gian.
- Bản thử 31/12/2026 nằm ở `luu-tru/`.
