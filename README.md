<div align="center">

# Kim Kỳ Ceramic

**A showcase website for handcrafted ceramics, where every piece is told through images, colors and its own story.**

Bilingual (Vietnamese / English) · Content managed with Sanity · Works on every device

</div>

---

## About

Kim Kỳ Ceramic is the website of the Kim Kỳ ceramics brand. Instead of a dry product list, it is designed as an **online showroom**: large photos, multiple angles, multiple color variants, and articles that help visitors understand the materials, patterns, and how to bring ceramics into their living spaces.

It serves two groups at once:

- **Visitors and buyers** who want to see each piece clearly and compare colors, sizes and materials before getting in touch or ordering.
- **The Kim Kỳ team**, who want to publish products, write articles and change banners themselves, without asking a developer every time.

## What it specializes in

| Focus | What it means |
|---|---|
| **Decorative ceramics** | Products organized into categories and collections, such as porcelain birds, butterflies, flowers and washing sets |
| **Product imagery** | Each piece has a cover photo, a gallery and a zoom tool to inspect glaze, brushwork and pattern |
| **Color variants** | One design can come in several colors, and the gallery switches with the selected color |
| **Brand storytelling** | A magazine-style blog with mosaic galleries, timelines, quotes and FAQs |
| **Two languages** | All content, from products to articles, exists in both Vietnamese and English |
| **Self-managed content** | The Kim Kỳ team updates everything from a dedicated admin studio |

> **Case study**: Kim Kỳ has moved to a new website, so this version is no longer the official site. The source code is published with Kim Kỳ's permission as a case study on building a bilingual ceramics showcase website with its own content management system.

---

## Features

### Home page

The home page is assembled from blocks that can be rearranged in the admin studio:

- **Hero**: a large opening image that sets the brand tone.
- **New arrivals** and **best sellers**.
- **Featured categories and collections**: shortcuts to each product group.
- **Wide banner** and **split banner** for promotions or featured lines.
- **Magazine block**: images combined with text, like a page in a magazine.

### Products

- **Filtering and search**: filter by category and collection (both at once if needed) and search by name as you type. Filters live in the URL, so a filtered list can be shared as a link.
- **Quick View**: click the eye icon on a product card to see its photo and key details in a small window without leaving the list.
- **Product detail page**: image gallery, zoom and pan (pinch-to-zoom on phones and tablets), color selector, size and material specs, description, and similar products at the bottom.
- **Navigation**: breadcrumbs to go back to a category, and a compact filter drawer on mobile.

### Categories and collections

There are overview pages for all categories and all collections, plus a dedicated page for each one with its own filtering and search.

### Blog

Each post is built from content blocks:

| Block | Used for |
|---|---|
| Hero image | Opening a post with a large photo |
| Text | Paragraphs, headings, lists |
| Two columns | An image next to text |
| Gallery, mosaic, slider | Presenting many images |
| Quote | Highlighting a statement |
| Table | Figures and comparisons |
| Timeline | Milestones over time |
| Services | Introducing services |
| FAQ | Frequently asked questions |
| Form | Collecting contact details |
| CTA button | Sending visitors to another page |

The post list has a load-more button, and the spacing of each block is adjustable for a more open layout.

### Bilingual

URLs carry a `/vi` or `/en` prefix, and the menu has a language switcher. It goes beyond buttons and labels: product names, descriptions, blog posts, banners and the footer each have their own translation.

### Footer

Logo, slogan, company name, phone numbers, email, office and factory addresses, and social links, all entered from the admin studio.

---

## Experience and performance

- Smooth scrolling and subtle reveal effects as you scroll.
- Images are optimized in size and format, and autoplay videos load only when scrolled into view.
- Installable to a phone's home screen as an app (PWA).
- Every page has its own title, description and structured data (JSON-LD) so search engines understand products and articles.
- Accessibility labels on buttons and the search field for screen reader users.
- Basic security headers.

## Admin studio

The admin studio (Sanity Studio) is built into the website and lets the Kim Kỳ team:

| Task | How |
|---|---|
| Add or edit products | Enter name, price, cover image, gallery, description, dimensions, material |
| Add multiple colors | Pick colors with a color picker, each with its own gallery |
| Mark best sellers | Toggle the best seller switch |
| Create categories and collections | Assign products to each group |
| Build the home page | Add, remove and reorder blocks |
| Edit product page banners | Change the top and bottom banner images |
| Write blog posts | Combine blocks, with a live preview while editing |
| Update the footer | Edit logo, slogan, contact details, social links |
| Translate content | Create an English version of each document |

---

## Tech stack

| Area | Technology |
|---|---|
| Framework | Next.js (App Router), React, TypeScript |
| UI | Tailwind CSS, Framer Motion, GSAP, Lenis |
| Content | Sanity CMS |
| Internationalization | next-intl, Sanity document internationalization |
| Deployment | Vercel |
