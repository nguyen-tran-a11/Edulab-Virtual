# EduLab Virtual - Nền tảng học tập trực tuyến

## Tổng quan
EduLab Virtual là nền tảng học tập trực tuyến dành cho học sinh cấp 3 (lớp 10-12), cung cấp nội dung học tập cho 4 môn: Toán, Lý, Hóa, Sinh.

## Cấu trúc dự án

### Trang chính
- `index.html` - Trang chủ với giới thiệu, môn học, tính năng
- `app.js` - Component chính của trang chủ

### Trang môn học
- `physics.html` / `physics-app.js` - Vật lý
- `chemistry.html` / `chemistry-app.js` - Hóa học
- `biology.html` / `biology-app.js` - Sinh học
- `math.html` / `math-app.js` - Toán học

### Tính năng đặc biệt
- `lab.html` / `lab-app.js` - Phòng thí nghiệm ảo 3D
- `chatbot.html` / `chatbot-app.js` - AI Chatbot hỗ trợ học tập
- `teacher-tribute.html` / `teacher-tribute-app.js` - Trang tri ân thầy cô (Ngày 20/11)

### Trang xác thực
- `login.html` / `login-app.js` - Đăng nhập
- `register.html` / `register-app.js` - Đăng ký tài khoản

### Components
- `components/Header.js` - Navigation header
- `components/Hero.js` - Hero section
- `components/SubjectCards.js` - Thẻ môn học
- `components/Features.js` - Tính năng nổi bật
- `components/Footer.js` - Footer
- `components/SubjectLayout.js` - Layout chung cho trang môn học

## Màu sắc chủ đạo
- Primary: #2563eb (Xanh dương)
- Secondary: #f59e0b (Cam vàng)
- Vật lý: #3b82f6
- Sinh học: #10b981
- Hóa học: #f97316
- Toán học: #fbbf24

## Công nghệ
- React 18 (Production)
- TailwindCSS
- Lucide Icons
- AI Integration (invokeAIAgent)

## Tính năng chính
1. Nội dung học tập theo lớp (10, 11, 12)
2. Phòng thí nghiệm ảo với mô phỏng 3D
3. AI Chatbot hỗ trợ 24/7
4. Video bài giảng HD
5. Ngân hàng bài tập phong phú
6. Theo dõi tiến độ học tập
7. Hệ thống đăng ký/đăng nhập với vai trò (Giáo viên/Học sinh)
8. Trang tri ân thầy cô với theme đặc biệt (Ngày 20/11)

## Database
- Sử dụng Trickle Database để lưu trữ:
  - Thông tin người dùng (user)
  - Lời tri ân thầy cô (tribute)
