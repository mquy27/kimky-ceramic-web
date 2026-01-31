# PROJECT CONTEXT: KIM KY CERAMIC WEBSITE

## 1. Project Overview
- **Name:** Kim Ky Ceramic (Gốm Sứ Kim Kỳ).
- **Type:** Brand Showcase & Semi-E-commerce (Showcase, Workshop Booking, Franchise).
- **Vibe:** Minimalist, Artisan, High-end, "Kinfolk style".
- **Primary Goal:** Promote the brand story, display product collections, and drive workshop bookings/franchise leads.

## 2. Tech Stack & Versions
- **Framework:** Next.js 14+ (App Router).
- **Language:** TypeScript.
- **Styling:** Tailwind CSS.
- **CMS:** Sanity v3 (Embedded Studio).
- **Icons:** lucide-react.
- **Deployment:** Vercel.

## 3. Directory Structure (CRITICAL)
Strictly follow this folder structure. Do not invent new root directories.
- `src/app/(site)/`: Frontend routes (Home, Products, About). Contains the Site Header/Footer.
- `src/app/(admin)/`: CMS routes (Studio). MUST NOT contain Site Header/Footer.
- `src/components/global/`: Shared UI (Navbar, Footer).
- `src/components/ui/`: Atomic components (Buttons, Cards, Inputs).
- `src/components/blocks/`: Page Builder blocks (Hero, Gallery, FAQ) for Sanity.
- `src/sanity/schemaTypes/`: Database schemas.
- `src/sanity/lib/`: CMS connection utilities (`client.ts`, `image.ts`).

## 4. Coding Standards

### Tailwind CSS & Design System
- **Responsiveness:** Mobile-first approach. Always define `md:` or `lg:` for desktop layouts.
- **Container:** Use `container mx-auto px-4 md:px-8` for alignment.

### Next.js & React
- Use `"use client"` only when necessary (state, hooks, interactivity). Default to Server Components.
- Use `next/image` for all images. Always provide `alt` text for SEO.
- Use `next/link` for internal navigation.

### Sanity CMS Integration
- **Content:** DO NOT hardcode text for pages like "About Us", "Homepage". create a schema in Sanity and fetch it.
- **Images:** Always use the `urlForImage` helper function in `@/sanity/lib/image` to render CMS images.
- **Queries:** Use GROQ for fetching data.

## 5. Specific Rules for this Project

### Navigation & SEO
- The Navbar links must point to: `/ve-chung-toi`, `/san-pham`, `/workshop`, `/lien-he`.
- Use Semantic HTML: `<nav>`, `<header>`, `<main>`, `<footer>`, `<article>`, `<section>`.
- Images must have descriptive `alt` tags (e.g., "Bình gốm men rạn thời Lý" instead of "product.png").

### Page Builder (The "Lego" Concept)
- Dynamic pages (Landing pages) must be built using the "Page Builder" pattern.
- In Sanity, define an array of blocks (`hero`, `gallery`, `textWithImage`).
- In Next.js, render these blocks dynamically based on the `_type` field.

### Franchising & Business Logic
- The "Call To Action" (CTA) priority:
  1. Booking Workshops.
  2. Chat via Zalo.
  3. Franchise Registration.

## 6. Forbidden 🚫
- DO NOT put the Navbar/Footer in the root `app/layout.tsx`. They belong in `app/(site)/layout.tsx`.
- DO NOT use standard `<img>` tags. Use `<Image />`.
- DO NOT use `any` type in TypeScript unless absolutely necessary. Define interfaces.