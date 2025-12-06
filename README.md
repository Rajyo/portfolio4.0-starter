# Portfoli0 4.0
Ultimate developer portfolio featuring project showcases, smooth animations, theme switching, and production-grade form handling. Built on a foundation of performance optimization and modern web standards, it delivers a seamless experience across all devices while showcasing technical expertise through interactive elements and innovative UI patterns. Every interaction is designed to captivate, every detail refined to perfection.

<br>

## Important Notice

This public repo includes only **30–40%** of the production code.
<br>This is a showcase repository containing architectural documentation, component structures, and implementation examples
The full source code, including custom animations, proprietary components, and specific styling implementations, remains private to maintain the unique identity of my portfolio.
<br>If you'd like deeper access — happy to **walk through the full implementation privately** during interviews.

<br>

#### 🚀 Live Demo: [https://prajyotkhadse.com](https://prajyotkhadse.com)
#### 🎨 Design Inspiration: [https://prive.framer.website/](https://prive.framer.website/)

<br>

## What this repo contains
- Core structural code: pages/components for layout, navigation, project showcase, contact, etc.  
- Client-side form logic (e.g. contact form) using Email.js (or placeholder), with validation via Zod.  
- Styling & UI components built using Tailwind CSS and Shadcn UI.  
- UI animations and transitions using Framer Motion to demonstrate polished UX.  
- A minimal and maintainable file/folder structure that reflects best frontend practices

<br>

## Features (Public Version)

- **Responsive Design:** Fully mobile-friendly and accessibility-conscious.
- **Reusable UI Components:** Design system built using Shadcn UI + Lucide Icons
- **Dark/Light Mode:** Integrated using Next Themes with seamless switching
- **Smooth Scrolling Navigation:** Powered by Lenis for fluid page transitions and parallax effects.
- **Animated Components:** Framer Motion handles entrance animations, hover states, and scroll-triggered reveals for galleries and testimonials.
- **Contact Form:** Integrated with Email.js + Zod for seamless lead capture without backend setup.
- **Performance Optimizations:** Next.js image optimization and lazy loading for fast load times.

<br>

## Getting Started

1. Clone the repository
   ```bash
   git clone https://github.com/Rajyo/portfolio4.0-starter.git

   cd portfolio4.0-starter
   ```
2. Install dependencies
   ```bash
   pnpm install
   ```
3. Copy environment template
   ```bash
   cp .env.example .env
   ```

4. Run Development server
    ```bash
    pnpm run dev
    ```

<br>

## Tech Stack
- **Next.js** - App Router, Server Components, SEO optimization
- **Tailwind CSS** - Utility-first styling with custom design tokens
- **Framer Motion** - Scroll-triggered animations and micro-interactions
- **Next Themes** - Dark/light mode support
- **Shadcn UI** - Accessible, customizable UI components
- **Email.js** - Serverless contact form handling
- **Zod** - Type-safe form validation and schema management
- **Lenis** - Ultra-smooth custom scroll behavior
- **Lucide React** - Consistent iconography system
- **TypeScript** - Full type safety across the application

<br>

## Folder Structure
```bash
.
├── app
│   ├── about
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── blog
│   │   ├── [title]
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── contact
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── privacy-policy
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── services
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── terms-conditions
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── work
│   │   ├── [title]
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   ├── not-found.tsx
│   └── page.tsx
├── components
│   ├── animate
│   │   ├── AnimateHeading.tsx
│   │   ├── AnimateSubHeading.tsx
│   │   └── AnimateText.tsx
│   ├── cards
│   │   └── ProjectCard.tsx
│   ├── layout
│   │   ├── Footer.tsx
│   │   ├── Header.tsx
│   │   └── Nav.tsx
│   ├── ui
│   │   ├── aspect-ratio.tsx
│   │   ├── button.tsx
│   │   ├── form.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── skeleton.tsx
│   │   ├── sonner.tsx
│   │   └── textarea.tsx
│   ├── BlogComponent.tsx
│   ├── BlogMainSection.tsx
│   ├── CardSectionWrapper.tsx
│   ├── ContactForm.tsx
│   ├── EducationSection.tsx
│   ├── PageMainSection.tsx
│   ├── ProjectSection.tsx
│   ├── ProjectWorkSection.tsx
│   ├── ScreenFitText.tsx
│   ├── ServiceSection.tsx
│   ├── SmoothScroll.tsx
│   ├── TechStackSection.tsx
│   ├── TermsAndPrivacy.tsx
│   ├── ThemeProvider.tsx
│   └── ToggleTheme.tsx
├── lib
│   ├── data.ts
│   ├── framer.ts
│   ├── schema.ts
│   └── utils.ts
├── public
│   ├── file.svg
│   ├── globe.svg
│   ├── image.png
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
├── components.json
├── eslint.config.mjs
├── .gitignore
├── LICENSE
├── next.config.ts
├── next-env.d.ts
├── package.json
├── pnpm-lock.yaml
├── postcss.config.mjs
├── README.md
└── tsconfig.json

```

<br>

## Full Source Access

The full source code lives in a private repository because it contains internal logic and configurations.

I’m happy to:

- **Share additional snippets privately** on request
- **Screen-share the full repo** during an interview and walk through the architecture
- **Explain specific design decisions** in more depth

<br>

## Contact and Discussion

- 📧 Email: [prajyotkhadse7@gmail.com](mailto:prajyotkhadse7@gmail.com)
- 🌐 Website: [prajyotkhadse.com](https://prajyotkhadse.com/)
- 💼 Open to Full-Stack, Frontend, and AI Engineering roles.