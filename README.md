# SOLEVERSE

React + TypeScript + Tailwind CSS (Vite) version of the single-file SOLEVERSE landing page.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
```

## Videos (required)

Copy the six videos into `public/videos/` keeping their names:

```
public/videos/video-01-hero.mp4
public/videos/video-02-brand.mp4
public/videos/video-03-technology.mp4
public/videos/video-04-collection.mp4
public/videos/video-05-product.mp4
public/videos/video-06-footer.mp4
```

## Forms

The contact and newsletter forms validate in the browser. To actually send them, copy
`.env.example` to `.env` and set `VITE_FORM_ACTION` to an endpoint that accepts a JSON POST.

## Structure

```
src/
  App.tsx                    page composition
  index.css                  Tailwind layers + a few base rules / video-mask utilities
  types.ts                   Product, CartItem, ModalState
  data/products.ts           products, sizes
  context/ShopContext.tsx    cart (persisted in localStorage "sv_cart"), drawer, modal state
  hooks/                     nav scroll, GSAP scroll reveal, form handling, reduced motion
  components/                one file per section + shared pieces
tailwind.config.ts           brand colours, fonts, keyframes, `md` = 861px
```
