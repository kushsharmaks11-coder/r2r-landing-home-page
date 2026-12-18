# 09 — Launch the new homepage on Hostinger (hybrid with WordPress)

Decision (2026-12-18): the new Next.js homepage replaces ONLY the homepage (`/`). Every other URL
(blog posts, success stories, categories, /wp-admin) keeps being served by WordPress, so none of the
46 indexed pages break. Later pages move over one by one.

How it works: Next.js builds the homepage as static files (`output: "export"` → `/out`). We upload them
into WordPress's `public_html`. A `DirectoryIndex` rule makes `/` serve `index.html` instead of WordPress.

## 1. Before you build — fill these in
- [ ] GA4 Measurement ID: create `.env.production` in the project root with
      `NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX` (same property WordPress uses: GA → Admin → Data streams).
- [ ] Confirm WhatsApp number (+91 81784 68749) and call number (+91 74840 58164) in `content/site.ts`.
- [ ] Confirm `hello@r2rssb.com` is a real inbox.
- [ ] Replace the Live Online "Enrol on Graphy" link (still points to the 4 Dec 2026 batch) with the current batch.
- [ ] Confirm the Google review count (page says 148).

## 2. Build
```
npm run build
```
Output: the `out` folder.

## 3. Back up (2 minutes)
- hPanel → Files → File Manager → `public_html` → download `.htaccess` to your laptop.
- Confirm there is NO existing `index.html` in `public_html` (rename it to `index-old.html` if there is).
- Check whether `public_html/images/` already exists. If it does, uploading merges into it — fine unless file names clash.

## 4. Upload — ONLY these from `out/`
| Upload | Do NOT upload |
|---|---|
| `index.html` | `robots.txt` (WordPress keeps its own) |
| `index.txt` | `sitemap.xml` (WordPress keeps its own) |
| `_next/` (whole folder) | `404.html` (WordPress handles 404s) |
| `images/` (whole folder) | |
| `icon.png`, `llms.txt` | |

Tip: zip these items, upload the zip to `public_html`, then Extract.

## 5. Edit `.htaccess` (top of the file, ABOVE `# BEGIN WordPress`)
```
# BEGIN R2R static homepage
DirectoryIndex index.html index.php
<IfModule mod_rewrite.c>
RewriteEngine On
# WordPress query URLs on the homepage (?p=, ?s=, previews, feeds) still go to WordPress
RewriteCond %{QUERY_STRING} (^|&)(p|page_id|s|preview|feed|cat|tag|author|m|attachment_id)= [NC]
RewriteRule ^$ /index.php [L]
</IfModule>
# END R2R static homepage
```

## 6. Purge caches
- WordPress admin → LiteSpeed Cache → Toolbox → Purge All.
- hPanel → Performance → CDN → Purge (if the Hostinger CDN is on).

## 7. Check (incognito, phone + laptop)
- [ ] https://r2rssb.com/ shows the NEW homepage
- [ ] 3 old posts still load, e.g. /indias-healthcare-system/ and an /ayush-tomars-ssb-journey-…/ story
- [ ] /blog/ and /wp-admin/ still work
- [ ] Menu links (#programmes, #faq…) scroll correctly; WhatsApp + call buttons work
- [ ] Share the link on WhatsApp → preview shows the classroom image and new title
- [ ] PageSpeed Insights (mobile) on r2rssb.com — record in 08-seo-baseline.md
- [ ] Rich Results Test (search.google.com/test/rich-results) — no errors
- [ ] Search Console → URL Inspection → https://r2rssb.com/ → Request indexing

## Rollback (10 seconds)
Rename `public_html/index.html` → `index-new.html`. WordPress's homepage is back immediately.
Then purge the LiteSpeed cache.
