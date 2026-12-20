# JAMBIRA™ — Flavoured Soda Web Application

Official customer-facing brand website for **JAMBIRA™ Flavoured Soda** by **Aggarwal Soda Pvt. Ltd.** (Mudki, District Ferozepur, Punjab). Built with Next.js (App Router), TypeScript, Tailwind CSS v4, and Framer Motion for fast mobile browsing, smooth animations, and effortless flavour discovery.

> **Har Sip Mein Tazaagi** — *Fresh. Fruity. Feel Alive!*

---

## Key Features

* **Full-Width Storefront Hero:** Uncropped landscape storefront showcase with an adaptive bottom fade into the page theme, paired with an interactive carbonation bubble canvas (`FizzCanvas`) and 3D-tilt bottle spotlight.
* **Custom Glowing Brand Emblem:** Transparent, scalable SVG recreation of the signature JAMBIRA™ J-glass neon mark (`JambiraLogo`).
* **30 Official Flavours Across 3 Ranges:** Filterable catalog covering **Mojito (9)**, **Masala Soda (9)**, and **Refreshers (12)** served in 180ml glass bottles and food-grade plastic packaging.
* **Interactive Craving Picker:** Helps undecided customers pick a drink across four moods (*Icy & Minty*, *Chatpata & Tangy*, *Sweet & Fruity*, *Desi Nostalgia*) with one-tap shuffling.
* **Facebook Reels Showcase:** Dedicated landing-page video gallery featuring **Jambira Talwandi Bhai** reels with direct external launch links.
* **Pop-Out Interactive Imagery (`PopPhotoCard`):** Layered 3D tilt frames with hover sheen sweeps and a full-screen tap-to-zoom lightbox for mobile and desktop.
* **Adaptive Light & Dark Mode:** Seamless theme toggling via `next-themes` and semantic CSS variables (`:root` / `.dark`) for high readability in both themes.
* **Zero-Backend Contact & Suggestions:** Pre-filled email (`mailto:`) and WhatsApp Click-to-Chat flows, one-tap email clipboard copy, and direct Google Maps location links—requiring no server credentials or API keys.
* **Mobile-First Responsive Design:** Optimized for 360px–412px phone screens with 2-column flavour grids, zoom-safe inputs, and reduced-motion support.

---

## Pages & Routes

| Route | Description |
| :--- | :--- |
| `/` | Landing page featuring the landscape storefront banner, signature Mint Mojito showcase, infinite flavour marquee, Facebook Reels gallery, brand pillars, and customer contact section. |
| `/flavors` | Complete 30-flavour menu with category filter tabs (`All`, `Mojito`, `Masala Soda`, `Refreshers`), interactive Craving Picker, and product showcases. |
| `/our-story` | Family origin story, glowing J emblem showcase, glass & food-grade plastic quality standards, and FSSAI certification details. |
| `/contact` | Customer suggestions, feedback, and inquiry page with pre-filled email/WhatsApp dispatch, official contact card, and Google Maps link. |

---

## Tech Stack

* **Framework:** Next.js (App Router) + React + TypeScript
* **Styling:** Tailwind CSS v4 + CSS Custom Properties
* **Animations & Scroll:** Framer Motion, GSAP (`ScrollTrigger`), Lenis Smooth Scroll, HTML5 Canvas
* **Theming:** `next-themes`
* **Icons & Fonts:** `lucide-react`, `Bricolage Grotesque`, `Plus Jakarta Sans`

---

## Project Structure

