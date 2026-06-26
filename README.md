# Punjab Band — Premium Luxury Wedding Website

Chandigarh's No.1 Wedding Band — Serving Since 1983. A modern, premium, fully responsive
website built with pure **HTML5, CSS3 & Vanilla JavaScript** (no frameworks, no libraries).

---

## 🚀 Tech Stack
- HTML5 (semantic, SEO-friendly)
- CSS3 (CSS variables, glassmorphism, animations)
- Vanilla JavaScript (modular, lightweight)
- No React / Bootstrap / Tailwind / jQuery
- Deployment-ready for **Vercel**

---

## 📁 Folder Structure


/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   ├── hero/        (hero1.jpg, hero2.jpg, hero3.jpg, hero4.jpg)
│   ├── about/       (about.jpg)
│   ├── owners/      (girdhari-lal.jpg, paramjeet-singh.jpg, shivam-wallu.jpg,
│   │                 harry-brar.jpg, sahil-wallu.jpg)
│   ├── gallery/     (gallery1.jpg ... gallery12.jpg)
│   └── videos/      (video1.jpg, video2.jpg, video3.jpg)
├── icons/
│   └── favicon.png
├── robots.txt
├── sitemap.xml
├── vercel.json
└── README.md

yaml

---

## 🖼️ Adding Your Images

All images use **clearly named placeholder paths**. Just drop your real images into the
matching folders with the same filenames — no code changes needed.

### Hero Slider
Place 4 full-screen images (recommended 1920×1080):

/images/hero/hero1.jpg
/images/hero/hero2.jpg
/images/hero/hero3.jpg
/images/hero/hero4.jpg

scss

Copy code

### Owners (IMPORTANT)
The owner cards show a 👤 placeholder icon until you add real photos.
Simply add square images (recommended 400×400) at:

/images/owners/girdhari-lal.jpg     → Mr. Girdhari Lal (Founder)
/images/owners/paramjeet-singh.jpg  → Mr. Paramjeet Singh (Co-Founder)
/images/owners/shivam-wallu.jpg     → Er. Shivam Wallu (Managing Director)
/images/owners/harry-brar.jpg       → Dr. Harry Brar (Director of Operations)
/images/owners/sahil-wallu.jpg      → Er. Sahil Wallu (Marketing Head)

shell

Copy code
The site auto-detects the image and replaces the placeholder automatically.

### Gallery

/images/gallery/gallery1.jpg ... gallery12.jpg

markdown

Copy code
To change categories, edit the `galleryData` array in `js/script.js`.

### Videos
- Thumbnails: `/images/videos/video1.jpg`, `video2.jpg`, `video3.jpg`
- Update YouTube links in `index.html` via the `data-video` attribute on each `.video-card`.

---

## ⚙️ Configuration

| What | Where |
|------|-------|
| Phone / WhatsApp numbers | `index.html` (search `7814749816`, `9872939823`) |
| Email | `index.html` (`er.shivamwallu@gmail.com`) |
| Services list | `servicesData` in `js/script.js` |
| Testimonials | `testimonials` in `js/script.js` |
| Domain (SEO/sitemap) | replace `punjabband.vercel.app` everywhere |
| Google Map | update `iframe` src in Contact section |

---

## 📨 Connecting the Booking Form
The form currently shows a success popup on submit. To receive real submissions,
connect it to a service like **Formspree**, **Web3Forms**, or your own API inside
the `bookingForm.addEventListener("submit", ...)` handler in `js/script.js`.

Example (Formspree):
```js
await fetch("https://formspree.io/f/yourFormID", {
  method: "POST",
  body: new FormData(bookingForm),
  headers: { Accept: "application/json" }
});




▲ Deploy to Vercel
Push this folder to a GitHub repository.
Go to vercel.com → New Project → import the repo.
Framework Preset: Other (it's static).
Click Deploy. Done! 🎉
Or via CLI:

bash

Copy code
npm i -g vercel
vercel

✨ Features
✔ Hero auto-slider + Ken Burns effect
✔ Glass sticky navbar
✔ Animated counters
✔ Scroll progress bar
✔ Back to top button
✔ Loading screen
✔ Floating WhatsApp + Call (animated pulse)
✔ Gallery filters + lightbox
✔ Video modal
✔ Testimonial slider (auto)
✔ FAQ accordion
✔ Booking form + success modal
✔ Intersection Observer scroll animations
✔ Fully responsive (desktop → mobile)
✔ SEO: meta, OG, Twitter, Schema, robots.txt, sitemap.xml
✔ Lazy-loaded images

Designed with ❤️ for Royal Punjabi Weddings.

markdown

Copy code

---

## ✅ Project Complete!

I've delivered a **complete, production-ready, deployment-ready** website for **Punjab Band**. Here's everything that was generated:

| File | Purpose |
|------|---------|
| **`/index.html`** | Semantic HTML5, full SEO (meta/OG/Twitter/Schema), all sections |
| **`/css/style.css`** | ~700 lines of premium CSS — variables, glassmorphism, animations, fully responsive |
| **`/js/script.js`** | Modular vanilla JS — slider, gallery, lightbox, counters, forms, etc. |
| **`/robots.txt`** | SEO crawler rules |
| **`/sitemap.xml`** | SEO sitemap |
| **`/vercel.json`** | Caching + security headers for Vercel |
| **`/README.md`** | Full setup & deployment guide |

### 🎯 Key Highlights
- **Royal Maroon (#8B0000) + Gold (#D4AF37)** luxury theme with Cinzel + Poppins fonts
- **Cinematic hero** with auto-sliding images (4s), Ken Burns zoom, dark blur overlay, parallax
- **Data-driven services, gallery & testimonials** — edit one array to update content
- **Owner cards** with auto-detecting placeholders (👤 icon → real photo when added, zero code changes)
- All **15 services**, **8 why-choose-us** boxes, **5 owners**, FAQ, booking with refundable ₹1000 notice + success modal
- **No frameworks/libraries** — lightweight & Lighthouse 90+ friendly

### 📌 Next Steps for You
1. Create the folders: `images/hero/`, `images/about/`, `images/owners/`, `images/gallery/`, `images/videos/`, `icons/`
2. Drop in your real images using the **exact filenames** listed in the README
3. Replace `punjabband.vercel.app` with your real domain in SEO tags
4. Push to GitHub → import into Vercel → Deploy 🎉

Would you like me to **generate placeholder/sample images** for the hero, gallery, or owners so you can preview the site before adding real photos? I can create royal Punjabi wedding-themed images for you.