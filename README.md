# Emote Academy — Web Application

Official Next.js website for **Emote Academy** (*Explore More Through Expression*), built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **GSAP**, and **Lenis** smooth scrolling.

## Folder Structure

```text
├── public/
│   └── images/                  # Local brand, program, mentor & gallery assets
├── src/
│   ├── app/
│   │   ├── art-and-craft/       # Art & Craft program page
│   │   ├── communication/       # English Communication Skills page
│   │   ├── contact/             # Contact form & campus map page
│   │   ├── drama/               # Drama Dynamics program page
│   │   ├── gallery/             # Photo gallery with lightbox
│   │   ├── hypnotism/           # Hypnotism, Mentalism & Street Magic page
│   │   ├── ielts/               # IELTS Preparation page
│   │   ├── programs/            # All Programs index page
│   │   ├── soft-skills/         # Soft Skills Mastery page
│   │   ├── story-telling/       # Story Telling page
│   │   ├── globals.css          # Global styles, theme tokens & loader keyframes
│   │   ├── layout.tsx           # Root layout, fonts (Nunito, Shantell Sans, Jakarta) & Lenis provider
│   │   └── page.tsx             # Home page with EmoteLoader intro & GSAP animations
│   ├── components/
│   │   ├── EmoteLoader.tsx      # Choreographed logo reveal preloader
│   │   ├── InnerPageHeader.tsx  # Shared inner-page breadcrumb & cloud header
│   │   ├── Navbar.tsx           # Responsive floating pill navbar & mobile drawer
│   │   ├── ProgramDetailTemplate.tsx # Reusable program detail layout
│   │   ├── SiteFooter.tsx       # Shared CTA banner & 4-column footer
│   │   └── SmoothScrollProvider.tsx  # Lenis + GSAP ScrollTrigger sync
│   ├── data/
│   │   ├── emoteHomeData.ts     # Home page copy, leadership team, gallery & contact info
│   │   └── programsData.ts      # Structured content for all 7 programs & full gallery
│   └── lib/
│       └── gsap.ts              # Centralized GSAP + ScrollTrigger + useGSAP registration
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm start
```
