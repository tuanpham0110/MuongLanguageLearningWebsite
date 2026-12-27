# MUONGLAB

Nền tảng học tiếng Mường cho công chức trẻ.

```
Project1/
├── frontend/          React 18 + Vite + React Router (giao diện)
├── backend/           Node.js + Express + Prisma + PostgreSQL (API)
├── api/index.js       điểm vào serverless trên Vercel (dùng lại Express app của backend)
├── scripts/           script build cho Vercel
├── vercel.json        cấu hình deploy (frontend tĩnh + /api/* → backend)
├── docker-compose.yml PostgreSQL cho môi trường dev
└── package.json       script tiện dụng chạy cả hai phần
```

## Chạy lần đầu

Yêu cầu: Node.js ≥ 20, Docker Desktop (để chạy PostgreSQL).

```bash
npm run setup                          # cài thư viện cho backend + frontend
cp backend/.env.example backend/.env   # rồi đặt JWT_SECRET (xem hướng dẫn trong file)
npm run db:up                          # bật PostgreSQL (cổng 5434)
npm run db:migrate                     # tạo bảng (áp các migration có sẵn)
npm run db:seed                        # nạp nội dung bài học
```

## Chạy hằng ngày (2 cửa sổ terminal)

```bash
npm run db:up      # nếu PostgreSQL chưa chạy
npm run dev:api    # backend  → http://localhost:4000/api
npm run dev:web    # frontend → http://localhost:5173  (tự chuyển /api sang backend)
```

Vào [Học thử 5 phút](http://localhost:5173/hoc-thu) để trải nghiệm mà không cần đăng nhập. Đăng ký tài khoản riêng để lưu tiến độ và dùng hạn mức AI riêng.
Trong môi trường phát triển chưa cấu hình SMTP, mã OTP đăng ký và quên mật khẩu được **in ra cửa sổ chạy backend**.

## Kiểm thử

```bash
npm test           # regression/unit; các test DB chỉ chạy khi được bật rõ ràng
npm run build      # build frontend
```

## Cấu hình tính năng tuỳ chọn (`backend/.env`)

| Tính năng | Biến | Ghi chú |
| --- | --- | --- |
| Gửi email OTP thật | `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS` | Gmail → bật xác minh 2 bước → tạo *Mật khẩu ứng dụng*. Dev chưa có SMTP in mã ra console; production thiếu SMTP từ chối đăng ký email và đặt lại mật khẩu bằng 503, vẫn yêu cầu xác thực email. Google/Microsoft đã cấu hình vẫn hoạt động |
| Trợ lý AI "Ếch Mường" | `GEMINI_API_KEY`, `GEMINI_MODEL`, `GEMINI_FALLBACK_MODELS` | Key miễn phí tại aistudio.google.com/apikey. Key chỉ nằm ở backend. Model chính quá tải / bị ngừng thì tự chuyển sang các model dự phòng |
| Đăng nhập bằng Google | `GOOGLE_CLIENT_ID` | OAuth Client ID loại *Web application* (Google Cloud Console → Credentials), thêm tên miền frontend vào *Authorized JavaScript origins*. Để trống thì nút Google không hiện |
| Đăng nhập bằng Microsoft | `MICROSOFT_CLIENT_ID` | App registration trên entra.microsoft.com (nền tảng *Single-page application*, redirect URI = địa chỉ frontend). Để trống thì nút không hiện |
| Đối chiếu bản ghi | `GEMINI_API_KEY` hoặc `SPEECH_API_URL`, `SPEECH_API_KEY` | Gemini chỉ chép lại âm thanh rồi đếm âm tiết trùng chính xác (giữ dấu); tỷ lệ này không đánh giá phát âm hay thanh điệu. `SPEECH_API_URL` gọi dịch vụ riêng, cần kiểm chứng năng lực dịch vụ với chuyên gia |
| Quản trị viên | `npm run admin:grant -- <email>` (trong `backend/`) | Cấp vai trò admin: trang `/quan-tri` (số liệu, người dùng, hộp thư hỗ trợ). `--create "Họ Tên"` để tạo tài khoản mới, `--revoke` để gỡ |
| Email liên hệ công khai | `PUBLIC_SUPPORT_EMAIL` | Để trống để ẩn email. Chỉ dùng hộp thư dự án vì địa chỉ này hiển thị trên website và `/api/meta`. Biến cũ `SUPPORT_EMAIL` được bỏ qua. Tin nhắn hỗ trợ vẫn đến hộp thư quản trị trên website. |

## Deploy (Vercel + Neon)

Phòng chat chung nằm tại `/phong-chat`, dành cho tài khoản đã đăng nhập; trang không còn trong menu nhưng vẫn mở được bằng địa chỉ. Tin nhắn được lưu trong PostgreSQL, tự cập nhật khi đang mở phòng và có thể tải thêm lịch sử. Người gửi có thể gỡ tin của mình; quản trị viên có thể gỡ mọi tin. Tin nhắn hỗ trợ riêng được thông báo bằng bộ đếm trong website, không gửi thông báo qua email.

Chuông thông báo hiển thị tin mới của website cùng số tin chưa đọc của hỗ trợ cá nhân và hộp thư admin; menu có bộ đếm riêng cho hai mục này. Trạng thái đọc được lưu theo tài khoản trên máy chủ, không tính tin của chính mình hay tin đã gỡ. Phòng chat xác nhận tới tin cuối đang xem; hỗ trợ xác nhận các tin hiện trên màn hình khi tab đang được tập trung. Trả lời thành công trong hỗ trợ hoặc hộp thư admin cũng xác nhận các tin đến đã tải lúc bấm gửi, không tính tin tới trong lúc chờ gửi. Các bộ đếm, danh sách hộp thư và dòng tin mới cập nhật ngay sau khi xác nhận thành công; phản hồi tải số cũ không được ghi đè lần làm mới sau đó. Mở danh sách thông báo hoặc tải lịch sử không đánh dấu đã đọc.

Các lần gửi lại dùng cùng `clientMessageId` để trả về tin đã lưu thay vì tạo bản sao. Thứ tự phòng chat dùng `position` do PostgreSQL cấp sau khoá ghi và giữ khoá tới commit, bảo đảm các lần cập nhật không bỏ sót INSERT hoàn thành muộn. Giới hạn API tính theo subject của access token đã xác minh chữ ký; quyền truy cập vẫn được kiểm tra riêng ở middleware xác thực. Yêu cầu chưa đăng nhập dùng giới hạn theo IP.

Bản production chạy tại **https://muonglab.vercel.app**: frontend là file tĩnh, backend chạy dạng serverless function
(`api/index.js`), cơ sở dữ liệu PostgreSQL trên Neon (Singapore).

- Mỗi lần `git push` lên `main`, Vercel chạy `scripts/vercel-build.sh`: tạo Prisma Client → áp migration → nạp lại nội dung
  bài học (không đụng dữ liệu người học) → build frontend.
- Biến môi trường đặt ở Vercel → Settings → Environment Variables (Production): `DATABASE_URL` (chuỗi *pooled* của Neon,
  thêm `&pgbouncer=true`), `DIRECT_URL` (chuỗi trực tiếp, dùng cho migration), `JWT_SECRET`, `NODE_ENV=production`,
  `TRUST_PROXY=true`, `CORS_ORIGIN`, `GEMINI_API_KEY`, và các biến tuỳ chọn ở bảng trên. Đổi biến xong phải **Redeploy**.
- Frontend và API cùng tên miền nên không cần `VITE_API_URL`.

Chi tiết: [backend/README.md](backend/README.md) · [frontend/README.md](frontend/README.md)
