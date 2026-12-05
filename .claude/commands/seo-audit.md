Run a complete, beginner-friendly SEO and GEO audit covering both our local landing page codebase and our existing live website (`[YOUR_EXISTING_LIVE_URL]`). Do NOT modify any code files yet—only inspect and generate the report.

## Step 1: Audit Local Landing Page Files
Inspect all HTML/JSX/TSX/CSS/config files in this repository for:
1. Title tag, meta description, canonical tag, and Open Graph tags.
2. Heading structure (`H1`–`H6` hierarchy and keyword clarity).
3. Semantic HTML usage, image `alt` text, and Core Web Vitals risks (unoptimized images, blocking scripts).
4. Presence of `robots.txt`, `sitemap.xml`, and JSON-LD Schema markup.
5. GEO readiness: Are our brand entity, value proposition, target audience, proof points, and direct Q&A answers crystal clear for AI engines (ChatGPT, Perplexity, Google AI Overviews)?

## Step 2: Crawl Existing Live Website
Write and run a temporary script (Node or Python, delete the script afterward) to fetch `[YOUR_EXISTING_LIVE_URL]`, its `robots.txt`, and `sitemap.xml`. List:
1. All live URLs/routes currently indexed or linked so we can build a `301` redirect map.
2. Existing titles, meta descriptions, and any broken links or missing tags on the old site.

## Step 3: Generate `seo-geo-audit-report.md`
Save a detailed report to `./seo-geo-audit-report.md` structured into:
1. **Executive Scorecard** (Local Landing Page vs. Existing Live Site).
2. **Prioritized Fix List** (Critical, High, Medium) with exact file paths and line numbers.
3. **Plain-English Glossary of Every Issue Found** (define every SEO/GEO term triggered by our audit so I can learn from my own site).
4. **Recommended Site Architecture & Keyword Map** (which new pages we should build next and what primary keyword each page should target).
5. **URL Migration Checklist** (old URLs that must redirect to new URLs).
