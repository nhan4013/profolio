<div align="center">

# profolio — Retro CRT Terminal Portfolio

**Portfolio lập trình viên phong cách CRT/terminal 3D** — màn hình phosphor xanh trên nền đen, mô phỏng một chiếc màn hình cũ mà bạn có thể "boot in" để duyệt portfolio như một hệ điều hành tí hon.

Xây bằng **Next.js (App Router) · TypeScript · Tailwind CSS · Three.js / React Three Fiber · Framer Motion · Zustand**, export tĩnh và deploy tự động lên **Cloudflare Pages**.

[![Live Demo](https://img.shields.io/badge/live-profolio--4v4.pages.dev-00ff9c?style=flat-square&logo=cloudflare&logoColor=white)](https://profolio-4v4.pages.dev)
[![Next.js](https://img.shields.io/badge/Next.js-14-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-r169-000000?style=flat-square&logo=three.js&logoColor=white)](https://threejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Deploy](https://img.shields.io/github/actions/workflow/status/nhan4013/profolio/deploy.yml?style=flat-square&label=deploy&logo=github)](https://github.com/nhan4013/profolio/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-00ff9c?style=flat-square)](./LICENSE)

[**🖥️ Xem live demo →**](https://profolio-4v4.pages.dev)

</div>

---

## 📑 Mục lục

- [Preview](#-preview)
- [Tính năng](#-tính-năng)
- [Tech stack](#-tech-stack)
- [Yêu cầu môi trường](#-yêu-cầu-môi-trường)
- [Cài đặt & chạy local](#-cài-đặt--chạy-local)
- [Các script npm](#-các-script-npm)
- [Cấu trúc thư mục](#-cấu-trúc-thư-mục)
- [Chỉnh sửa nội dung](#-chỉnh-sửa-nội-dung)
- [Tùy biến giao diện](#-tùy-biến-giao-diện)
- [Deploy (Cloudflare Pages + CI/CD)](#-deploy-cloudflare-pages--cicd)
- [Đóng góp](#-đóng-góp)
- [Tác giả & liên hệ](#-tác-giả--liên-hệ)
- [License](#-license)

---

## 🖼 Preview

> ⚠️ **Placeholder** — thêm ảnh/GIF thật vào `docs/preview.png` (hoặc `docs/preview.gif`) rồi ảnh sẽ tự hiển thị ở đây.

<div align="center">

![Ảnh preview của profolio — màn hình CRT retro với terminal xanh](./docs/preview.png)

*Trải nghiệm 3D (desktop): click vào màn hình CRT để "boot in".*

</div>

**👉 Bản thật đang chạy tại:** <https://profolio-4v4.pages.dev>

---

## ✨ Tính năng

- **Trải nghiệm CRT 3D (desktop)** — cảnh WebGL real-time với một màn hình retro đặt trên bàn. Click để *boot in*: camera zoom vào màn hình và toàn bộ portfolio chạy *bên trong* chiếc CRT như một OS tí hon. Nhấn `Esc` để lùi ra. Lấy cảm hứng từ [henryheffernan.com](https://henryheffernan.com/).
- **2D fallback mượt mà** — thiết bị mobile, `prefers-reduced-motion`, hoặc không hỗ trợ WebGL sẽ nhận trang terminal full-screen. Có nút *lite mode* để chuyển thủ công.
- **Boot sequence intro** — log BIOS/boot giả được gõ ra khi tải trang.
- **Hiệu ứng CRT** — bloom, chromatic aberration, scanlines, noise, vignette (3D) cùng scanline / phosphor text-glow (DOM).
- **Điều hướng kiểu terminal** — mỗi section được đóng khung như một lệnh shell.
- **Âm thanh tổng hợp** — tiếng ù CRT + blip power-on bằng Web Audio API (không cần file asset). Mặc định tắt tiếng, có nút bật, không bao giờ autoplay.
- **Skill meter động**, typewriter cho role, section reveal khi scroll.
- **Responsive & accessible** — tôn trọng `prefers-reduced-motion`.

---

## 🧰 Tech stack

| Hạng mục         | Lựa chọn                                                        |
| ---------------- | -------------------------------------------------------------- |
| Framework        | [Next.js 14](https://nextjs.org/) (App Router, static export)  |
| Ngôn ngữ         | [TypeScript 5](https://www.typescriptlang.org/)                |
| Styling          | [Tailwind CSS 3](https://tailwindcss.com/) + CSS tùy chỉnh     |
| Animation 2D     | [Framer Motion](https://www.framer.com/motion/)                |
| 3D / WebGL       | [Three.js](https://threejs.org/) · [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) · [drei](https://github.com/pmndrs/drei) · [postprocessing](https://github.com/pmndrs/postprocessing) |
| State management | [Zustand](https://github.com/pmndrs/zustand)                   |
| Audio            | Web Audio API (tổng hợp) · [Howler](https://howlerjs.com/)     |
| Fonts            | `VT323` + `Press Start 2P` (Google Fonts)                      |
| Hosting / CI-CD  | [Cloudflare Pages](https://pages.cloudflare.com/) + GitHub Actions |

> **Về model 3D:** chiếc CRT được dựng **thủ tục (procedural)** từ các primitive của Three.js trong `components/three/CrtMonitor.tsx`, nên **không có asset nhị phân** cần tải và tọa độ màn hình luôn chính xác. Nếu muốn dùng model CC0, thả một file `.glb` vào `public/models/`, load bằng `useGLTF` của drei rồi đặt `<Html>` lên mặt màn hình của model.

---

## ⚙️ Yêu cầu môi trường

| Công cụ  | Phiên bản khuyến nghị        |
| -------- | ---------------------------- |
| Node.js  | **≥ 20** (CI dùng Node 20)   |
| npm      | ≥ 10 (đi kèm Node 20)        |
| Git      | Bất kỳ bản gần đây           |

> Dự án export tĩnh (`output: "export"`) nên **không cần server Node khi chạy production** — chỉ cần một static host bất kỳ.

---

## 🚀 Cài đặt & chạy local

```bash
# 1. Clone repo
git clone https://github.com/nhan4013/profolio.git
cd profolio

# 2. Cài dependencies
npm install

# 3. Chạy dev server
npm run dev
```

Mở <http://localhost:3000> trên trình duyệt. Server có hot-reload — cứ sửa file là trang tự cập nhật.

Để chạy thử bản build tĩnh (giống production):

```bash
npm run build     # xuất ra thư mục ./out
npx serve out     # hoặc bất kỳ static server nào, ví dụ: python -m http.server -d out
```

---

## 📜 Các script npm

| Script                      | Mô tả                                                                 |
| --------------------------- | --------------------------------------------------------------------- |
| `npm run dev`               | Chạy dev server tại `http://localhost:3000` (hot reload).             |
| `npm run build`             | Build & export tĩnh ra thư mục `out/`.                                |
| `npm run start`             | Serve bản build production của Next.js.                               |
| `npm run lint`              | Chạy ESLint (`next lint`).                                            |
| `npm run deploy:cloudflare` | Build rồi deploy thẳng `out/` lên Cloudflare Pages qua `wrangler`.    |
| `npm run prepare`           | Cấu hình Git hooks (`core.hooksPath .githooks`) — chạy tự động sau `npm install`. |

---

## 🗂 Cấu trúc thư mục

```text
profolio/
├─ app/
│  ├─ layout.tsx            # fonts + metadata (SEO, OpenGraph)
│  ├─ page.tsx              # render <ExperienceGate/>
│  └─ globals.css           # design system CRT / terminal
├─ components/
│  ├─ ExperienceGate.tsx    # chọn 3D hay 2D theo thiết bị / khả năng
│  ├─ Site2D.tsx            # fallback 2D full-screen
│  ├─ ScreenContent.tsx     # thân portfolio (dùng chung cho 2D + 3D)
│  ├─ BootGate.tsx          # gating cho boot sequence
│  ├─ BootSequence.tsx      # log boot giả gõ dần
│  ├─ AudioManager.tsx      # hum + blip tổng hợp
│  ├─ ErrorBoundary.tsx     # bắt lỗi runtime của cảnh 3D
│  ├─ Nav / Hero / About / Experience / Skills / Projects / Blog / Contact / Footer
│  ├─ TypeWriter.tsx · Section.tsx · CrtOverlay.tsx · ScreenOverlay.tsx · IdleScreen.tsx
│  └─ three/
│     ├─ Scene.tsx          # R3F Canvas, lights, floor
│     ├─ CrtMonitor.tsx     # CRT procedural + <Html> mount portfolio
│     ├─ CameraRig.tsx      # góc intro + zoom click-to-enter
│     ├─ Effects.tsx        # bloom / chromatic aberration / scanline / vignette
│     └─ Overlay3D.tsx      # enter hint, exit, nút sound + lite-mode
├─ data/
│  └─ portfolio.ts          # ← TOÀN BỘ nội dung site
├─ lib/
│  └─ store.ts              # Zustand (entered / muted / loaded)
├─ public/                  # asset tĩnh (audio, ảnh, resume.pdf...)
├─ .github/workflows/
│  └─ deploy.yml            # CI/CD → Cloudflare Pages
├─ next.config.mjs          # output: "export", images.unoptimized
├─ tailwind.config.ts       # palette term.*, keyframes
└─ wrangler.toml            # cấu hình Cloudflare Pages (output dir = out)
```

---

## ✏️ Chỉnh sửa nội dung

Toàn bộ nội dung site nằm trong **một file duy nhất**: [`data/portfolio.ts`](./data/portfolio.ts).

Cập nhật các export sau là cả site tự đổi theo — **không cần sửa component** cho các thay đổi nội dung thông thường:

| Export       | Nội dung                                            |
| ------------ | --------------------------------------------------- |
| `profile`    | Tên, handle, role, location, tagline, email, bio    |
| `socials`    | Link GitHub / LinkedIn / Email                      |
| `skills`     | Nhóm kỹ năng + mức độ (0–100)                        |
| `projects`   | Danh sách dự án (name, description, stack, repo...)  |
| `posts`      | Bài blog (title, date, excerpt, tags)               |
| `experience` | Kinh nghiệm làm việc                                |

Đặt CV vào `public/resume.pdf` để kích hoạt link résumé.

---

## 🎨 Tùy biến giao diện

- **Palette & hiệu ứng** định nghĩa trong `tailwind.config.ts` (các màu `term.*`, keyframes) và `app/globals.css` (overlay CRT, tiện ích glow).
- Đổi biến `--crt-green` trong `app/globals.css` để **re-theme toàn bộ terminal** chỉ với một dòng.

---

## ☁️ Deploy (Cloudflare Pages + CI/CD)

Dự án được export tĩnh (`next build` → thư mục `out/`) và host trên **Cloudflare Pages**.

### 1. Tự động qua GitHub Actions (khuyến nghị)

Mỗi lần push lên nhánh `main` (hoặc chạy thủ công qua *workflow_dispatch*), workflow [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) sẽ:

1. Checkout code, setup Node 20, `npm ci`.
2. `npm run build` → xuất `out/`.
3. Deploy `out/` lên Cloudflare Pages bằng `cloudflare/wrangler-action`.

Cần cấu hình 2 **secret** trong repo (*Settings → Secrets and variables → Actions*):

| Secret                  | Mô tả                                                        |
| ----------------------- | ------------------------------------------------------------ |
| `CLOUDFLARE_API_TOKEN`  | API token có quyền *Cloudflare Pages: Edit*                  |
| `CLOUDFLARE_ACCOUNT_ID` | Account ID của tài khoản Cloudflare                          |

### 2. Deploy thủ công từ máy local

```bash
# Cần đăng nhập wrangler trước: npx wrangler login
npm run deploy:cloudflare
```

Lệnh này build rồi chạy `wrangler pages deploy out --project-name profolio`. Cấu hình project (tên, thư mục output) nằm trong [`wrangler.toml`](./wrangler.toml).

---

## 🤝 Đóng góp

Đây là portfolio cá nhân, nhưng mọi góp ý, báo lỗi hay đề xuất đều được hoan nghênh!

1. **Fork** repo và tạo nhánh mới: `git checkout -b feature/ten-tinh-nang`
2. Commit thay đổi: `git commit -m "Add: mô tả ngắn gọn"`
3. Chạy `npm run lint` để đảm bảo không có lỗi.
4. **Push** và mở **Pull Request** mô tả rõ thay đổi.

Với thay đổi lớn, hãy [mở issue](https://github.com/nhan4013/profolio/issues) để thảo luận trước.

---

## 👤 Tác giả & liên hệ

**Xuan Nhan Pham** ([@nhan4013](https://github.com/nhan4013)) — Full-Stack Software Engineer, Ho Chi Minh City, Vietnam.

- 🌐 Portfolio: <https://profolio-4v4.pages.dev>
- 💼 LinkedIn: <https://www.linkedin.com/in/xnhan0205/>
- ✉️ Email: [xnhan0205@gmail.com](mailto:xnhan0205@gmail.com)
- 🐙 GitHub: [@nhan4013](https://github.com/nhan4013)

---

## 📄 License

Phát hành theo giấy phép **MIT** — xem chi tiết trong file [`LICENSE`](./LICENSE).

© 2026 nhan4013 - Xuan Nhan Pham.
