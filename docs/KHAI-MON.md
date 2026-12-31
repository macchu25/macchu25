# Đưa tranh động lên GitHub của Macchu

1. Giải nén gói và mở repository công khai [macchu25/macchu25](https://github.com/macchu25/macchu25). Nếu chưa có, [tạo repository](https://github.com/new) với chủ sở hữu và tên đều là `macchu25`, chế độ **Public**.
2. Đặt `README.md`, `assets/`, `scripts/` và `.github/` ở thư mục gốc trên nhánh mặc định, rồi commit và push. Chú ý thư mục ẩn `.github/workflows/`. Có thể dùng GitHub Desktop. Nếu đã dùng bản Hắc Kim, lưu lại các chỉnh sửa riêng trước khi thay README và workflow. Bản này sử dụng `scripts/forge.mjs` thay cho `scripts/forge.py`. Hai tệp cũ `scripts/forge.py` và `assets/ma-ton.svg` không còn được gọi.
3. Mở [trang cá nhân](https://github.com/macchu25) để xem ảnh động. Riêng phần banner và ba dự án chỉ cần `README.md` cùng thư mục `assets/`. Bạn không phải bật Actions để ảnh chuyển động.
4. Để cập nhật lịch, vào **Actions → Thượng Cổ Trận Pháp → Run workflow**. Lịch tự động chạy hằng ngày vào 08 giờ 17 phút theo giờ Việt Nam, có thể trễ. Nếu repository cấm ghi vào nhánh mặc định, workflow có thể đọc dữ liệu nhưng không lưu được kết quả. Kiểm tra nhật ký bước lưu khi gặp lỗi.

## Tệp và dữ liệu

- `assets/kiem-khach.gif` là tranh động lặp 8 giây. `assets/kiem-khach.webp` là ảnh gốc, dùng khi trình xem có hỗ trợ và người xem chọn giảm chuyển động. Để luôn dùng GIF, bỏ dòng `<source ...>` trong khối `<picture>`.
- `assets/tu-vi.svg` chứa dữ liệu từ gói Hắc Kim đã lưu ngày 31/12/2026, tương ứng 535 điểm tu vi. Bản này kèm hiệu ứng rồng bay trên lịch ở trình xem hỗ trợ SVG động. Các ô lịch gốc và số liệu thật không thay đổi theo hiệu ứng.
- Workflow dùng Node.js 22 và GITHUB_TOKEN do GitHub cấp, chỉ commit tệp tu vi khi có thay đổi. Tập lệnh không chạy lại phần dựng phim. Khi API lỗi, bảng đã có vẫn được giữ lại.
- Mốc Nguyên Anh là 500 và Hóa Thần là 1.000. Ở mức 535, phần tiến độ trong cảnh giới hiện tại là (535 − 500) / (1.000 − 500) = 7%.
- Để đổi dự án, chỉnh liên kết trong README và chữ trong tệp SVG tương ứng. Khi thay hình, giữ tên tệp hoặc cập nhật đường dẫn của README.
