# Sandiya Portfolio

A modern, high-end personal portfolio built with Next.js, Tailwind CSS, and Framer Motion.

## Features

- **Responsive Design**: Fully optimized for mobile, tablet, and desktop.
- **Dark/Light Mode**: Toggle between light and dark themes with a smooth transition.
- **Glassmorphism UI**: Premium visual style with subtle blurs and gradients.
- **Animations**: Fluid entrance and scroll-based animations using Framer Motion.
- **SEO Optimized**: Metadata and semantic HTML for better search engine ranking.
- **Components**:
  - Interactive Hero section with animated elements.
  - Skills overview with categorical cards.
  - Project showcase with hover effects.
  - Professional timeline for Experience/Education.
  - Collaboration testimonials slider.
  - Integrated Contact form and social links.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS 4.0](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Theming**: [next-themes](https://github.com/pacocoursey/next-themes)

## Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Open in Browser**:
   Navigate to [http://localhost:3000](http://localhost:3000).

## Folder Structure

- `src/app`: Main pages and global layouts.
- `src/components/sections`: Individual page sections (Hero, About, etc.).
- `src/components/ui`: Reusable UI components (Navbar, Footer, Toggle).
- `src/lib`: Utility functions.
- `src/hooks`: Custom React hooks (if needed).

## Customization

- **Colors**: Update the primary and accent colors in `src/app/globals.css` under the `@theme` block.
- **Content**: Modify the data arrays in the section components within `src/components/sections/`.
