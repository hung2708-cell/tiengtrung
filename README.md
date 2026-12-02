# Hán Ngữ Đường (汉语堂) — Web Học Tiếng Trung Toàn Diện

Ứng dụng web học tiếng Trung tổng hợp từ con số 0 đến HSK 6, chạy trực tiếp trên trình duyệt mà không cần cài đặt môi trường hay máy chủ phức tạp.

## Các phân hệ chính

1. **Tổng quan & Lộ trình (HSK 0 → 6)**: Bản đồ học tập trực quan theo 6 giai đoạn, Từ vựng mỗi ngày và thanh tiến độ XP lưu tự động trên trình duyệt (`localStorage`).
2. **Nhập môn Pinyin & Thanh điệu**: Mô phỏng đường cao độ 4 thanh điệu + thanh nhẹ, quy tắc biến điệu (`一`, `不`, hai thanh 3), bảng tương tác 23 thanh mẫu – 36 vận mẫu – 16 âm tiết đọc liền, và công cụ ghép vần phát âm chuẩn (Web Speech API `zh-CN`).
3. **Khóa học HSK 1 → HSK 6**: Hội thoại song ngữ (bật/tắt Pinyin & dịch Việt), nghe từng câu hoặc toàn bài, Flashcard 3D lật thẻ và trắc nghiệm cuối cấp độ.
4. **Ngữ pháp tổng hợp**: Hệ thống gần 30 chuyên đề ngữ pháp trọng tâm từ sơ cấp (`是`, `很`, `的`, `有`, `了`) đến trung – cao cấp (`把`, `被`, `越...越...`, `无论...都...`, `与其...不如...`, hư từ văn ngôn `之/其/所`, thành ngữ 4 chữ), kèm cảnh báo lỗi người Việt hay mắc.
5. **Mô tả cách viết & Bộ thủ**:
   - **Phòng Luyện Viết Mễ Tự Cách (米字格)**: Mô phỏng thứ tự nét động cho hơn 9.000 chữ Hán (qua Hanzi Writer), chế độ luyện nét chấm lỗi trực tiếp và chế độ bút thư pháp tự do hoạt động cả khi ngoại tuyến.
   - **12 nét cơ bản & biến thể**, **7 quy tắc bút thuận vàng**, và **48 bộ thủ Kangxi thông dụng**.
6. **Từ điển Trung – Việt tích hợp**: Tra nhanh theo Chữ Hán, Pinyin không dấu (`nihao`, `xuexi`), âm Hán-Việt hoặc nghĩa tiếng Việt, kèm ô mô phỏng nét viết trực tiếp, cụm từ ghép, ví dụ và Sổ tay từ vựng đã lưu.

## Cách mở sử dụng

- Nhấp đúp trực tiếp vào tệp `index.html` để mở ngay trên Chrome, Edge, Firefox hoặc Safari.
- Phím tắt `/` để nhảy nhanh vào thanh tìm kiếm toàn cục ở mọi màn hình.
