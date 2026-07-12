<div align="center">

# profolio — Retro CRT Terminal Portfolio

**A green-on-black, CRT/terminal-themed 3D developer portfolio** — a real-time WebGL scene with a retro monitor you can "boot into" and browse like a tiny operating system.

Built with **Next.js (App Router) · TypeScript · Tailwind CSS · Three.js / React Three Fiber · Framer Motion · Zustand**, exported as a static site and auto-deployed to **Cloudflare Pages**.

[![Live Demo](https://img.shields.io/badge/live-profolio--4v4.pages.dev-00ff9c?style=flat-square&logo=cloudflare&logoColor=white)](https://profolio-4v4.pages.dev)
[![Next.js](https://img.shields.io/badge/Next.js-14-000000?style=flat-square&logo=next.js&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-r169-000000?style=flat-square&logo=three.js&logoColor=white)](https://threejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Deploy](https://img.shields.io/github/actions/workflow/status/nhan4013/profolio/deploy.yml?style=flat-square&label=deploy&logo=github)](https://github.com/nhan4013/profolio/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-00ff9c?style=flat-square)](./LICENSE)

[**🖥️ View live demo →**](https://profolio-4v4.pages.dev)

</div>

---

## 📑 Table of Contents

- [Preview](#-preview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Requirements](#-requirements)
- [Getting Started](#-getting-started)
- [npm Scripts](#-npm-scripts)
- [Project Structure](#-project-structure)
- [Editing Content](#-editing-content)
- [Customizing the Look](#-customizing-the-look)
- [Deployment (Cloudflare Pages + CI/CD)](#-deployment-cloudflare-pages--cicd)
- [Contributing](#-contributing)
- [Author & Contact](#-author--contact)
- [License](#-license)

---

## 🖼 Preview

<div align="center">

![profolio preview — a retro 3D CRT monitor showing the terminal boot screen](./docs/preview.png)

*The 3D experience (desktop): click the monitor to "boot in".*

</div>

**👉 Live version:** <https://profolio-4v4.pages.dev>

---

## ✨ Features

- **3D CRT experience (desktop)** — a real-time WebGL scene with a chunky retro monitor sitting on a desk. Click to *boot in*: the camera zooms into the screen and the whole portfolio runs *inside* the CRT like a tiny OS. Press `Esc` to step back out. Inspired by [henryheffernan.com](https://henryheffernan.com/).
- **Graceful 2D fallback** — mobile, `prefers-reduced-motion`, or non-WebGL devices get the full-screen terminal site instead. A *lite mode* button also switches manually.
- **Boot sequence intro** — a fake BIOS/boot log that types out on load.
- **CRT effects** — bloom, chromatic aberration, scanlines, noise, and vignette (3D), plus scanlines / phosphor text-glow (DOM).
- **Terminal-style navigation** — every section is framed as a shell command.
- **Synthesized audio** — a subtle CRT hum + power-on blip via the Web Audio API (no asset files). Muted by default, with a toggle, and never autoplays.
- **Animated skill meters**, typewriter role text, and scroll-reveal sections.
- **Fully responsive & accessible** — honours `prefers-reduced-motion`.

---

## 🧰 Tech Stack

| Concern          | Choice                                                          |
| ---------------- | -------------------------------------------------------------- |
| Framework        | [Next.js 14](https://nextjs.org/) (App Router, static export)  |
| Language         | [TypeScript 5](https://www.typescriptlang.org/)                |
| Styling          | [Tailwind CSS 3](https://tailwindcss.com/) + custom CSS        |
| 2D animation     | [Framer Motion](https://www.framer.com/motion/)                |
| 3D / WebGL       | [Three.js](https://threejs.org/) · [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) · [drei](https://github.com/pmndrs/drei) · [postprocessing](https://github.com/pmndrs/postprocessing) |
| State management | [Zustand](https://github.com/pmndrs/zustand)                   |
| Audio            | Web Audio API (synthesized) · [Howler](https://howlerjs.com/)  |
| Fonts            | `VT323` + `Press Start 2P` (Google Fonts)                      |
| Hosting / CI-CD  | [Cloudflare Pages](https://pages.cloudflare.com/) + GitHub Actions |

> **About the 3D model:** the CRT is built **procedurally** from Three.js primitives in `components/three/CrtMonitor.tsx`, so there are **no binary assets** to download and the screen coordinates are exact. To use a CC0 model instead, drop a `.glb` into `public/models/`, load it with drei's `useGLTF`, and place the `<Html>` screen at the model's screen face.

---

## ⚙️ Requirements

| Tool     | Recommended version         |
| -------- | --------------------------- |
| Node.js  | **≥ 20** (CI uses Node 20)  |
| npm      | ≥ 10 (ships with Node 20)   |
| Git      | Any recent version          |

> The project is statically exported (`output: "export"`), so **no Node server is required in production** — any static host will do.

---

## 🚀 Getting Started

```bash
# 1. Clone the repo
git clone https://github.com/nhan4013/profolio.git
cd profolio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open <http://localhost:3000> in your browser. The dev server has hot reload — edit a file and the page updates automatically.

To try the static build (production-like):

```bash
npm run build     # outputs the ./out directory
npx serve out     # or any static server, e.g. python -m http.server -d out
```

---

## 📜 npm Scripts

| Script                      | Description                                                           |
| --------------------------- | --------------------------------------------------------------------- |
| `npm run dev`               | Start the dev server at `http://localhost:3000` (hot reload).         |
| `npm run build`             | Build & statically export to the `out/` directory.                    |
| `npm run start`             | Serve the Next.js production build.                                   |
| `npm run lint`              | Run ESLint (`next lint`).                                             |
| `npm run deploy:cloudflare` | Build, then deploy `out/` to Cloudflare Pages via `wrangler`.         |
| `npm run prepare`           | Configure Git hooks (`core.hooksPath .githooks`) — runs automatically after `npm install`. |

---

## 🗂 Project Structure

```text
profolio/
├─ app/
│  ├─ layout.tsx            # fonts + metadata (SEO, OpenGraph)
│  ├─ page.tsx              # renders <ExperienceGate/>
│  └─ globals.css           # CRT / terminal design system
├─ components/
│  ├─ ExperienceGate.tsx    # picks 3D vs 2D based on device / capability
│  ├─ Site2D.tsx            # full-screen 2D fallback
│  ├─ ScreenContent.tsx     # the portfolio body (shared by 2D + 3D)
│  ├─ BootGate.tsx          # boot-sequence gating
│  ├─ BootSequence.tsx      # typed fake boot log
│  ├─ AudioManager.tsx      # synthesized hum + blip
│  ├─ ErrorBoundary.tsx     # catches 3D-scene runtime errors
│  ├─ Nav / Hero / About / Experience / Skills / Projects / Blog / Contact / Footer
│  ├─ TypeWriter.tsx · Section.tsx · CrtOverlay.tsx · ScreenOverlay.tsx · IdleScreen.tsx
│  └─ three/
│     ├─ Scene.tsx          # R3F Canvas, lights, floor
│     ├─ CrtMonitor.tsx     # procedural CRT + <Html> mounting the portfolio
│     ├─ CameraRig.tsx      # intro angle + click-to-enter zoom
│     ├─ Effects.tsx        # bloom / chromatic aberration / scanline / vignette
│     └─ Overlay3D.tsx      # enter hint, exit, sound + lite-mode buttons
├─ data/
│  └─ portfolio.ts          # ← ALL site content
├─ lib/
│  └─ store.ts              # Zustand (entered / muted / loaded)
├─ public/                  # static assets (audio, images, resume.pdf, ...)
├─ .github/workflows/
│  └─ deploy.yml            # CI/CD → Cloudflare Pages
├─ next.config.mjs          # output: "export", images.unoptimized
├─ tailwind.config.ts       # term.* palette, keyframes
└─ wrangler.toml            # Cloudflare Pages config (output dir = out)
```

---

## ✏️ Editing Content

All site content lives in **one file**: [`data/portfolio.ts`](./data/portfolio.ts).

Update the exports below and the whole site follows — **no component edits** are needed for normal content changes:

| Export       | Content                                              |
| ------------ | ---------------------------------------------------- |
| `profile`    | Name, handle, role, location, tagline, email, bio     |
| `socials`    | GitHub / LinkedIn / Email links                       |
| `skills`     | Skill groups + levels (0–100)                         |
| `projects`   | Project list (name, description, stack, repo, ...)    |
| `posts`      | Blog posts (title, date, excerpt, tags)               |
| `experience` | Work experience                                       |

Drop your CV at `public/resume.pdf` to enable the résumé link.

---

## 🎨 Customizing the Look

- The **palette & effects** are defined in `tailwind.config.ts` (`term.*` colors, keyframes) and `app/globals.css` (CRT overlays, glow utilities).
- Change the `--crt-green` variable in `app/globals.css` to **re-theme the whole terminal** with a single line.

---

## ☁️ Deployment (Cloudflare Pages + CI/CD)

The project is statically exported (`next build` → the `out/` directory) and hosted on **Cloudflare Pages**.

### 1. Automatic via GitHub Actions (recommended)

On every push to `main` (or a manual *workflow_dispatch*), the workflow [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) will:

1. Check out the code, set up Node 20, run `npm ci`.
2. `npm run build` → produce `out/`.
3. Deploy `out/` to Cloudflare Pages using `cloudflare/wrangler-action`.

You need to configure two **secrets** in the repo (*Settings → Secrets and variables → Actions*):

| Secret                  | Description                                                   |
| ----------------------- | ------------------------------------------------------------ |
| `CLOUDFLARE_API_TOKEN`  | API token with the *Cloudflare Pages: Edit* permission       |
| `CLOUDFLARE_ACCOUNT_ID` | Your Cloudflare account ID                                   |

### 2. Manual deploy from your machine

```bash
# Log in to wrangler first: npx wrangler login
npm run deploy:cloudflare
```

This builds and runs `wrangler pages deploy out --project-name profolio`. The project config (name, output directory) lives in [`wrangler.toml`](./wrangler.toml).

---

## 🤝 Contributing

This is a personal portfolio, but feedback, bug reports, and suggestions are always welcome!

1. **Fork** the repo and create a branch: `git checkout -b feature/your-feature`
2. Commit your changes: `git commit -m "Add: short description"`
3. Run `npm run lint` to make sure there are no errors.
4. **Push** and open a **Pull Request** describing your change.

For larger changes, please [open an issue](https://github.com/nhan4013/profolio/issues) to discuss first.

---

## 👤 Author & Contact

**Xuan Nhan Pham** ([@nhan4013](https://github.com/nhan4013)) — Full-Stack Software Engineer, Ho Chi Minh City, Vietnam.

- 🌐 Portfolio: <https://profolio-4v4.pages.dev>
- 💼 LinkedIn: <https://www.linkedin.com/in/xnhan0205/>
- ✉️ Email: [xnhan0205@gmail.com](mailto:nhanpham4013@gmail.com)
- 🐙 GitHub: [@nhan4013](https://github.com/nhan4013)

---

## 📄 License

Released under the **MIT** license — see the [`LICENSE`](./LICENSE) file for details.

© 2026 nhan4013 - Xuan Nhan Pham.
