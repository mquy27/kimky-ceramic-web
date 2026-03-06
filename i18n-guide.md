# Hướng Dẫn Toàn Tập: Xây Dựng Tính Năng Đa Ngôn Ngữ (i18n) cho Next.js & Sanity CMS

Tài liệu này giải thích chi tiết về khái niệm, lý thuyết, logic suy nghĩ và các bước thực hiện tính năng chuyển đổi ngôn ngữ (Tiếng Việt / Tiếng Anh) cho dự án Kim Kỳ Ceramic.

---

## 1. Khái Niệm Cơ Bản

**i18n là gì?**
- **i18n** là viết tắt của từ *Internationalization* (chữ *i*, tiếp theo là *18* chữ cái, và kết thúc bằng chữ *n*). 
- Đây là quá trình thiết kế và chuẩn bị phần mềm của bạn để nó có thể hỗ trợ nhiều ngôn ngữ và khu vực khác nhau trên thế giới mà không cần phải thay đổi cấu trúc mã nguồn (codebase) quá nhiều.

**Hai loại nội dung cần dịch trong một trang web:**
Trong một dự án thực tế sử dụng CMS (hệ quản trị nội dung), bạn luôn phải đối mặt với 2 luồng dữ liệu khác biệt:
1. **Nội dung tĩnh (Static Content / UI Strings):** Là những chữ được code cứng trong giao diện web (Ví dụ: Chữ "Trang chủ", nút "Liên hệ", "Bộ sưu tập nổi bật", "Đăng nhập").
2. **Nội dung động (Dynamic Content):** Là nội dung sinh ra từ Database / CMS thay đổi hàng ngày (Ví dụ: Tên sản phẩm, giá bán, bài viết Blog).

---

## 2. Lý Thuyết & Logic Hoạt Động

Để làm đa ngôn ngữ hoạt động trơn tru mà SEO (Google Search) vẫn tốt, nguyên lý bắt buộc của website hiện đại là dựa vào **URL Routing** (Đường dẫn tĩnh).

**Logic người dùng (User Flow):**
- Khi user vào thẳng `domain.com` -> Hệ thống (Middleware) tự động gắn đuôi ngôn ngữ mặc định -> Nhảy qua `domain.com/vi`.
- User bấm nút chuyển sang Tiếng Anh -> Hệ thống đổi URL thành `domain.com/en`.
- Dựa vào cái chữ `/vi/` hay `/en/` (gọi là biến `locale`) trên URL, Web tự biết phải load từ điển nào và gọi nội dung nào trong Database.

**Tại sao lại giải quyết luồng này qua URL?**
- **SEO Mạch Lạc:** Google Bot sẽ hiểu web bạn có 2 trang độc lập (một cho người Việt `domain.com/vi`, một cho người Anh `domain.com/en`).
- **Dễ chia sẻ (Sharable Link):** Nếu bạn gửi link `domain.com/en/product/bowl` cho bạn bè quốc tế, họ bấm vào mở đúng ngôn ngữ tiếng Anh luôn, không cần phải qua bước bấm nút chuyển ngữ thủ công.

---

## 3. Tại Sao Lại Chọn Giải Pháp Này?

Trong dự án này, mình kết hợp **`next-intl`** (cho Frontend Next.js) và **`@sanity/document-internationalization`** (cho Backend Sanity). Tại sao?

### Đối với Frontend (next-intl):
- Là thư viện hỗ trợ App Router (`app/`) xuất sắc nhất của Next.js hiện tại.
- Nó hoạt động tốt trên môi trường **Server Components** (giúp web load nhanh hơn và chuẩn SEO) thay vì phải dồn gánh nặng cho Client trình duyệt.
- Tự động bắt được file từ điển (`vi.json`, `en.json`) dựa theo URL cực kỳ thông minh.

