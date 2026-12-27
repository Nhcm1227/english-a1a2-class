# Website dạy tiếng Anh A1–A2 cho học viên Trung Quốc

Web tĩnh (HTML/CSS/JS thuần, không cần cài đặt hay build). Chạy trực tiếp trên GitHub Pages.

## Có gì trong web?
- **Trang chủ (`index.html`)**: bài thi đầu vào 64 câu (từ vựng, ngữ pháp, đọc hiểu, nghe và nghe-chép), phủ Pre-A1 đến B1, tự chấm, gợi ý trình độ Pre-A1 / A1 / A2 / B1, gửi kết quả cho giáo viên.
- **Bài học (`lessons.html`)**: 5 bài mẫu (Chào hỏi, Số & giờ, Sinh hoạt hằng ngày, Đồ ăn thức uống, Gia đình & bạn bè). Mỗi bài dài **90 phút** gồm 5 giai đoạn có đồng hồ đếm giờ: Khởi động 10' → Giới thiệu từ mới 20' → Luyện tập có kiểm soát 25' → Luyện nói 20' → Ôn tập & quiz 15'.
- Thẻ từ vựng có phát âm, bài tập nối từ / trắc nghiệm / điền từ, ghi chú cho giáo viên (tick “Show teacher notes”).
- **Công cụ giáo viên (`teacher.html`)**: dán “mã kết quả” của học viên để xem điểm chi tiết.
- Giao diện tiếng Anh kèm chú thích tiếng Trung giản thể và pinyin, chữ lớn, dùng tốt trên điện thoại.

## 1. Đưa lên GitHub Pages
1. Tạo repo trên GitHub (Pages miễn phí yêu cầu repo **Public**), ví dụ `english-a1a2-class`.
2. Tải toàn bộ thư mục này lên repo (nhánh `main`, các file nằm ở thư mục gốc, kể cả `.nojekyll`).
3. Vào **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
4. Sau 1–2 phút web chạy tại: `https://TEN-GITHUB.github.io/TEN-REPO/` (gửi link này cho học viên).

## 2. Nhận kết quả vào Google Sheet (làm 1 lần)
Mỗi học viên làm xong bấm **Send result** → một dòng mới (tên, liên hệ, trình độ, điểm từng phần, đáp án) xuất hiện trong Google Sheet của bạn.
1. Tạo một Google Sheet mới (sheets.new).
2. Menu **Extensions (Tiện ích mở rộng) → Apps Script**, xóa code mẫu, dán toàn bộ nội dung file `apps-script/Code.gs`, bấm Save.
3. **Deploy → New deployment → loại Web app → Execute as: Me → Who has access: Anyone → Deploy**, cấp quyền khi Google hỏi.
4. Copy **Web app URL** (dạng `https://script.google.com/macros/s/.../exec`), dán vào `SHEET_URL` trong `js/config.js`, commit.
5. Tự làm thử 1 bài thi, kiểm tra Sheet có dòng mới.

Dòng tiêu đề tự tạo ở lần gửi đầu tiên. Link Apps Script chỉ cho phép *ghi thêm dòng*, không đọc được Sheet của bạn.

**Cách thay thế:** gửi về email qua Web3Forms (đặt `FORM_ACCESS_KEY`, xem chú thích trong `js/config.js`).

**Dự phòng:** nếu chưa cấu hình hoặc mạng lỗi, học viên có thể **Copy code** / **Download** “mã kết quả” gửi cho bạn qua WeChat/Zalo. Dán mã vào trang `teacher.html` để đọc.

## 3. Sửa / thêm bài học
- Bài học nằm trong `data/lessons-data.js`. Copy nguyên một khối `{ id: ..., ... }`, đổi `id`, tiêu đề, từ vựng (`vocab`: tiếng Anh, tiếng Trung, pinyin, ví dụ, emoji), hội thoại, câu trắc nghiệm (`mc`, `a` là số thứ tự đáp án đúng bắt đầu từ 0), câu điền từ (`fill`), hoạt động nói (`speaking`), câu nghe (`listen`). Bài mới tự xuất hiện trong danh sách.
- Câu hỏi bài thi đầu vào: `data/test-data.js`. Mỗi câu có `sec` (phần), `lv` (độ khó), `o` (đáp án), `a` (đáp án đúng). Ngưỡng xếp loại (`LEVELS`, cuối file đó: đạt % tổng điểm và đúng ít nhất 50% câu của mức đó).
- Thời gian mỗi giai đoạn: `js/lesson.js` (biến `STAGES`, mục `min`).
- Giới hạn thời gian làm bài thi: `TEST_MINUTES` trong `js/config.js` (0 = không giới hạn).

## 4. Gợi ý dạy hiệu quả
- Cho học viên làm thi đầu vào **trước buổi 1**, xem trình độ rồi xếp nhóm.
- Mỗi buổi chiếu màn hình bài học, bấm “Start” và theo đồng hồ; chuông nhắc khi hết giờ mỗi giai đoạn.
- Phát âm dùng giọng đọc của trình duyệt (Chrome/Edge/Safari). Nếu không nghe thấy tiếng, kiểm tra âm lượng hoặc đổi trình duyệt.
- Điểm quiz mỗi bài lưu trên máy của học viên (trình duyệt), không gửi về cho bạn.
