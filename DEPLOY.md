# Hướng dẫn Deploy lên Hosting

## 📦 File đã build

Sau khi chạy `npm run build`, các file đã được tạo trong thư mục `dist/`. Đây là các file bạn cần upload lên hosting.

## 📁 Cấu trúc thư mục dist

```
dist/
├── index.html          # File HTML chính
├── assets/
│   ├── index-*.js      # File JavaScript đã được minify
│   ├── index-*.css     # File CSS đã được minify
│   └── fa-*.woff2      # Font Awesome fonts
```

## 🚀 Các cách deploy

### 1. Deploy lên Firebase Hosting (Khuyến nghị)

Firebase Hosting là lựa chọn tốt nhất vì bạn đã dùng Firebase Realtime Database.

#### Bước 1: Cài đặt Firebase CLI
```bash
npm install -g firebase-tools
```

#### Bước 2: Đăng nhập Firebase
```bash
firebase login
```

#### Bước 3: Khởi tạo Firebase Hosting
```bash
firebase init hosting
```

Chọn:
- Use an existing project: Chọn project `bytradevices`
- Public directory: `dist`
- Configure as a single-page app: `Yes`
- Set up automatic builds: `No`

#### Bước 4: Deploy
```bash
firebase deploy --only hosting
```

Sau khi deploy, bạn sẽ nhận được URL như: `https://bytradevices.web.app`

---

### 2. Deploy lên Netlify

#### Cách 1: Kéo thả thư mục dist
1. Truy cập [Netlify](https://www.netlify.com/)
2. Đăng nhập/Đăng ký
3. Kéo thả thư mục `dist` vào Netlify
4. Hoàn tất!

#### Cách 2: Sử dụng Netlify CLI
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

---

### 3. Deploy lên Vercel

#### Cách 1: Kéo thả thư mục dist
1. Truy cập [Vercel](https://vercel.com/)
2. Đăng nhập/Đăng ký
3. Kéo thả thư mục `dist` vào Vercel
4. Hoàn tất!

#### Cách 2: Sử dụng Vercel CLI
```bash
npm install -g vercel
cd dist
vercel --prod
```

---

### 4. Deploy lên GitHub Pages

#### Bước 1: Tạo file `.nojekyll` trong thư mục dist
```bash
touch dist/.nojekyll
```

#### Bước 2: Cấu hình base path trong vite.config.js
Thêm vào `vite.config.js`:
```javascript
export default defineConfig({
  base: '/BytraShotScore/', // Thay bằng tên repo của bạn
  plugins: [react()],
})
```

Sau đó build lại:
```bash
npm run build
```

#### Bước 3: Upload lên GitHub
1. Tạo repository trên GitHub
2. Upload toàn bộ nội dung thư mục `dist` vào repository
3. Vào Settings > Pages
4. Chọn branch và folder
5. Lưu lại

---

### 5. Deploy lên hosting thông thường (cPanel, FTP, etc.)

1. **Upload toàn bộ nội dung** trong thư mục `dist` lên thư mục public của hosting (thường là `public_html` hoặc `www`)

2. **Cấu hình .htaccess** (nếu dùng Apache):
   Tạo file `.htaccess` trong thư mục `dist` với nội dung:
   ```apache
   <IfModule mod_rewrite.c>
     RewriteEngine On
     RewriteBase /
     RewriteRule ^index\.html$ - [L]
     RewriteCond %{REQUEST_FILENAME} !-f
     RewriteCond %{REQUEST_FILENAME} !-d
     RewriteRule . /index.html [L]
   </IfModule>
   ```

3. **Đảm bảo hosting hỗ trợ SPA** (Single Page Application)

---

## ⚙️ Cấu hình quan trọng

### Firebase Realtime Database Rules

Đảm bảo Rules cho phép đọc/ghi:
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

### CORS (nếu cần)

Nếu gặp lỗi CORS, cấu hình trong Firebase Console:
- Vào Project Settings > General
- Thêm domain của bạn vào Authorized domains

---

## 🔍 Kiểm tra sau khi deploy

1. ✅ Kiểm tra ứng dụng có load được không
2. ✅ Kiểm tra đăng nhập hoạt động
3. ✅ Kiểm tra kết nối Firebase
4. ✅ Kiểm tra hiển thị điểm bắn real-time
5. ✅ Kiểm tra responsive trên mobile

---

## 📝 Lưu ý

- **Không commit thư mục `dist`** vào git (đã có trong .gitignore)
- **Build lại** mỗi khi có thay đổi code: `npm run build`
- **Kiểm tra file size**: File build đã được optimize và minify
- **HTTPS**: Đảm bảo hosting hỗ trợ HTTPS (Firebase, Netlify, Vercel đều có HTTPS miễn phí)

---

## 🆘 Troubleshooting

### Lỗi: "Cannot GET /path"
- Đảm bảo đã cấu hình redirect về `index.html` cho SPA

### Lỗi: Firebase không kết nối được
- Kiểm tra Firebase config trong `src/firebase/config.js`
- Kiểm tra Database Rules
- Kiểm tra CORS settings

### Lỗi: Font Awesome không hiển thị
- Đảm bảo các file font trong `dist/assets/` được upload đầy đủ
- Kiểm tra đường dẫn trong CSS

---

## 📞 Hỗ trợ

Nếu gặp vấn đề, kiểm tra:
1. Console của browser (F12)
2. Network tab để xem request có thành công không
3. Firebase Console để xem logs