### Đối với Backend Sanity CMS (Document-level translation):
Có 2 cách làm bên CMS: Dịch theo Field (tạo ô nhập Tiếng Việt kế bên ô nhập Tiếng Anh trong cùng 1 trang) và Dịch theo Document (Tạo thành 2 bài viết tách biệt ngầm nối với nhau).
Mình ưu tiên chọn **Document-level** vì:
- **Dễ quản lý layout phức tạp:** Một bài Blog tiếng Việt có thể thiết kế layout có Quote, có Hero Image; nhưng bản tiếng Anh họ có thể muốn viết content ít hơn và thiết kế cấu trúc ảnh khác đi đôi chút. Dịch cấp độ Document giúp 2 phiên bản linh hoạt tách rời nhau.
- **Trải nghiệm người chỉnh sửa (Editor):** Màn hình nhập liệu gọn gàng không bị chèn ép quá nhiều trường (fields) ngôn ngữ gây hoa mắt.

---

## 4. Cách Thực Hiện (Kiến Trúc Tích Hợp)

Quá trình chia thành 3 phần ráp nối với nhau như sau:

### Phase 1: Mở khóa ngôn ngữ bên Sanity
- Cài plugin `@sanity/document-internationalization`.
- Chèn plugin này vào `sanity.config.ts` để kích hoạt giao diện chuyển ngữ ở góc phải Studio.
- Nhét thêm một trường (field) ngầm tên là `language` vào bên trong schema (e.g., `product.ts`, `post.ts`). Nhờ việc này, mọi document khi được tạo đều mang mã vạch (tag) là `"vi"` hay `"en"`.

### Phase 2: Cài đặt hệ thống lõi Next.js & Dịch tĩnh
- **Cấu trúc thư mục:** Chuyển toàn bộ các trang web (page.tsx) nấp dưới thư mục mang tên `[locale]`. (Dấu ngoặc vuông nghĩa là biến động, URL là `/vi/xxx` hay `/en/xxx` nó đều hứng được hết).
- **Middleware:** Nằm gác cổng ở `middleware.ts`, bắt mọi truy cập để đẩy đúng vào folder `[locale]`.
- **Từ điển:** Lập file `messages/vi.json` chứa chữ "Sản phẩm", `en.json` chứa chữ "Products".
- Trên giao diện (như `<Navbar />`), thay vì gõ chữ "Sản phẩm", chúng ta kéo hàm `t('products')` ra. Tùy URL hiện tại mà chữ đó sẽ phun ra chữ VN hay EN.

### Phase 3: Kết nối vạn vật qua GROQ Query
Đây là bước kết nối Data. Giao diện (Next.js) và Cơ sở dữ liệu (Sanity CMS) nói chuyện với nhau ở bước này:

1. Giao diện nhận được URL là `/en/product`. Nó lấy chữ `"en"` nhét vào biến có tên là `locale`.
2. Truyền biến `locale` này cho hệ thống Fetch qua `sanityFetch`.
3. Trong file truy vấn bộ não (GROQ Query), chúng ta gài thẻ xét tuyển:
   ```groq
   *[_type == "product" && language == $locale]
   ```
   *Giải thích: Ê Sanity, lấy cho tôi tất cả product. Nhưng với điều kiện cái mã vạch `language` của product đó phải khớp với cái `$locale` mà User đang gõ trên thanh địa chỉ kia kìa!*

Bằng cách chặn ngay mạch máu GROQ này, giao diện chỉ bao giờ cũng đón được đúng ngôn ngữ mà nó gọi!

---

## Tổng kết Logic Suy Nghĩ

1. **Giao diện:** Chữ tĩnh (JSON Dict) -> Lọc theo URL bằng Middleware.
2. **Dữ liệu CMS:** Chữ động (Sanity) -> Nhân bản bài viết (gắn thẻ ngôn ngữ) -> Truy vấn (GROQ) lọc theo biến `$locale`.
3. **Nút chuyển đổi:** Một cái nút (`LanguageSwitcher`) chỉ đơn giản có nhiệm vụ là "vặn" cái công tắc URL (Từ đường dẫn chứa `vi` sang đường dẫn chứa `en` để hệ thống tự load thay đổi tất cả).

Đây là kiến trúc Enterprise Standard (Chuẩn Doanh Nghiệp) đang được áp dụng rộng rãi cho các dự án đa quốc gia.
