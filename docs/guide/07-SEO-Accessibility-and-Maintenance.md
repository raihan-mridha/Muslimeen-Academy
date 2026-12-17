# 07 — SEO, Accessibility & Maintenance

## Page Metadata & Discovery
Every public HTML page must include:
- Unique, descriptive `<title>` (e.g., `Course Title — Muslimeen Academy`).
- Concise `<meta name="description" content="...">` (~140–160 chars).
- `<link rel="canonical" href="https://...">`.
- Core Open Graph tags (`og:title`, `og:description`, `og:type`, `og:url`, `og:image`).
- Maintain root `robots.txt` and `sitemap.xml` once public pages are created, plus a clean `404.html` matching `"not_found_handling": "404-page"`.

## Semantic Structure & Language
- Set accurate `<html lang="en">` (and `lang="ar" dir="rtl"` on Arabic blocks/verses/phrases so screen readers and fonts render properly).
- Use semantic landmarks: `<header>`, `<nav aria-label="...">`, `<main>`, `<section>`, `<article>`, and `<footer>`.
- Use **one `<h1>` per page** and maintain logical heading hierarchy (`h1` → `h2` → `h3`) without skipping levels.
- Include a "Skip to main content" link at the top of pages.

## Image Performance & Alt Text
- Deliver raster images in **WebP** or **AVIF**, compressed under **150 KB** whenever possible.
- Always declare explicit `width` and `height` attributes to prevent layout shift.
- Add `loading="lazy" decoding="async"` to below-the-fold images; omit `loading="lazy"` on the above-the-fold LCP hero image (use `fetchpriority="high"` if appropriate).
- Provide meaningful `alt` text for informative images and `alt=""` for purely decorative visuals.

## Keyboard & Visual Accessibility
- Never remove focus outlines; style crisp `:focus-visible` indicators using design tokens.
- Meet **WCAG AA** contrast ratios: at least **4.5:1** for normal text and **3:1** for large text and UI controls.
- Ensure every interactive element is keyboard-operable (`Tab`, `Enter`, `Space`, `Escape`).
