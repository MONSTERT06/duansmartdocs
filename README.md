# 🎓 SMART-DOCS - Sàn Trao Đổi Tài Liệu Sinh Viên

## 📋 Mô tả dự án

**SMART-DOCS** là một nền tảng thương mại điện tử (TMĐT) C2C (Customer to Customer) được thiết kế đặc biệt cho sinh viên để mua bán và trao đổi tài liệu học tập một cách minh bạch, an toàn và hiệu quả.

### 🎯 Mục tiêu

- Giải quyết vấn đề giao dịch tài liệu phân tán qua Facebook/Zalo
- Tạo nền tảng tập trung với cơ chế đánh giá uy tín
- Hỗ trợ cả tài liệu số (PDF, DOCX) và tài liệu vật lý (sách cũ)
- Tích hợp AI để gợi ý tài liệu và định giá thông minh

## ✨ Tính năng chính

### 🔐 Hệ thống Người dùng

- [x] Đăng ký / Đăng nhập
- [x] Phân quyền (Admin, Seller, User)
- [ ] Quản lý hồ sơ cá nhân
- [ ] Lịch sử giao dịch

### 📚 Quản lý Tài liệu

- [x] Đăng tải tài liệu số (PDF, DOCX) với xem trước
- [x] Đăng bán sách giáo trình cũ (kèm hình ảnh, tình trạng)
- [x] CRUD tài liệu
- [x] Tìm kiếm & Lọc nâng cao
- [x] Danh mục theo chuyên ngành

### 🛒 Giỏ hàng & Đơn hàng

- [x] Thêm/xóa/cập nhật số lượng sản phẩm
- [x] Áp dụng mã giảm giá (Voucher)
- [x] Tính toán tổng tiền tự động
- [ ] Xử lý thanh toán (VNPay, MoMo)
- [ ] Theo dõi trạng thái đơn hàng

### 💰 Hệ thống Khuyến mãi

- [x] Tạo mã giảm giá (SMART10, NEWUSER, SAVE20)
- [ ] Chiến dịch giảm giá theo mùa
- [ ] Flash sale
- [ ] Điểm thưởng tích lũy

### 🤝 Trao đổi (Barter)

- [ ] Đăng tài liệu để trao đổi
- [ ] Chat 1-1 để thương lượng
- [ ] Xác nhận trao đổi

### 🤖 Tích hợp AI

- [x] Gợi ý tài liệu dựa trên chuyên ngành
- [ ] Gợi ý mức giá cho sách cũ
- [ ] Chatbot hỗ trợ

### ⭐ Đánh giá & Xếp hạng

- [ ] Rating & Review sản phẩm
- [ ] Điểm uy tín người bán
- [ ] Báo cáo vi phạm

### 📊 Dashboard & Báo cáo

- [ ] Thống kê doanh thu (Admin)
- [ ] Top người bán uy tín
- [ ] Sản phẩm bán chạy
- [ ] Doanh thu cá nhân (Seller)

## 🛠️ Công nghệ sử dụng

### Frontend

- **HTML5** - Cấu trúc trang web
- **CSS3** - Styling với Flexbox, Grid, Animations
- **JavaScript (ES6+)** - Tương tác và xử lý logic
- **Bootstrap 5.3** - Framework responsive
- **Font Awesome 6.4** - Icons
- **Google Fonts** - Typography (Clash Display, Outfit, Space Mono)

### Backend (Dự kiến)

- **PHP** với **Laravel Framework** hoặc **NodeJS**
- **MySQL** - Cơ sở dữ liệu
- **RESTful API** - Giao tiếp giữa Frontend và Backend

### AI Integration

- **TensorFlow.js** hoặc API có sẵn
- **Collaborative Filtering** - Gợi ý tài liệu

## 📁 Cấu trúc thư mục

```
smart-docs/
├── index.html              # Trang chủ
├── login.html              # Đăng nhập
├── register.html           # Đăng ký
├── digital-docs.html       # Danh sách tài liệu số
├── physical-books.html     # Danh sách sách cũ
├── cart.html              # Giỏ hàng
├── checkout.html          # Thanh toán
├── exchange.html          # Trao đổi tài liệu
├── upload.html            # Đăng tải tài liệu
├── dashboard.html         # Dashboard người dùng
├── admin/                 # Trang quản trị
│   ├── dashboard.html
│   ├── users.html
│   ├── products.html
│   └── orders.html
├── style.css              # CSS chính
├── script.js              # JavaScript chính
└── README.md             # File này
```

