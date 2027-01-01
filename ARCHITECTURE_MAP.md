# Kho hình mổ (TTPT)

## Overview
Trang web tĩnh tạo hình minh họa phẫu thuật 2D: chọn một tấm trống theo vùng, kéo vết thương, đường mổ, dẫn lưu, dụng cụ vào để ghép thành ca thật, tải PNG/JPEG/SVG. Người dùng tự đưa ảnh đi nơi khác. Không liên quan HIS, không có dữ liệu người bệnh, không máy chủ, không gọi mạng ngoài (CSP chặn).

## Architecture Diagram
```text
src/nen/*.js (tấm hình trống) ─┐
src/manh.js (dụng cụ rời) ─────┼─> src/hinh.js (dựng SVG, không đụng màn hình) ─> src/app.js (giao diện)
mau/*.json (mẫu dùng chung) ───┘        src/mau.js (đọc/ghi tệp mẫu)
scripts/build.mjs gộp tất cả ─> docs/index.html (một tệp, kèm sw.js để chạy khi mất mạng)
```
Lệnh: `pnpm test`, `pnpm run build`. `docs/` là bản để đưa lên web, sửa ở `src/` rồi gộp lại.

## Thêm hình
- Hình nền mới: tạo trong `src/nen/`, thêm vào đúng kho trong `src/nen/index.js`. `mat` là danh sách mặt `{ten,ve,nhan}`, mỗi mặt khung 900×1080, vẽ theo bên phải; tấm hai mặt rộng 1800, mặt trước bên trái. `ben` là chữ in trước Phải/Trái, để `null` nếu không lật. Id gradient phải bắt đầu bằng `ve-`.
- Mẫu mới: chỉnh trên trang, bấm Lưu → Tải tệp mẫu, bỏ tệp vào `mau/` rồi gộp lại.

- Hai kho (chốt 01/01/2027): **Tổng quát** và **CTCH**, khai báo ở `KHO` trong `src/nen/index.js`. Vùng (`nhom`), lớp (`loai`) và nhóm công cụ mở sẵn (`dau`) gán tại `xep(...)` ở đó, đè lên `nhom` ghi trong từng hình. Hình ngoài da dùng chung `da.js`; mặt sau thường là đường viền mặt trước lật ngang.
- **Xương nhìn nghiêng** (`nen/xuong-nghieng.js`, 5 tấm `<vùng>-nghieng`): mỗi hình một tấm riêng, không thêm mặt vào tấm cũ vì mẫu cũ không ghi `o` sẽ tự hiện thêm mặt. Nhìn từ phía ngoài, trước cơ thể ở bên phải hình; riêng đầu dưới xương quay nhìn từ phía quay, mặt lòng ở bên trái hình. Gối và bàn chân dùng lại điểm vẽ của `xuong.js`.
- **Cột sống** (`nen/cot-song.js`, 6 tấm) và **Sọ não** (`nen/so-nao.js`, 2 tấm), dụng cụ ở `manh-cotsong-so.js`. Nhìn sau và nhìn trên là hình đường giữa: `ben:null`, không chọn bên, có nhãn Phải/Trái (nhìn sau và nhìn từ trên xuống đều để bên phải người bệnh ở bên phải hình, ngược phim CT). Nhìn nghiêng thì có bên. Dụng cụ ở tấm sọ nhìn trên đặt sẵn ngay đường giữa để không gợi ý nhầm bên.
- `tang.js`: mặt có `tang` (chỗ đặt ở từng đốt) thì vít chân cung, lồng, vùng cắt bản sống, khung đánh dấu có ô chọn tầng. Không lưu thêm gì vào mẫu, tầng suy ra từ vị trí mảnh.
- **Dụng cụ nhìn nghiêng** (`manh-nghieng.js`): `nepng`, `volarng`, `vitng`, `wireng`, `dinhng`. Xương nằm về phía +x của nẹp; `vd` là độ dài vít.
- Các tấm có từ trước (33 tấm): 9 tấm ngoài da hai mặt (cánh tay, khuỷu, cẳng tay, bàn tay, đùi, gối, cẳng chân, bàn chân, bụng và lưng), 8 tấm chi dưới nhìn từ ngoài và từ trong (mã `<vùng>-ben`, `<vùng>-trong`, để riêng cho mẫu cũ của tấm hai mặt không xê dịch; ghép thêm được), 12 tấm xương (khuỷu và gối có thêm góc nhìn từ ngoài), 4 tấm trong bụng. Cột công cụ chia nhóm theo `NHOM` trong `manh.js`, xếp theo trình tự ca mổ; mỗi mảnh nằm đúng một nhóm.
- `manh-them.js`: mảnh cho hình ngoài da (vết thương nặng, mỏm cụt, dẫn lưu, che phủ, nẹp bột), tự nhập vào `manh.js` và mọi tấm dùng `da.js`. `rg` là bề rộng, `lo` là độ loe của phần che. Tên mảnh mới phải có trong `NHOM`.
- `tam.js`: ghép nhiều hình (tối đa 4) cạnh nhau trong một ảnh, lưu ở `S.o`. `tam(S)` trả về đúng dạng một hình nền nên phần vẽ dùng chung. Chỉ hình có `ben` mới lật theo Phải/Trái; cả ảnh dùng chung một bên.
- Chú thích số (`so`) và thước đo (`do`) có ở mọi hình, thêm tại `src/nen/index.js`. `danhSo` đánh lại số khi xóa; lời in dưới ảnh nên chiều cao ảnh lấy từ `cao(nen,S)`, không dùng thẳng `H`. Số đo do người dùng gõ, không phải tỉ lệ thật.
- `om.js`: đứt lìa, mỏm cụt, băng, nẹp bột tự ôm theo ngón ở tấm bàn tay, bàn chân. Trục ngón (`ngon`) và bề ngang theo mức (`than`) khai báo cạnh hình vẽ, gắn vào từng mặt. `it.ng`: 1-5 là ngón, 0 là cả bàn, không có là tự chỉnh. Sửa nét hay chỗ đặt hình thì phải đo lại trục. Ngón chân sát nhau nên có thêm `vien` (viền thật từng ngón): cắt một ngón thì chừa đúng viền ngón bên.
- `tim.js`: ô tìm dụng cụ trong cột công cụ; tên gọi khác của từng mảnh ở `KHAC`, thêm mảnh mới thì nên thêm ở đây.
- Mảnh có trường số mới thì thêm tên trường vào `SO` trong `hinh.js` để tệp mẫu hỏng bị từ chối.
- Đường mổ, đường khâu, vết rách uốn cong bằng `c` (độ vồng ở giữa, 0 là thẳng).

