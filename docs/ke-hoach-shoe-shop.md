# Kế hoạch website bán giày mới + giày cũ (Next.js + Express + MySQL)

## 1) Mục tiêu MVP (đơn giản, dễ sửa)

- Ưu tiên chạy được nhanh, code dễ đọc, ít phụ thuộc.
- **Trang chủ**: có 3 block theo thứ tự:
  1. Giày cũ (hiện đầu tiên)
  2. Sản phẩm hot
  3. Sản phẩm nổi bật
- **Trang sản phẩm**: danh mục A/B/C/D + lọc + phân trang.
- **Trang tin tức**.
- **Trang liên hệ**.
- **Đăng ký / đăng nhập**.
- **Giỏ hàng**.
- Widget ngoài trang chủ: **Messenger, Zalo, Google Maps**.

---

## 2) Kiến trúc đề xuất (đúng theo yêu cầu)

### Frontend
- Next.js (App Router)
- UI đơn giản: Tailwind hoặc CSS module (tùy bạn)
- Gọi API qua `fetch` đến Express

### Backend
- Express.js
- `mysql2` (không cần ORM để dễ fix)
- JWT cho auth

### Database
- MySQL 8+

---

## 3) Cấu trúc thư mục gợi ý

```txt
shoe-shop/
  frontend/                 # Next.js
    src/
      app/
        page.tsx            # Home
        san-pham/page.tsx
        tin-tuc/page.tsx
        lien-he/page.tsx
        dang-nhap/page.tsx
        dang-ky/page.tsx
        gio-hang/page.tsx
      components/
        home/
          UsedShoesSection.tsx
          HotProductsSection.tsx
          FeaturedProductsSection.tsx
        FloatingContact.tsx # Messenger/Zalo/Map floating
      lib/
        api.ts
  backend/                  # Express
    src/
      app.js
      routes/
        auth.route.js
        product.route.js
        category.route.js
        cart.route.js
        news.route.js
        contact.route.js
      controllers/
      services/
      db/
        pool.js
      middlewares/
        auth.middleware.js
      utils/
        jwt.js
    .env
    package.json
  database/
    schema.sql
```

---

## 4) Database schema tối giản

### Bảng chính
- `users`: tài khoản
- `categories`: A/B/C/D
- `products`: sản phẩm (new/used, hot, featured)
- `product_images`: nhiều ảnh
- `news`: tin tức
- `cart_items`: giỏ hàng
- `contacts`: form liên hệ

### Cột quan trọng (gợi ý)

- `products`
  - `id`, `name`, `slug`, `price`, `sale_price`
  - `condition` (`new` | `used`)
  - `is_hot` (tinyint), `is_featured` (tinyint)
  - `category_id`
  - `stock`, `description`, `created_at`

- `users`
  - `id`, `full_name`, `email` (unique), `password_hash`, `phone`, `role`

- `cart_items`
  - `id`, `user_id`, `product_id`, `quantity`

---

## 5) API endpoints (dễ hiểu)

### Auth
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`

### Product
- `GET /api/products?category=a&condition=used&hot=1&featured=1&page=1`
- `GET /api/products/:slug`
- `GET /api/categories`

### Cart
- `GET /api/cart`
- `POST /api/cart/items`
- `PUT /api/cart/items/:id`
- `DELETE /api/cart/items/:id`

### News
- `GET /api/news`
- `GET /api/news/:slug`

### Contact
- `POST /api/contacts`

---

## 6) UI trang chủ theo đúng yêu cầu

Thứ tự section:
1. **Giày cũ** (first section)
2. **Sản phẩm hot**
3. **Sản phẩm nổi bật**

Ngoài ra nên có:
- Hero banner
- Danh mục nhanh A/B/C/D
- Nút floating:
  - Messenger (link page chat)
  - Zalo (link OA/sđt)
  - Maps (link Google Maps cửa hàng)

---

## 7) Kế hoạch triển khai 7 bước (MVP)

1. Dựng DB + seed 20 sản phẩm mẫu.
2. Viết API product/category/news/contact.
3. Viết auth JWT register/login.
4. Làm trang Home (đủ 3 section đúng thứ tự).
5. Làm trang Products + lọc A/B/C/D + tình trạng mới/cũ.
6. Làm giỏ hàng.
7. Gắn Messenger + Zalo + Maps.

---

## 8) Gợi ý để code “dễ fix”

- Tách rõ `controller -> service -> db` bên Express.
- Không viết SQL trong controller.
- Mỗi API response format thống nhất:

```json
{
  "success": true,
  "data": {},
  "message": "OK"
}
```

- Dùng `.env` cho config:
  - `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD`, `DB_NAME`, `JWT_SECRET`.
- Validate input bằng `zod` hoặc `express-validator`.
- Ghi log lỗi tập trung 1 middleware.

---

## 9) Ước lượng thời gian (1 người)

- Setup + DB + API core: 1.5 - 2 ngày
- FE trang chính + sản phẩm + auth: 2 - 3 ngày
- Cart + tin tức + liên hệ + hoàn thiện: 1.5 - 2 ngày

Tổng MVP: **5 - 7 ngày**.

---

## 10) Giai đoạn sau MVP

- Thanh toán online (VNPAY/MoMo)
- Quản trị admin (CRUD sản phẩm/tin tức)
- Upload ảnh cloud (Cloudinary/S3)
- SEO nâng cao
- Cache danh sách sản phẩm (Redis)

