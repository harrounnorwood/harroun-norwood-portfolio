# Harroun's Portfolio — Next.js + Tailwind

A personal portfolio site built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**.  
Designed for deployment on **Vercel** (free) or **GitHub Pages** via static export.

---

## Quickstart

### Local development

```bash
# 1. Install dependencies
npm install

# 2. Start dev server (hot reload)
npm run dev

# Open http://localhost:3000
```

### GitHub Codespaces

1. Push this folder to a GitHub repository.
2. Open the repo → click **Code** → **Codespaces** → **New codespace**.
3. In the Codespaces terminal:
   ```bash
   npm install
   npm run dev
   ```
4. Click **Open in Browser** when VS Code shows the port-forwarding toast.

---

## Customising your content

**Almost everything that's on the page lives in one file:**

```
data/content.ts
```

Open it and fill in anything marked `// EDIT ME`:

| Field | What to update |
|---|---|
| `profile.name` | Your full name |
| `profile.email` | Your real email |
| `profile.socials` | LinkedIn, GitHub, Upwork, OnlineJobs.ph URLs |
| `profile.resumeUrl` | Drop `resume.pdf` into `/public` and keep the path as `/resume.pdf` |
| `experience` | Add or remove entries; keep in reverse-chronological order |
| `projects` | Add your real `link` values when projects are live |
| `about.highlights` | Tweak the "at a glance" stats |

---

## Deploying to Vercel (recommended — free, zero config)

1. Push the project to GitHub.
2. Go to [vercel.com](https://vercel.com) → **New Project** → import the repo.
3. Vercel auto-detects Next.js. Hit **Deploy**. Done.
4. Your live URL: `https://your-repo-name.vercel.app`  
   You can also add a custom domain (e.g. `harroun.dev`) for free in Vercel settings.

---

## Deploying to GitHub Pages (static export)

Add this to `next.config.mjs`:

```js
const nextConfig = {
  output: "export",
  reactStrictMode: true,
};
```

Then:

```bash
npm run build   # generates /out folder
```

Push the `/out` folder to the `gh-pages` branch, or use the GitHub Pages action.

---

## Project structure

```
portfolio/
├── app/
│   ├── globals.css       ← dot-grid background, animation keyframes
│   ├── layout.tsx        ← fonts (Plus Jakarta Sans, Inter, IBM Plex Mono) + metadata
│   └── page.tsx          ← assembles all sections
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx          ← animated workflow diagram
│   ├── About.tsx
│   ├── Services.tsx
│   ├── Stack.tsx
│   ├── Experience.tsx    ← timeline with vertical rail
│   ├── Projects.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── data/
│   └── content.ts        ← ⬅  edit this file to update all page content
├── public/
│   └── resume.pdf        ← drop your CV here
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Design tokens

| Token | Hex | Used for |
|---|---|---|
| `canvas` | `#F4F6FB` | Page background (with dot grid) |
| `ink` | `#161A2B` | Headings, body text |
| `muted` | `#5C6580` | Secondary text, labels |
| `surface` | `#FFFFFF` | Cards, nav |
| `action` | `#4C5FD5` | Links, icons, accents |
| `trigger` | `#FF6B4A` | Trigger labels, warm highlights |

Fonts: **Plus Jakarta Sans** (display) · **Inter** (body) · **IBM Plex Mono** (labels, tags)
# harroun-norwood-portfolio
