# Wristband App (Hospital Wristbands)

This project is a web application built with **React + TypeScript + Vite** for generating and printing **hospital wristbands** with patient information and barcodes.
It is optimized for **printing**, including rotation, sizing in millimeters, and layout suitable for thermal or wristband printers.

The app uses **JsBarcode** to generate CODE128 barcodes and is deployed on **Netlify**.

---

## ✨ Features

- React + TypeScript + Vite
- Barcode generation using **JsBarcode**
- Print-friendly layout (mm units, no margins)
- Wristband-oriented design (rotated layout)
- Two wristbands per page
- Ready for Netlify deployment

---

## 🧱 Tech Stack

- React
- TypeScript
- Vite
- JsBarcode
- CSS (print-first approach)
- Netlify (hosting & deployment)

---

## 🚀 Local Development

### Install dependencies

```bash
npm install
```

### Start development server

```bash
npm run dev
```

The app will be available at:

```
http://localhost:5173
```

---

## 🖨️ Printing Notes

- Layout uses **millimeters (mm)** to match real wristband sizes.
- Content is rotated using CSS for correct printer orientation.
- Print styles remove margins and shadows automatically.
- Chrome or Edge is recommended for printing.

---

## 📦 Build for Production

```bash
npm run build
```

The production-ready files will be generated in the `dist/` folder.

---

## 🌐 Deploy to Netlify

### Option 1: Netlify UI

1. Go to https://www.netlify.com
2. Create a new site
3. Drag and drop the `dist/` folder
4. Done

---

### Option 2: Netlify with Git Repository

**Build command**
```bash
npm run build
```

**Publish directory**
```text
dist
```

---

### Option 3: Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod --dir=dist
```

---

## ⚙️ Netlify Configuration (Optional)

Create a `netlify.toml` file:

```toml
[build]
  command = "npm run build"
  publish = "dist"
```

---

## 📁 Project Structure

```
wristband-app/
├─ public/
├─ src/
│  ├─ components/
│  ├─ styles/
│  ├─ App.tsx
│  └─ main.tsx
├─ index.html
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
└─ README.md
```

---

## 📄 License

Private / Internal use.