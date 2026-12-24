<div align="center">

# ⚡ Free Web Icons — SVG Icons Vault & CDN Showcase

**A curated collection of 105+ free, lightweight SVG icons with an interactive web gallery, instant jsDelivr CDN links, and 1-click copy.**

[![Live Demo](https://img.shields.io/badge/Live_Gallery-GitHub_Pages-0ea5e9?style=for-the-badge&logo=githubpages&logoColor=white)](https://itzayush007.github.io/Free-Web-Icons/)
[![SVG Count](https://img.shields.io/badge/SVG_Icons-105+-22c55e?style=for-the-badge&logo=svg&logoColor=white)](https://itzayush007.github.io/Free-Web-Icons/)
[![CDN](https://img.shields.io/badge/CDN-jsDelivr-E84D3D?style=for-the-badge&logo=jsdelivr&logoColor=white)](https://www.jsdelivr.com/)
[![Automation](https://img.shields.io/badge/CI-GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)](#automation)

[🚀 **Browse Live Gallery**](https://itzayush007.github.io/Free-Web-Icons/) · [📄 **icons.json Manifest**](https://itzayush007.github.io/Free-Web-Icons/icons.json) · [🐛 **Request an Icon**](https://github.com/itzayush007/Free-Web-Icons/issues)

</div>

---

## 📌 Overview

**Free Web Icons** is a developer-friendly open-source SVG icon vault hosted on GitHub Pages and accelerated by **jsDelivr CDN**. Developers can search, preview (in dark or light mode), and copy production-ready CDN URLs, HTML `<img>` tags, or raw SVG markup in a single click.

---

## ✨ Features

- 🌐 **Instant Global CDN Links** — High-speed `jsDelivr` CDN URLs with proper `image/svg+xml` MIME type and global caching.
- 📋 **1-Click Copy** — Copy direct URLs, ready-to-use `<img>` tags, or raw SVG code straight to your clipboard.
- 🔍 **Live Search & Category Filters** — Quickly find icons by name or category (Social, Books & Docs, Cart & E-Commerce, Help & Support, Location & Maps, Code & Dev, Scanner & QR).
- 🔄 **Automated Manifest Sync** — Powered by `generate-icons.js` (Node.js) and `icons.json`, plus a Windows 1-click helper (`update-icons.bat`) for offline updates.
- 🌓 **Dark / Light Theme Toggle** — Preview how icons look against both dark and light backgrounds.
- 📱 **Fully Responsive** — Clean, modern grid layout across mobile, tablet, and desktop.

---

## 🚀 Quick Usage

Use any icon directly in your **HTML, React, Next.js, Vue, or mobile project** via **jsDelivr CDN** (recommended):

### 1. HTML `<img>` Tag (jsDelivr CDN)
```html
<img
  src="https://cdn.jsdelivr.net/gh/itzayush007/Free-Web-Icons@main/discord1.svg"
  alt="Discord"
  width="24"
  height="24"
/>
```

### 2. GitHub Pages Direct URL
```html
<img
  src="https://itzayush007.github.io/Free-Web-Icons/github1.svg"
  alt="GitHub"
  width="24"
  height="24"
/>
```

### 3. CSS Background Image
```css
.icon-github {
  width: 24px;
  height: 24px;
  background-image: url("https://cdn.jsdelivr.net/gh/itzayush007/Free-Web-Icons@main/github1.svg");
  background-size: contain;
  background-repeat: no-repeat;
}
```

### 4. Programmatic Access via `icons.json`
```js
const res = await fetch("https://itzayush007.github.io/Free-Web-Icons/icons.json");
const icons = await res.json();
console.log(icons);
```

---

## 📂 Project Structure

```text
Free-Web-Icons/
├── index.html              # Interactive SVG gallery & 1-click copy UI
├── icons.json              # Auto-generated icon manifest
├── generate-icons.js       # Node.js script that scans SVGs and builds icons.json
├── update-icons.bat        # Windows 1-click script for local manifest regeneration
├── auto-update-icons.yml   # GitHub Actions workflow template (move to .github/workflows/ to enable auto-runs)
├── README.md               # Documentation
└── *.svg                   # 105+ SVG icon assets
```

---

## 🤝 Automation & Contributing

Want to add new icons?

1. **Fork** this repository.
2. Drop your clean `.svg` icon files into the root folder (use descriptive kebab-case names like `arrow-right.svg`).
3. Run the generator script to update `icons.json`:
   ```bash
   node generate-icons.js
   ```
   *(On Windows, you can also double-click `update-icons.bat`.)*
4. Open a **Pull Request** describing the icons added.

> **Tip:** To trigger automatic `icons.json` updates on every push via GitHub Actions, ensure `auto-update-icons.yml` is placed inside `.github/workflows/auto-update-icons.yml`.

---

## 👨‍💻 Author

**Ayush Kumar** — [@itzayush007](https://github.com/itzayush007)

*Star ⭐ this repo if these icons save you time in your next project!*
