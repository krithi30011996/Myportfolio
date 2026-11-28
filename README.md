<h1 align="center">Kavipriya — Full Stack Developer Portfolio</h1>

<p align="center">
  <img src="./portfolio-app/public/og-image.png" alt="Kavipriya — Full Stack Developer Portfolio Banner" width="100%" />
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</p>

<p align="center">
  Personal developer portfolio built with Next.js App Router, TypeScript, and a custom dark-navy editorial theme — showcasing my full-stack projects, technical skills, credentials, and contact channels.
</p>

<p align="center">
  <a href="https://kavipriya.in">🌐 Live Website</a> •
  <a href="https://www.linkedin.com/in/kavipriya-magalingam/">💼 LinkedIn</a> •
  <a href="https://github.com/krithi30011996">🐙 GitHub</a> •
  <a href="mailto:kavipriyamagalingam@gmail.com">📧 Email</a>
</p>

---

## 📖 Overview

This repository contains the source code for **[kavipriya.in](https://kavipriya.in)**, my personal Full Stack Developer portfolio. It is designed to present my work, engineering stack, internship experience, and certifications in a clean, responsive, and search-engine-optimized web application.

---

## ✨ Key Features

- **Dark Navy & Blue Editorial Theme:** Custom CSS palette (`#000521`, `#020C47`, `#011F65`, `#0E4EB2`, `#2078CF`, `#E8F0FF`) paired with `Cormorant Garamond` and `JetBrains Mono` via `next/font/google`.
- **Interactive Sections:** Hero, About Me, Technical Skills, Featured Projects, Credentials & Milestones (with interactive certificate previews), and Contact.
- **Responsive Design:** Mobile-friendly navigation drawer and adaptive card layouts across desktop, tablet, and mobile viewports.
- **Contact Form & Resume:** Integrated Web3Forms contact submission and direct PDF resume download.
- **SEO & Social Sharing:**
  - Canonical metadata, Open Graph, and Twitter Card tags (`1200 × 630` custom OG banner)
  - Dynamic `sitemap.xml` and `robots.txt` via Next.js App Router conventions
  - Valid `Person` JSON-LD structured data

---

## 🛠 Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4 & Custom CSS Variables
- **Fonts:** `Cormorant Garamond` & `JetBrains Mono` (`next/font/google`)
- **Contact Service:** Web3Forms
- **Deployment:** Vercel (`https://kavipriya.in`)

---

## 💼 Featured Projects

| Project | Description | Tech Stack | Links |
| :--- | :--- | :--- | :--- |
| **Pathzy** | AI-powered job, internship, and walk-in discovery platform with resume upload and keyword extraction. | React.js, TypeScript, Tailwind CSS, FastAPI, Python, PostgreSQL, Gemini API | [Live](https://pathzy.kavipriya.in/) · [GitHub](https://github.com/krithi30011996/Pathzy) |
| **Rank Pilot** | AI-powered SEO tracker monitoring keyword rankings via REST APIs with auto-generated reports. | TypeScript, Node.js, MongoDB, Gemini API | [Live](https://seo.kavipriya.in/) · [GitHub](https://github.com/krithi30011996/SEO_Rank_Tracker) |
| **InsiderJobs** | Full-stack MERN job portal for employers and candidates with JWT authentication. | React.js, Node.js, Cloudinary, Sentry, Tailwind CSS | [Live](https://insiderjobs.kavipriya.in/) · [GitHub](https://github.com/krithi30011996/Insiderjobs) |
| **QuizSphere** | Real-time MERN quiz platform with instant scoring and responsive UI. | React.js, Node.js, MongoDB, Express.js | [GitHub](https://github.com/krithi30011996/QuizSphere) |

---

## 📂 Project Structure

```text
Myportfolio/
├── README.md
└── portfolio-app/
    ├── public/
    │   ├── og-image.png          # 1200x630 Open Graph banner
    │   └── images/               # Portrait, project previews, certificates, resume PDF
    └── src/
        ├── app/
        │   ├── globals.css       # Theme palette & animations
        │   ├── icon.svg          # Brand favicon
        │   ├── layout.tsx        # Root metadata, fonts, Open Graph & Twitter tags
        │   ├── page.tsx          # Main page & Person JSON-LD structured data
        │   ├── robots.ts         # Robots.txt route
        │   └── sitemap.ts        # Sitemap.xml route
        └── components/
            ├── Navbar.tsx
            ├── HeroSection.tsx
            ├── AboutSection.tsx
            ├── SkillsSection.tsx
            ├── ProjectsSection.tsx
            ├── MilestonesSection.tsx
            ├── ContactSection.tsx
            └── Footer.tsx
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/krithi30011996/Myportfolio.git
cd Myportfolio/portfolio-app

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

```bash
npm run dev     # Start local development server
npm run build   # Create production build
npm run start   # Start production server
npm run lint    # Run ESLint checks
```

---

## 📬 Contact

- **Website:** [https://kavipriya.in](https://kavipriya.in)
- **Email:** [kavipriyamagalingam@gmail.com](mailto:kavipriyamagalingam@gmail.com)
- **LinkedIn:** [linkedin.com/in/kavipriya-magalingam](https://www.linkedin.com/in/kavipriya-magalingam/)
- **GitHub:** [github.com/krithi30011996](https://github.com/krithi30011996)
- **Location:** Arcot, Ranipet, Tamil Nadu, India

---

<p align="center">
  Made with ❤️ by <strong>Kavipriya</strong>
</p>
