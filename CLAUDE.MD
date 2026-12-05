# Project Rules: SEO & GEO Standards

## Context
- This repo contains our new homepage/landing page (built with Antigravity) that will expand into a full multi-page website.
- Existing live website to audit and safely migrate from: https://r2rssb.com/

## Mandatory SEO & GEO Rules for All Pages
- **Single H1:** Every page must have exactly one descriptive `<h1>` containing the primary keyword. Use `<h2>` and `<h3>` in strict hierarchy.
- **Metadata:** Every page must define a unique `<title>` (50–60 chars), `<meta name="description">` (140–160 chars), canonical URL, and Open Graph tags.
- **Semantic HTML:** Use `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>` instead of generic `<div>` wrappers so search crawlers and AI engines understand content structure.
- **GEO (AI Search Readiness):** Every page must clearly state who we are, what we offer, who it is for, and include a structured FAQ section plus valid `application/ld+json` Schema markup (`Organization`, `WebSite`, `FAQPage`, or `Service`).
- **Performance & Accessibility:** All `<img>` tags require descriptive `alt` attributes, explicit `width`/`height`, and lazy loading below the fold.
- **Safe Migration:** Never delete or rename existing live URLs without logging a `301` redirect mapping.
- **Teaching Mode:** Whenever you find or fix an SEO/GEO issue, briefly explain *what* the concept is and *why* it matters in plain English.

