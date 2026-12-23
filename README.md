# Giáo dục trí tuệ nhân tạo – Khối 10

Tài liệu tương tác (HTML, CSS, JavaScript thuần, không cần máy chủ, chạy offline) cho chương trình
**Giáo dục AI – Khối 10: Nhận biết và sử dụng AI có trách nhiệm**. Gồm 12 tiết, chia 3 buổi và 7 chuyên đề, bám 4 mạch của Khung nội dung giáo dục AI (QĐ 2422/QĐ-BGDĐT).
Bản chung: không gắn tên trường.

## Các mục

| Mục | Đường dẫn | Nội dung |
|---|---|---|
| Trang chủ | `#home` | 7 chuyên đề theo 4 mạch, lối tắt, quy trình 4 bước học cùng AI, 4 mạch năng lực, 5 bước khi gặp sự cố, cẩm nang, kênh hỗ trợ |
| Chương trình | `#yccd` | Chương trình 12 tiết: mục tiêu, lộ trình 3 buổi, bảng chuyên đề × mã YCCĐ × sản phẩm minh chứng, **tự đánh giá 4 mạch** (Chưa đáp ứng / Đáp ứng / Đáp ứng tốt), khai báo AI 5 mục, phần dành cho giáo viên (căn cứ, tổ chức, công cụ, an toàn, quy trình xử lí sự cố) |
| Bài học | `#baihoc` | 8 bài ứng với CĐ1–CĐ7 (CĐ5 chia 2 phần), mỗi bài có tiết học, YCCĐ, “Thử ngay”, câu hỏi kiểm tra |
| Thực hành | `#thuchanh` | 3 thử thách tính điểm và phiếu nhận thưởng; Rung chuông vàng; 40 hoạt động bám 7 chuyên đề và ôn tập |
| Cẩm nang | `#camnang` | Sách lật 17 trang, nghe đọc, in / lưu PDF |
| Pháp luật | `#phapluat` | Luật TTNT 134/2025, Luật Dữ liệu 60/2024, Luật BVDLCN 91/2025, Luật ANM 116/2025, NĐ 330/2026, QĐ 2422 + đề luyện |
| Hỗ trợ | `#hotro` | 113, 111, 156; lưu bằng chứng; báo cho ai |
| Chứng nhận | `#chungnhan` | Giấy xác nhận (cần 6/8 bài học và 8 hoạt động), cam kết |
| Báo cáo viên | `#baocao` | Chế độ trình chiếu cho giáo viên |

## Hoạt động mới cho Khối 10 (js/k10.js)

- **Ba vai trò của con người** (CĐ1): xếp 9 việc vào vai trò sử dụng, vận hành, kiểm soát.
- **Năm nhóm rủi ro** (CĐ2): xếp 10 tình huống vào 5 nhóm rủi ro.
- **Ma trận rủi ro** (CĐ2): ước lượng khả năng × tác động, đối chiếu với gợi ý, chọn biện pháp, tải phiếu phân tích.
- **Quyền của em với dữ liệu** (CĐ3): xếp 8 tình huống vào quyền tương ứng theo Luật BVDLCN.
- **Khai báo sử dụng AI** (CĐ4): tìm mục thiếu trong 3 bản khai báo, tự viết khai báo 5 mục và tải về.
- **Soi câu trả lời AI** (CĐ5): chạm vào câu sai trong 3 câu trả lời của AI (Lịch sử, Vật lí, Sinh học).
- **Năm công nghệ AI** (CĐ6): nối công nghệ với ví dụ.
- **Huấn luyện mô hình hai vòng** (CĐ6): mô phỏng Teachable Machine, sửa dữ liệu rồi so sánh độ chính xác, tải nhật kí.
- **Xưởng ý tưởng dự án** (CĐ7): chọn đề tài, khung 6 ô, sơ đồ 6 thành phần, nhận xét chéo, tải hồ sơ.

Prompt Lab được nâng lên câu lệnh 5 thành phần (vai trò, nhiệm vụ, bối cảnh, định dạng, giới hạn).

## Sửa nội dung

Toàn bộ nội dung nằm trong `js/data.js`. Muốn ghi tên trường thì điền `site.school`; muốn đổi căn cứ thì sửa `program.basis`.
Tiến độ của học sinh được lưu trong trình duyệt (localStorage, khoá `giaoducai-k10-v1`).

## Rà soát thực hành (12/2026)

Toàn bộ hoạt động thực hành đã được rà lại để bám nội dung Khối 10. Các bài an toàn thông tin chung (soi tin nhắn lừa đảo, “Điện thoại báo động”, dạy AI nhận diện tin lừa đảo, robot né virus, ô chữ mật khẩu) được thay bằng nội dung theo 7 chuyên đề:

- Thêm (js/extra.js): **Quy trình 4 bước học cùng AI** (CĐ5), **Năm tiêu chí chất lượng dữ liệu** (CĐ6), **Dấu hiệu nội dung AI tạo sinh** (CĐ4), **Chọn công cụ theo nhiệm vụ** (CĐ5), **Ghép hình sơ đồ** (sơ đồ 6 thành phần, khung 6 ô, quy trình 4 bước, ma trận rủi ro), **Lật thẻ ghép đôi**, **Xếp chữ thành câu**.
- Đổi nội dung: Tình huống AI 25 giây, Leo thang AI (30 câu), Thật hay Giả (28 + 8 câu), Soi màn hình sản phẩm AI, Dạy AI phân loại cách dùng AI, Vượt chướng ngại vật, Ô chữ KHAI BÁO – RỦI RO, Đuổi hình bắt chữ, Mê cung, Robot thu thập dữ liệu, Nối khái niệm, Đoán chữ, Đoán hình phóng to, Xử lí tình huống.
