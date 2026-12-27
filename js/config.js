/* ============================================================
   CẤU HÌNH GIÁO VIÊN / TEACHER CONFIG  (chỉ sửa file này)
   ============================================================
   Để nhận kết quả bài thi về email, hãy:
   1. Vào https://web3forms.com (miễn phí) → nhập email của BẠN → nhận "Access Key" qua email.
   2. Dán Access Key vào FORM_ACCESS_KEY bên dưới.
   (Hoặc dùng Formspree: đặt FORM_ENDPOINT = "https://formspree.io/f/xxxxxx" và để FORM_ACCESS_KEY trống.)
   Nếu chưa cấu hình, học viên vẫn nhận được "mã kết quả" để copy/tải về gửi cho bạn.
   KHÔNG ghi email cá nhân trực tiếp vào mã nguồn công khai.
   ============================================================ */
window.SITE_CONFIG = {
  TEACHER_NAME: "Teacher Minh",
  SITE_TITLE: "English Class A1–A2",

  // CÁCH 1 (khuyên dùng): ghi vào Google Sheet. Dán "Web app URL" của Apps Script (xem README).
  SHEET_URL: "",

  // CÁCH 2 (tùy chọn): gửi email qua dịch vụ form. Dịch vụ nhận form. Mặc định: Web3Forms.
  FORM_ENDPOINT: "https://api.web3forms.com/submit",
  FORM_ACCESS_KEY: "PASTE_YOUR_ACCESS_KEY_HERE",   // <-- ĐỔI DÒNG NÀY

  // Giới hạn thời gian bài thi (phút). 0 = không giới hạn.
  TEST_MINUTES: 0
};
