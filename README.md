# 📐 MTU Student Hub — Unofficial Academic Resource Hub

> **Constructivist Student Archive for Manipur Technical University**  
> An unofficial, student-built academic resource platform providing organized access to semester-wise study materials, notes, assignments, practicals, and previous year question papers (PYQs).

---

## 📌 Disclaimer
**THIS IS AN UNOFFICIAL STUDENT RESOURCE HUB.**  
This platform is **not** affiliated with, endorsed by, or officially connected to **Manipur Technical University (MTU)**. All study materials and drive links are curated and maintained by students for educational purposes.

---

## ✨ Features

- 📚 **Semester-Wise Organization**: Clean access to Semester 01 and Semester 02 core subjects, lab manuals, and assignments.
- ⚡ **Constructivist / Bauhaus UI**: High-contrast, accessibility-focused editorial layout with zero clutter.
- 🔍 **Real-Time Filtering & Search**: Instant keyword search and multi-criteria filtering by Year, Semester, and Category (Subjects, Practicals, Notes, PYQs).
- 🏷️ **Exam Mode**: Quick access to essential study materials and past question papers for rapid revision.
- ⭐ **Local Favorites & Recent History**: Bookmark key resources for offline quick access stored safely in `localStorage`.
- 📱 **Mobile First & Responsive**: Seamless experience on all screen sizes with safe bottom navigation routing.
- 🔒 **Privacy First & Secure**: Zero backend tracking, no required login, no secret keys, and privacy-preserving external link handling.

---

## 🛠️ Tech Stack

- **Framework**: [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Motion](https://motion.dev/)
- **Deployment**: Compatible with Cloud Run, Firebase Hosting, Vercel, Netlify, or GitHub Pages

---

## 👥 Credits & Attribution

| Role | Person | Details |
| :--- | :--- | :--- |
| **Resource Curator** | **Yumnam Adit Singh** | Curated and organized the core Google Drive academic repository. |
| **Website Developer & Maintainer** | **Mohamad Istab Ahamad** | 2nd Year CSE • Designed and built the website application. |

### 🔗 Developer Contact
- **GitHub**: [@sungjinwoo-monarch](https://github.com/sungjinwoo-monarch)
- **Instagram**: [@jinwoo.sys](https://www.instagram.com/jinwoo.sys)

---

## 🚀 Local Development Setup

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (v18+ recommended) and `npm` installed on your system.

### Installation Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/sungjinwoo-monarch/mtu-student-hub.git
   cd mtu-student-hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the local development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**  
   Navigate to `http://localhost:3000` or the port output in your terminal.

---

## 📦 Building for Production

To create an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

The compiled static assets will be generated in the `dist/` directory, ready to be deployed to any static hosting provider (Firebase Hosting, Vercel, Netlify, GitHub Pages, or Cloud Run).

---

## 📁 Repository Structure

```text
.
├── public/
│   ├── favicon.svg          # Custom Bauhaus icon
│   ├── og-image.svg         # Open Graph preview image
│   ├── robots.txt           # Search crawler directives
│   └── sitemap.xml          # Site map
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── bauhaus/         # Custom Constructivist buttons & badges
│   │   ├── Header.tsx       # Top announcement & brand logo
│   │   ├── Hero.tsx         # Poster hero with developer links
│   │   ├── SearchBar.tsx    # Multi-filter search bar
│   │   ├── SubjectCard.tsx  # Resource item cards
│   │   └── ...
│   ├── data/
│   │   └── resources.ts     # Academic resource database
│   ├── hooks/               # Custom React hooks (favorites & history)
│   ├── App.tsx              # Main view & state management
│   ├── main.tsx             # Application entry point
│   ├── index.css            # Tailwind CSS configuration
│   └── types.ts             # TypeScript definitions
├── index.html               # Entry HTML with meta & OG tags
├── package.json             # NPM dependencies & scripts
├── tsconfig.json            # TypeScript configuration
└── vite.config.ts           # Vite configuration
```

---

## 📄 License

This project is built for student utility and educational access. Distributed under the MIT License.
