# Offline News Reader (Ứng dụng đọc tin tức offline)

Đây là một dự án ứng dụng di động đơn giản được xây dựng bằng **React Native** và **Expo**, nhằm hoàn thành bài tập "Offline News Reader". Ứng dụng cho phép người dùng xem tin tức mới nhất từ một API công khai và có khả năng lưu trữ dữ liệu để đọc lại khi không có kết nối Internet.

## ✨ Tính năng chính

- **Tải tin tức từ API**: Ứng dụng kết nối đến Spaceflight News API để lấy danh sách các bài viết mới nhất khi có mạng.
- **Cache dữ liệu offline**: Toàn bộ dữ liệu tin tức được tự động lưu vào bộ nhớ đệm của thiết bị (`AsyncStorage`). Khi mất kết nối Internet, ứng dụng sẽ hiển thị dữ liệu đã lưu gần nhất.
- **Thông báo trạng thái offline**: Một banner thông báo rõ ràng sẽ xuất hiện trên đầu màn hình để người dùng biết họ đang ở chế độ offline.
- **Điều hướng linh hoạt**: Người dùng có thể nhấn vào một bài viết trong danh sách để xem chi tiết nội dung.
- **Xem bài viết gốc**: Tại màn hình chi tiết, có một nút cho phép mở bài viết gốc trong trình duyệt web của thiết bị.

## 🛠️ Công nghệ sử dụng

- **Framework**: React Native with Expo
- **Ngôn ngữ**: TypeScript
- **Điều hướng (Navigation)**: Expo Router
- **Lưu trữ cục bộ (Local Storage)**: `@react-native-async-storage/async-storage`
- **Kiểm tra kết nối mạng**: `@react-native-community/netinfo`

## 🚀 Hướng dẫn cài đặt và chạy dự án

1.  **Tải mã nguồn**:
    Tải và giải nén file ZIP của dự án.

2.  **Di chuyển vào thư mục dự án**:
    Mở Terminal (hoặc PowerShell) và di chuyển vào thư mục gốc của dự án.


3.  **Cài đặt các gói phụ thuộc**:
    Chạy lệnh sau để cài đặt tất cả các thư viện cần thiết.
    npm install

4.  **Chạy ứng dụng**:
    Khởi động server phát triển của Expo.
    npx expo start

5.  **Mở ứng dụng trên máy ảo hoặc thiết bị thật**:
    - Nhấn phím `a` để chạy trên máy ảo Android (cần cài đặt Android Studio).
    - Hoặc, quét mã QR bằng ứng dụng Expo Go trên điện thoại của bạn.