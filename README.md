# 🥊 ROTTWEILER BOXING — Tactical E-Commerce Website

A modern, high-converting **dark-mode e-commerce web application** for **Rottweiler Boxing**, a premium boxing equipment brand. Built with a Call of Duty (COD) HUD / "Weapon Inspect" aesthetic.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-3D%20Graphics-000000?logo=three.js&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)

---

## ✨ Features

### 🎯 Hero — "Weapon Inspect" Mode
- Interactive **3D Boxing Glove** model (Three.js / React Three Fiber) with smooth OrbitControls
- **Wireframe mode** toggle for tactical X-ray view
- **5 interactive 3D hotspots** revealing technical specs (Knuckle Foam, Wrist Lock, AeroMesh Palm, Carbon Shell, Thumb Guard)
- **COD-style Stat Bars** — Impact Protection (95/100), Wrist Support (92/100), Durability (98/100), Speed/Weight (88/100)
- Audited **Spec Sheet Telemetry Modal**

### 🎨 Product Showcase & Customizer
- **4 Colorways**: Matte Black, Crimson Red, Gunmetal Grey, Stealth Gold
- **3 Sizes**: 12oz, 14oz, 16oz with usage recommendations
- **Feature Comparison Matrix** — Rottweiler APEX-V1 vs Standard Training Gloves (7 metrics)

### 💬 Combat Logs (Reviews)
- Verified fighter reviews styled as **tactical field reports**
- Star rating filters, upvote system, and **review submission modal**

### 🛒 Cart & Checkout
- **Tactical Gear Locker** slide-out cart with quantity management
- Promo code support (`WARZONE10` = 10% off)
- **Multi-step checkout** — Shipping address → Payment authorization
- **Mission Success** order confirmation with confetti, tracking ID, and downloadable invoice

### 🔊 Tactical Audio SFX
- Web Audio API synthesized click, equip, inspect, and success sounds
- Header toggle to mute/unmute

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| **React 18** | UI framework |
| **Vite 5** | Build tool & dev server |
| **Three.js / @react-three/fiber** | Interactive 3D graphics |
| **@react-three/drei** | OrbitControls, ContactShadows |
| **Tailwind CSS 3.4** | Utility-first styling |
| **Lucide React** | Tactical HUD icons |
| **Framer Motion** | Smooth animations |
| **Canvas Confetti** | Order success celebration |
| **Web Audio API** | Synthesized tactical SFX |

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v18+)
- **npm** (v9+)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/rottweiler-boxing.git
cd rottweiler-boxing

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at **http://localhost:3000**

### Production Build

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
rottweiler-boxing/
├── src/
│   ├── components/
│   │   ├── hero/           # 3D Canvas, Hotspots, Stat Bars, Spec Modal
│   │   ├── showcase/       # Product Grid, Comparison Table, Combat Logs
│   │   ├── checkout/       # Cart Drawer, Checkout Modal, Order Confirmation
│   │   ├── layout/         # Navbar, Footer
│   │   └── ui/             # HUD Grid Background
│   ├── context/            # Cart state management (React Context)
│   ├── data/               # Product data, specs, reviews
│   ├── utils/              # Web Audio SFX controller
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css           # Tactical HUD custom styles
├── index.html
├── tailwind.config.js
├── vite.config.js
└── package.json
```

---

## 🎮 Promo Codes

| Code | Discount |
|---|---|
| `WARZONE10` | 10% off |
| `ROTTWEILER10` | 10% off |
| `PRO20` | 20% off |

---

## 📄 License

This project is for demonstration purposes. All rights reserved © 2026 Rottweiler Boxing.
