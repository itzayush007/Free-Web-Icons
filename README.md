<div align="center">

<img src="./assets/icons-header.svg" width="100%" alt="Free Web Icons — SVG Icons Vault & jsDelivr CDN" />

<br />

[![Live Gallery](https://img.shields.io/badge/🚀_Live_Gallery-GitHub_Pages-0ea5e9?style=for-the-badge&logo=githubpages&logoColor=white)](https://itzayush007.github.io/Free-Web-Icons/)
[![SVG Count](https://img.shields.io/badge/🎨_SVG_Icons-155+-22c55e?style=for-the-badge&logo=svg&logoColor=white)](https://itzayush007.github.io/Free-Web-Icons/)
[![CDN](https://img.shields.io/badge/🌐_CDN-jsDelivr-E84D3D?style=for-the-badge&logo=jsdelivr&logoColor=white)](https://www.jsdelivr.com/)
[![Automation](https://img.shields.io/badge/⚙️_Manifest-Auto_Script-7c3aed?style=for-the-badge&logo=nodedotjs&logoColor=white)](#automation--contributing)

</div>

<p align="center"><img src="./assets/icons-divider.svg" width="100%" alt="divider" /></p>

## ⚡ Overview

**Free Web Icons** is a fast, open-source **SVG icon vault** with an interactive web showcase hosted on **GitHub Pages** and delivered globally via **jsDelivr CDN**.

Search, preview in **dark or light mode**, and copy ready-to-use CDN URLs, HTML `<img>` tags, or raw SVG code in **one click**.

> [!TIP]
> Every icon loads with the proper `image/svg+xml` MIME type via jsDelivr — zero rate limits and global edge caching!

<p align="center"><img src="./assets/icons-divider.svg" width="100%" alt="divider" /></p>

## ✨ Highlights

| Feature | Details |
| :--- | :--- |
| 🌐 **Global jsDelivr CDN** | Drop any icon into HTML, React, Next.js, Vue, or mobile apps instantly. |
| 📋 **1-Click Copy** | Copy direct CDN URL, `<img>` tag, or raw SVG markup straight to clipboard. |
| 🔍 **Live Search & Filters** | Social, Books, E-Commerce/Cart, Support, Location & Maps, Code/Dev, QR & Scanner. |
| 🌓 **Dark / Light Preview** | Test icon contrast against both dark and light surfaces. |
| 🔄 **Auto Manifest Sync** | Node.js generator (`generate-icons.js`) + `icons.json` + Windows helper (`update-icons.bat`). |
| 📱 **Responsive Grid** | Smooth gallery layout across mobile, tablet & desktop. |
| 🖥️ **Add to Desktop / PWA** | Install as a standalone app (`manifest.json` + `sw.js`) or download `.url` / `.webloc` / `.desktop` shortcuts. |

<p align="center"><img src="./assets/icons-divider.svg" width="100%" alt="divider" /></p>

## 🚀 Quick Usage

### 1️⃣ HTML `<img>` Tag via jsDelivr CDN *(Recommended)*
```html
<img
  src="https://cdn.jsdelivr.net/gh/itzayush007/Free-Web-Icons@main/discord1.svg"
  alt="Discord"
  width="24"
  height="24"
/>
```

### 2️⃣ GitHub Pages Direct URL
```html
<img
  src="https://itzayush007.github.io/Free-Web-Icons/github1.svg"
  alt="GitHub"
  width="24"
  height="24"
/>
```

### 3️⃣ CSS Background Icon
```css
.icon-github {
  width: 24px;
  height: 24px;
  background-image: url("https://cdn.jsdelivr.net/gh/itzayush007/Free-Web-Icons@main/github1.svg");
  background-size: contain;
  background-repeat: no-repeat;
}
```

### 4️⃣ Fetch Manifest via JavaScript
```js
const res = await fetch("https://itzayush007.github.io/Free-Web-Icons/icons.json");
const icons = await res.json();
console.log(icons);
```

<p align="center"><img src="./assets/icons-divider.svg" width="100%" alt="divider" /></p>

<details>
<summary><b>📂 Click to view Project Structure</b></summary>

```text
Free-Web-Icons/
├── assets/                 # Custom SVG README banner & divider
├── index.html              # Interactive SVG gallery & 1-click copy UI
├── icons.json              # Auto-generated icon manifest list
├── generate-icons.js       # Node.js scanner that generates icons.json
├── update-icons.bat        # Windows 1-click offline updater
├── auto-update-icons.yml   # GitHub Actions workflow template
├── README.md               # Documentation
└── *.svg                   # 155+ lightweight SVG icons (incl. 50 new icons)
```

</details>

<details>
<summary><b>🤝 Automation & Contributing</b></summary>

1. **Fork** this repository.
2. Add clean `.svg` icon files using descriptive kebab-case names (e.g., `arrow-right.svg`).
3. Regenerate the manifest:
   ```bash
   node generate-icons.js
   ```
   *(On Windows, double-click `update-icons.bat`.)*
4. Submit a **Pull Request** describing the icons added.

> **Note:** To enable automatic GitHub Actions runs on every push, place `auto-update-icons.yml` inside `.github/workflows/auto-update-icons.yml`.

</details>

<p align="center"><img src="./assets/icons-divider.svg" width="100%" alt="divider" /></p>

<div align="center">

### 👨‍💻 Maintained by [Ayush Kumar](https://github.com/itzayush007)

*Saved you time? Drop a ⭐ Star to support open-source icons!*

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:22d3ee,50:7c3aed,100:0f172a&height=100&section=footer" width="100%" alt="Footer Wave" />

</div>