## 🚀 Cài đặt & Chạy dự án

### Yêu cầu hệ thống

- Web browser hiện đại (Chrome, Firefox, Safari, Edge)
- Code editor (VS Code khuyến nghị)
- XAMPP/Laragon (cho PHP & MySQL)
- Node.js (nếu dùng NodeJS backend)

### Bước 1: Clone repository

```bash
git clone https://github.com/yourusername/smart-docs.git
cd smart-docs
```

### Bước 2: Mở với Live Server

- Mở VS Code
- Cài đặt extension "Live Server"
- Right-click vào `index.html` → "Open with Live Server"

### Bước 3: Cấu hình Backend (Tùy chọn)

```bash
# Nếu dùng PHP Laravel
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate
php artisan serve

# Nếu dùng NodeJS
npm install
npm run dev
```

## 📖 Hướng dẫn sử dụng

### Cho Người mua

1. Đăng ký tài khoản
2. Tìm kiếm tài liệu theo chuyên ngành
3. Thêm vào giỏ hàng
4. Áp dụng mã giảm giá (nếu có)
5. Thanh toán và tải về (tài liệu số) hoặc hẹn gặp (sách giấy)

### Cho Người bán

1. Đăng nhập tài khoản
2. Upload tài liệu với mô tả chi tiết
3. Đặt giá hoặc chọn "Trao đổi"
4. Theo dõi đơn hàng
5. Nhận thanh toán

### Mã giảm giá có sẵn

- `SMART10` - Giảm 10%
- `NEWUSER` - Giảm 15% (người dùng mới)
- `SAVE20` - Giảm 20%

## 🎨 Thiết kế & UX

### Color Palette

- **Primary Blue**: #2563eb
- **Primary Dark**: #1e40af
- **Accent Yellow**: #fbbf24
- **Success Green**: #10b981
- **Danger Red**: #ef4444
- **Dark**: #1f2937

### Typography

- **Display Font**: Clash Display (headings)
- **Body Font**: Outfit (text)
- **Mono Font**: Space Mono (prices, numbers)

### Design Principles

- Modern & Clean aesthetic
- Intuitive navigation
- Mobile-first responsive
- Smooth animations
- High contrast for accessibility

## 📊 Database Schema (Dự kiến)

### Users Table

```sql
- id (PRIMARY KEY)
- name
- email (UNIQUE)
- password
- role (admin, seller, user)
- trust_score
- created_at
- updated_at
```

### Documents Table

```sql
- id (PRIMARY KEY)
- user_id (FOREIGN KEY)
- title
- description
- category
- type (digital/physical)
- file_type (PDF/DOCX)
- file_path
- price
- is_exchangeable
- condition (for physical)
- downloads_count
- rating_avg
- created_at
- updated_at
```

### Orders Table

```sql
- id (PRIMARY KEY)
- user_id (FOREIGN KEY)
- total_price
- discount
- status (pending/completed/cancelled)
- created_at
- updated_at
```

### Reviews Table

```sql
- id (PRIMARY KEY)
- user_id (FOREIGN KEY)
- document_id (FOREIGN KEY)
- rating (1-5)
- comment
- created_at
```

## 🔧 Tính năng đang phát triển

- [ ] Backend API với Laravel/NodeJS
- [ ] Tích hợp thanh toán VNPay, MoMo
- [ ] Real-time chat với Socket.io
- [ ] AI recommendation engine
- [ ] Mobile app (React Native)
- [ ] Admin dashboard với charts
- [ ] Email notifications
- [ ] PDF preview trong browser
- [ ] Multi-language support

## 👥 Team

- **Developer**: [Tên của bạn]
- **Designer**: [Tên của bạn]
- **Project Manager**: [Tên của bạn]

## 📝 License

MIT License - Dự án mã nguồn mở dành cho mục đích học tập

## 📞 Liên hệ

- **Email**: support@smart-docs.com
- **Facebook**: facebook.com/smartdocs
- **GitHub**: github.com/yourusername/smart-docs

## 🙏 Acknowledgments

- Bootstrap Team
- Font Awesome
- Unsplash (for images)
- Google Fonts

---

**Made with ❤️ by Students, for Students**

© 2026 SMART-DOCS - All Rights Reserved
