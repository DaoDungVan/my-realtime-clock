# Đồng hồ thời gian thực

Đồng hồ điện tử realtime nhiều múi giờ, viết bằng Next.js (App Router) + TypeScript. Hiệu ứng flip-digit, nền gradient động, glassmorphism, dark/light mode, và bảng giờ thế giới cập nhật trực tiếp.

Đây là bản viết lại/nâng cấp từ [`realtime.html`](../realtime.html) gốc — giờ dùng `Intl.DateTimeFormat` với timezone IANA thật (thay vì cộng offset thủ công như bản cũ), nên không còn sai lệch giờ mùa hè (DST).

## Chạy thử ở máy

```bash
npm install
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000).

## Cấu trúc chính

- `src/lib/timezones.ts` — danh sách quốc gia/múi giờ hiển thị
- `src/lib/formatTime.ts` — format giờ/ngày theo timezone bằng `Intl`
- `src/lib/useClock.ts` — hook tick mỗi giây, đồng bộ theo mốc giây thật
- `src/components/` — `ClockCard` (đồng hồ chính), `FlipDigits` (hiệu ứng số nhảy), `WorldClocks` (lưới giờ thế giới), `Background` (nền gradient/sao), `ThemeToggle`

Muốn đổi/thêm quốc gia: sửa mảng `TIMEZONES` trong `src/lib/timezones.ts`, dùng tên timezone chuẩn IANA (ví dụ `Europe/Paris`, `Asia/Seoul`...).

## Deploy lên Vercel

Cách nhanh nhất:

1. Đẩy thư mục `clock-app` lên một repo GitHub/GitLab.
2. Vào [vercel.com/new](https://vercel.com/new), import repo đó.
3. Vercel tự nhận diện Next.js, không cần cấu hình gì thêm — bấm **Deploy**.

Hoặc deploy thẳng bằng CLI, không cần tạo repo:

```bash
npm install -g vercel
vercel        # deploy bản preview
vercel --prod # deploy bản production
```

## Build production

```bash
npm run build
npm start
```
