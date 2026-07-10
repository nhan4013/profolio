# profolio — Retro Terminal Portfolio

A green-on-black, CRT/terminal-themed developer portfolio for **Xuan Nhan Pham** ([nhan4013](https://github.com/nhan4013)).
Built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion.

![status](https://img.shields.io/badge/status-online-00ff9c?style=flat-square)

## ✦ Features

- **3D CRT experience** (desktop) — a real-time WebGL scene with a chunky retro
  monitor on a desk. Click it to "boot in": the camera zooms into the screen and
  the whole portfolio runs *on the monitor* like a tiny OS. `Esc` steps back out.
  Inspired by [henryheffernan.com](https://henryheffernan.com/).
- **Graceful 2D fallback** — mobile, reduced-motion, or non-WebGL devices get the
  full-screen terminal site instead. A "lite mode" button also switches manually.
- **Boot sequence intro** — a fake BIOS/boot log that types out on load.
- **CRT effects** — bloom, chromatic aberration, scanlines, noise, vignette (3D)
  plus scanlines / phosphor text-glow (DOM).
- **Terminal navigation** — every section is framed as a shell command.
- **Synthesized audio** — a subtle CRT hum + power-on blip (WebAudio, no asset
  files). Muted by default with a toggle; never autoplays.
- **Animated skill meters**, typewriter role text, scroll-reveal sections.
- **Fully responsive** and **accessible** — honours `prefers-reduced-motion`.

## ✦ Tech stack

| Concern       | Choice                                             |
| ------------- | -------------------------------------------------- |
| Framework     | Next.js 14 (App Router)                            |
| Language      | TypeScript                                         |
| Styling       | Tailwind CSS + custom CSS                          |
| 2D animation  | Framer Motion                                      |
| 3D / WebGL    | Three.js · React Three Fiber · drei · postprocessing |
| State         | Zustand                                            |
| Audio         | Web Audio API (synthesized)                        |
| Fonts         | `VT323` + `Press Start 2P`                         |

> **3D model:** the CRT is built **procedurally** from Three.js primitives
> (`components/three/CrtMonitor.tsx`) so there are no binary assets to download and
> the screen coordinates are exact. To use a CC0 model instead, drop a `.glb` into
> `public/models/`, load it with drei's `useGLTF`, and place the `<Html>` screen at
> the model's screen face.

## ✦ Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts:

```bash
npm run build    # production build
npm run start    # serve the production build
npm run lint     # eslint
```

## ✦ Editing content

All copy lives in **one file** — `data/portfolio.ts`. Update the `profile`,
`socials`, `skills`, `projects`, `posts` and `experience` exports and the whole
site updates. No component edits required for normal content changes.

Drop your CV at `public/resume.pdf` to enable the résumé link.

## ✦ Structure

```
app/
  layout.tsx            # fonts + metadata
  page.tsx              # renders <ExperienceGate/>
  globals.css           # CRT / terminal design system
components/
  ExperienceGate.tsx    # picks 3D vs 2D based on device / capability
  Site2D.tsx            # full-screen 2D fallback
  ScreenContent.tsx     # the portfolio body (shared by 2D + 3D)
  BootGate.tsx          # boot-sequence gating
  AudioManager.tsx      # synthesized hum + blip
  Nav / Hero / About / Experience / Skills / Projects / Blog / Contact / Footer
  three/
    Scene.tsx           # R3F Canvas, lights, floor
    CrtMonitor.tsx      # procedural CRT + <Html> screen mounting the portfolio
    CameraRig.tsx       # intro angle + click-to-enter zoom
    Effects.tsx         # bloom / chromatic aberration / scanline / vignette
    Overlay3D.tsx       # enter hint, exit, sound + lite-mode buttons
lib/store.ts            # Zustand (entered / muted / loaded)
data/portfolio.ts       # ← all site content
```

## ✦ Customising the look

The palette and effects are defined in `tailwind.config.ts` (`term.*` colors,
keyframes) and `app/globals.css` (CRT overlays, glow utilities). Change
`--crt-green` in `globals.css` to re-theme the whole terminal.
