# BytraShotScore - Hệ thống báo điểm bắn súng IoT

Ứng dụng web real-time để quản lý và theo dõi điểm bắn súng sử dụng React.js, Tailwind CSS và Firebase Realtime Database.

## ✨ Tính năng

- 🎯 **Quản lý điểm bắn**: Thêm, sửa, xóa điểm bắn
- 📊 **Thống kê real-time**: Tổng điểm, điểm trung bình, điểm cao nhất/thấp nhất
- 🔄 **Cập nhật real-time**: Tự động cập nhật khi có thay đổi từ Firebase
- 💾 **Lưu trữ đám mây**: Dữ liệu được lưu trữ trên Firebase Realtime Database
- 🎨 **Giao diện đẹp**: Thiết kế hiện đại với Tailwind CSS và hiệu ứng glass morphism

## 🚀 Cài đặt

1. **Cài đặt dependencies:**
```bash
npm install
```

2. **Cấu hình Firebase:**
   - Tạo project mới trên [Firebase Console](https://console.firebase.google.com/)
   - Bật Realtime Database
   - Copy thông tin cấu hình vào file `src/firebase/config.js`

3. **Chạy ứng dụng:**
```bash
npm run dev
```

4. **Build cho production:**
```bash
npm run build
```

## 📁 Cấu trúc dự án

```
BytraShotScore/
├── src/
│   ├── components/
│   │   ├── Header.jsx          # Header với logo và trạng thái kết nối
│   │   ├── Statistics.jsx      # Thống kê điểm bắn
│   │   ├── AddScoreForm.jsx    # Form thêm điểm bắn
│   │   └── ScoreCard.jsx       # Card hiển thị điểm bắn
│   ├── firebase/
│   │   └── config.js           # Cấu hình Firebase
│   ├── App.jsx                 # Component chính
│   ├── main.jsx                # Entry point
│   └── index.css               # Styles với Tailwind
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
└── postcss.config.js
```

## 🔧 Cấu hình Firebase

Mở file `src/firebase/config.js` và thay thế các giá trị sau:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  databaseURL: "YOUR_DATABASE_URL",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

## 📝 Quy tắc Realtime Database

Để bảo mật, bạn nên cấu hình Rules cho Realtime Database:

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

**Lưu ý**: Quy tắc trên cho phép đọc/ghi công khai. Trong môi trường production, bạn nên thêm xác thực.

## 🎨 Tính năng giao diện

- **Glass Morphism**: Hiệu ứng kính mờ hiện đại
- **Gradient Background**: Nền gradient đẹp mắt
- **Responsive Design**: Tương thích mọi thiết bị
- **Smooth Animations**: Hiệu ứng chuyển động mượt mà
- **Color Coding**: Màu sắc theo điểm số (xanh lá > 90, xanh dương > 70, vàng > 50, đỏ < 50)

## 📱 Responsive

Ứng dụng được thiết kế responsive và hoạt động tốt trên:
- Desktop
- Tablet
- Mobile

## 🛠️ Công nghệ sử dụng

- **React 18**: UI framework
- **Vite**: Build tool
- **Tailwind CSS**: Styling
- **Firebase Realtime Database**: Backend và real-time sync

## 📄 License

MIT