## Blast Radius Matrix
| Phần | Ảnh hưởng | Sai thì sao |
|---|---|---|
| `hinh.js` lật và chữ bên | Mọi ảnh có bên | Nhầm phải/trái |
| `manh.js` thứ tự lỗ nẹp | Mẫu đã lưu | Vít nhảy sang lỗ khác |
| `mau.js`, `hopLe` | Mẫu riêng trên máy người dùng | Mất mẫu cũ |

## Known Issues & Key Decisions
- **Bên phải/trái:** tọa độ mảnh là đúng chỗ nhìn thấy; đổi bên thì `doiBen` soi gương từng mảnh trong mặt của nó. Tệp mẫu luôn lưu theo bên phải và không ghi bên; chưa chọn bên thì không tải được ảnh.
- **Không làm ca dựng sẵn (chốt 01/01/2027):** kho chỉ có tấm trống, người dùng tự ghép. Trước đó có 78 mẫu dựng sẵn, đã bỏ vì hiểu sai ý.
- **Duyệt hình (chốt lại 02/01/2027, thay quyết định không in trước đó):** trạng thái, người và ngày duyệt của từng hình nằm ở `src/duyet.js`, thiếu gì cũng coi là chưa duyệt. Hình chưa duyệt thì `lopDuyet` trong `hinh.js` in "Hình chưa được duyệt" ở dải riêng dưới từng hình, chung cho màn hình và mọi kiểu xuất. Mẫu của người dùng không mang trạng thái này. Sửa nét hình đã duyệt thì trả về chưa duyệt. Hình bụng cần bác sĩ Ngoại tổng hợp duyệt.
- **Đưa lên web:** chủ dự án muốn hoàn thiện kho và công cụ rồi mới đẩy; hỏi trước mỗi lần đẩy.
- **Nguồn hình:** tự vẽ bằng mã, trừ các tấm ngoài da chi dưới và mu bàn tay dùng nét của Servier Medical Art (`src/nen/servier.js`, CC BY 4.0). Giấy phép bắt ghi nguồn và nói có chỉnh, nên `servier()` trong `da.js` gắn `mat.nguon`, `hinh.js` in dòng đó ở góc từng mặt: không được bỏ. Không lấy hình AO hay sách phẫu thuật (bản quyền).
- **Chốt 01/01/2027:** bỏ phần dò HIS, đoạn tường trình soạn sẵn, sổ đo thời gian.
- Bản thử 31/12/2026 nằm ở `luu-tru/`.
- **Tấm ngoài da phải nhìn ra ngay (góp ý 01/01/2027):** mỗi tấm chi vẽ kèm mốc quen mắt (cổ ngực, khung chậu, bàn tay, bàn chân), chừa khoảng trắng giữa hai mặt. Không cắt cụt chỉ còn một đoạn chi.
