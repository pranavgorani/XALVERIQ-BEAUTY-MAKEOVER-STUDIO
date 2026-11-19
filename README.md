# ELLARA STUDIO — Luxury Beauty, Makeup & Atelier

> *Beauty, Style & Timeless Artistry*

An editorial single-page website for **ELLARA STUDIO**, a luxury bridal and beauty atelier. Built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**, optimized for high performance, accessibility, and instant deployment on **Vercel**.

---

## ✨ Features & Architecture

- **Aesthetic Direction:** Warm ivory/cream palettes, soft blush, terracotta, muted gold accents, and deep espresso brown typography (`Cormorant Garamond` serif and `Jost` sans).
- **Sticky Morphing Navigation:** Transparent over the hero with backdrop blur, smoothly transitions to solid cream on scroll. Features an accessible mobile slide-over drawer and quick "Book Now" CTA.
- **Hero Section:** Full-height cinematic poster with warm editorial lighting, dual CTAs (*Book Your Appointment*, *Explore Our Work*), and animated discovery scroll indicator.
- **Services (01–05):** Numbered cards with smooth hover zoom, tags, duration indicators, and direct link pre-selection to the booking form.
- **Portfolio & Lightbox ("The Ellara Edit"):** Filterable tabs (*All, Bridal, Hair, Makeup, Beauty, Editorial*), dynamic counter (`06 SELECTED LOOKS`), masonry layout, full keyboard-navigable Lightbox modal (Esc, arrow keys, backdrop close), and wide salon interior banner (*A Space For Your Story*).
- **About Studio:** Four feature chips (*Individual consultation, Personalized styling, Considered beauty, Your occasion, your way*), interactive story modal, and Instagram link.
- **Cinematic Film ("A Moment of Ellara"):** Film banner with preview modal and ambient sound badges.
- **FAQ Accordion (01–06):** Smooth animated accordion clarifying appointment policies and consultation availability.
- **Appointment Request Form:** Split layout with atelier details, interactive form validated via `react-hook-form` + `zod`, hidden honeypot field, and demo mode success state.
- **Instagram Grid:** 4-column feed preview with hover overlay *View the moment* and `@yourstudio.demo` handle.
- **Dedicated Privacy Page (`/privacy`):** Full editorial compliance page with back-to-home navigation.
- **Single Source of Truth:** All content, imagery, and copy managed in `src/data/content.ts`.

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run local development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production
```bash
npm run build
npm run start
```

---

## 🌐 Deploy to Vercel

This repository is pre-configured and 100% ready for zero-config deployment on [Vercel](https://vercel.com):

1. Push your repository to GitHub / GitLab / Bitbucket.
2. Import the project into your Vercel Dashboard.
3. Framework Preset: **Next.js**.
4. Click **Deploy**.