```text
jambira-web/
├── public/
│   └── images/
│       ├── jambira-outlet-bg.jpg    # Landscape storefront banner (Landing Page)
│       ├── jambira-stall-bg.jpg     # Sunset stall visual (Subpage hero banners)
│       ├── mint-mojito-hero.jpg     # Signature 180ml Mint Mojito bottle
│       ├── lineup-wood-6.jpg        # 6-flavour lineup visual
│       ├── lineup-splash-6.jpg      # Ice splash lineup visual
│       ├── lineup-classic-6.jpg     # Classic 180ml glass bottles lineup
│       ├── summer-promo.jpg         # Summer refreshment visual
│       ├── j-neon-sign.jpg          # Glowing J-glass LED emblem photo
│       └── company-card.jpg         # Official Aggarwal Soda Pvt. Ltd. card
└── src/
    ├── app/
    │   ├── globals.css              # Tailwind v4 setup, theme variables & keyframes
    │   ├── layout.tsx               # Root layout, fonts, ThemeProvider, SmoothScroll
    │   ├── page.tsx                 # Home / Landing page (/)
    │   ├── flavors/
    │   │   └── page.tsx             # 30-flavour catalog & Craving Picker
    │   ├── our-story/
    │   │   └── page.tsx             # Brand story & packaging milestones
    │   └── contact/
    │       └── page.tsx             # Contact & suggestions page
    ├── components/
    │   ├── ContactSection.tsx       # Zero-password email/WhatsApp form & contact cards
    │   ├── FizzCanvas.tsx           # HTML5 Canvas rising carbonation bubbles
    │   ├── Footer.tsx               # Brand footer with FSSAI & CIN info
    │   ├── JambiraLogo.tsx          # Custom glowing J-glass SVG emblem
    │   ├── Navbar.tsx               # Sticky responsive navigation bar
    │   ├── PageHeroBanner.tsx       # Reusable split hero banner for subpages
    │   ├── PopPhotoCard.tsx         # 3D tilt photo frame + tap-to-zoom lightbox
    │   ├── SmoothScroll.tsx         # Lenis inertia scrolling wrapper
    │   ├── ThemeProvider.tsx        # next-themes provider
    │   └── ThemeToggle.tsx          # Animated Sun/Moon theme switcher
    ├── config/
    │   └── brand.ts                 # Single source of truth: company details, 30 flavours & Reels
    └── home/
        ├── DealershipBanner.tsx     # Bottom customer suggestion & WhatsApp CTA banner
        ├── FlavorMarquee.tsx        # Continuous kinetic flavour ticker
        ├── HeroSection.tsx          # Storefront banner + main bottle hero
        ├── ReelsShowcase.tsx        # Dedicated Facebook Reels showcase
        └── RefreshmentStory.tsx     # Brand pillars & summer refreshment spotlight
```

---

## Getting Started

### Prerequisites

* Node.js 18.18+ (or Node.js 20+ recommended)
* npm

### Installation & Local Development

1. **Clone the repository and navigate into the project:**
   ```bash
   git clone <your-repository-url>
   cd jambira-web
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Add brand imagery:**
   Place all required images listed in the Project Structure section inside `public/images/`.

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Testing on a Phone (Same Wi-Fi Network)

```bash
npx next dev -H 0.0.0.0
```

Open the `Network: http://<your-local-ip>:3000` URL printed in the terminal on your smartphone.

### Production Build

```bash
npm run build
npm start
```

---

## Updating Content

All brand metadata, flavour lists, and social links are centralized in `src/config/brand.ts`:

* **`BRAND_INFO`:** Update phone number, email, address, FSSAI license, or CIN.
* **`FLAVOR_CATEGORIES` & `FLAVORS`:** Add, edit, or reorder flavours across `Mojito`, `Masala Soda`, and `Refreshers`.
* **`FACEBOOK_REELS`:** Update or add new Facebook Reel links and titles displayed on the landing page.

---

## Deployment

This project is completely static-friendly with no required environment variables or external database dependencies. To deploy on **Vercel**:

1. Push the repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/).
3. Keep the default Next.js build settings (`npm run build`) and click **Deploy**.

---

## Brand Information

* **Company:** Aggarwal Soda Pvt. Ltd.
* **CIN:** `U56290PB2025PTC066325`
* **FSSAI License:** `1212262410081`
* **Address:** Talwandi Faridkot Road, Opp. Dhaliwal Farm, Distt. Ferozepur, Mudki (Punjab)
* **Customer Care:** +91 75279-12310
* **Email:** aggarwalsodapvtltd@gmail.com