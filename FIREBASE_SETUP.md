# Hướng dẫn cấu hình Firebase

## Bước 1: Tạo Firebase Project

1. Truy cập [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" hoặc chọn project có sẵn
3. Đặt tên project (ví dụ: `bytrashotscore`)
4. Chọn hoặc tắt Google Analytics (tùy chọn)
5. Click "Create project"

## Bước 2: Tạo Realtime Database

1. Trong Firebase Console, chọn **Realtime Database** từ menu bên trái
2. Click **Create Database**
3. Chọn vị trí database (chọn gần nhất với bạn)
4. Chọn chế độ bảo mật:
   - **Test mode**: Cho phép đọc/ghi trong 30 ngày (phù hợp cho development)
   - **Locked mode**: Yêu cầu cấu hình rules (phù hợp cho production)

## Bước 3: Lấy thông tin cấu hình

1. Trong Firebase Console, click vào biểu tượng ⚙️ (Settings) > **Project settings**
2. Cuộn xuống phần **Your apps**
3. Click vào biểu tượng web `</>` để thêm web app
4. Đặt tên app (ví dụ: `BytraShotScore Web`)
5. Copy các thông tin cấu hình

## Bước 4: Cập nhật file config.js

Mở file `src/firebase/config.js` và thay thế các giá trị:

```javascript
const firebaseConfig = {
  apiKey: "AIza...",                    // Từ Firebase Console
  authDomain: "your-project.firebaseapp.com",
  databaseURL: "https://your-project-default-rtdb.firebaseio.com/",  // URL của Realtime Database
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef"
};
```

**Lưu ý quan trọng về databaseURL:**
- URL có dạng: `https://YOUR-PROJECT-ID-default-rtdb.REGION.firebaseio.com/`
- Bạn có thể tìm thấy URL này trong tab Realtime Database của Firebase Console

## Bước 5: Cấu hình Database Rules (Tùy chọn)

Nếu bạn chọn "Locked mode", cần cấu hình rules:

1. Vào **Realtime Database** > **Rules**
2. Cập nhật rules như sau:

```json
{
  "rules": {
    "scores": {
      ".read": true,
      ".write": true
    }
  }
}
```

**Cảnh báo bảo mật:** Rules trên cho phép mọi người đọc/ghi. Để bảo mật hơn, bạn có thể:

- Thêm xác thực Firebase Authentication
- Giới hạn quyền truy cập theo user
- Thêm validation cho dữ liệu

Ví dụ với authentication:

```json
{
  "rules": {
    "scores": {
      ".read": "auth != null",
      ".write": "auth != null"
    }
  }
}
```

## Bước 6: Kiểm tra kết nối

1. Chạy ứng dụng: `npm run dev`
2. Mở trình duyệt và kiểm tra console (F12)
3. Nếu có lỗi, kiểm tra lại:
   - Database URL đúng chưa
   - Rules cho phép đọc/ghi chưa
   - Firebase project đã được tạo đúng chưa

## Troubleshooting

### Lỗi: "Permission denied"
- Kiểm tra Database Rules đã cho phép đọc/ghi chưa
- Đảm bảo database URL đúng

### Lỗi: "Database not found"
- Kiểm tra database URL trong config.js
- Đảm bảo Realtime Database đã được tạo

### Lỗi: "Invalid API key"
- Kiểm tra lại apiKey trong config.js
- Đảm bảo đã copy đúng từ Firebase Console

## Tài liệu tham khảo

- [Firebase Realtime Database Docs](https://firebase.google.com/docs/database)
- [Firebase Web Setup](https://firebase.google.com/docs/web/setup)
