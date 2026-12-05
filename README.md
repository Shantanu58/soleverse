# 👟 SOLEVERSE – Step Into The Future

A modern, responsive landing page for a futuristic sneaker brand. Full-screen video backgrounds, smooth scroll animations, and a working shopping cart, built with **React, TypeScript and Tailwind CSS**.

---

## ✨ Features

- 🎬 **Video backgrounds** in every section, lazy-loaded and paused when off-screen to save bandwidth
- 🎞️ **GSAP scroll animations** with fade-in and staggered reveals
- 🛒 **Working cart drawer** with add, remove, quantity controls and subtotal
- 💾 **Cart saved in localStorage**, so it survives a page refresh
- 🎨 **Product options**: colour swatches, UK sizes 6–11, and quantity picker
- ⚡ **Buy Now** flow with a checkout popup (demo only, no real payments)
- 📩 **Contact and newsletter forms** with validation and status messages
- 📱 **Fully responsive** with a mobile menu and an auto-hiding navbar
- ♿ **Accessibility**: ARIA labels, keyboard-friendly controls, and reduced-motion support
- 🌌 **Floating particle effect** and an animated loading screen

---

## 🛠️ Tech Stack

| Area | Tools |
| --- | --- |
| Framework | React 18 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Build tool | Vite |
| Animation | GSAP + ScrollTrigger |
| State | React Context + `useReducer` |

---

## 🚀 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/YOUR-USERNAME/soleverse.git
cd soleverse
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Add the videos 🎥

Place the six videos in `public/videos/` with these exact names:

```
public/videos/
├── video-01-hero.mp4
├── video-02-brand.mp4
├── video-03-technology.mp4
├── video-04-collection.mp4
├── video-05-product.mp4
└── video-06-footer.mp4
```

> ⚠️ The folder must be `public/videos`, not `src/videos`. Check it by opening
> `http://localhost:5173/videos/video-01-hero.mp4` in your browser.

### 4️⃣ Run the dev server

```bash
npm run dev
```

Open **http://localhost:5173** 🎉

---

## 📜 Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run typecheck` | Run the TypeScript checker only |

---

## 📩 Connecting the Forms

By default the forms validate input but don't send anything. To receive submissions:

1. Copy `.env.example` to `.env`
2. Set your endpoint:

```env
VITE_FORM_ACTION=https://your-endpoint.example.com/submit
```

The forms will then send a JSON `POST` request to that URL. 📬

---

## 📁 Project Structure

```
soleverse/
├── public/
│   └── videos/                 # background videos
├── src/
│   ├── components/             # one file per section + shared UI
│   ├── context/ShopContext.tsx # cart, drawer and modal state
│   ├── hooks/                  # scroll reveal, navbar, forms, reduced motion
│   ├── data/products.ts        # product data
│   ├── lib/                    # helpers (price format, validation)
│   ├── types.ts                # shared TypeScript types
│   ├── App.tsx                 # page layout
│   └── index.css               # Tailwind layers + base styles
├── tailwind.config.ts          # brand colours, fonts, animations
└── vite.config.ts
```

---

## 🎨 Design Notes

- 🟠 Brand colour: `#FF6A00` (orange) on a near-black `#050505` background
- 🔤 Fonts: **Exo 2** for headings and **Inter** for body text
- 📐 Desktop layout starts at **861px** (the `md:` breakpoint in the Tailwind config)

---

## 🚧 Roadmap

- [ ] 💳 Real payment integration
- [ ] 🔎 Working product search
- [ ] 🌐 Deploy to Vercel or Netlify

---

## 👨‍💻 Author

**Shantanu Belsare** – Full Stack Developer (MERN, React, Node.js, Flutter)

- 🐙 GitHub: [@YOUR-USERNAME](https://github.com/YOUR-USERNAME)
- 💼 LinkedIn: [your-profile](https://www.linkedin.com/in/YOUR-PROFILE)
- 📧 Email: your-email@example.com

---

⭐ If you like this project, give it a star on GitHub!
