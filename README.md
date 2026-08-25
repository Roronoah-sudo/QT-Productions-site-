# QT Productions LLC — website

A static, no-build site: DJ Entertainment, Photo Booth, 360 Video Booth, and Event Lighting each have their own SEO-optimized page, plus a home page with the interactive "walk into the room" experience and a booking contact form.

## Before you launch — fill these in

Search the whole project for these placeholders and replace them everywhere they appear (every page's `<head>`, footer, and contact page):

- `[CITY, STATE]` — your service area, used in page titles, meta descriptions, and schema markup
- `[EMAIL]` — your booking email
- `[PHONE]` — your booking phone number
- `https://www.qtproductionsllc.com` — replace with your real domain once you have one (appears in canonical links, Open Graph tags, and `sitemap.xml`)

Fastest way: use your editor's "find in all files" for each placeholder.

## Set up the contact form (Formspree)

The form on `contact.html` is fully built — validation, service pre-select from links like `contact.html?service=dj-entertainment`, and a no-reload submit with a success/error message. It just needs a real endpoint:

1. Go to [formspree.io](https://formspree.io) and create a free account.
2. Create a new form — Formspree gives you an endpoint like `https://formspree.io/f/xxxxxxxx`.
3. Open `contact.html`, find this line near the top of the `<form>`:
   ```html
   <form id="booking-form" action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```
4. Replace `YOUR_FORM_ID` with your real endpoint. That's it — submissions will email you directly.

Formspree's free plan covers a solid number of monthly submissions; upgrade if you outgrow it.

## Deploy to GitHub Pages

1. Push this folder to a new GitHub repository.
2. In the repo, go to **Settings → Pages**.
3. Under "Build and deployment," set **Source** to `Deploy from a branch`, branch `main`, folder `/ (root)`.
4. Save — GitHub gives you a URL like `https://yourusername.github.io/your-repo/` within a minute or two.
5. To use your own domain, add a `CNAME` file to the root containing just your domain (e.g. `www.qtproductionsllc.com`), and point your domain's DNS at GitHub Pages per [GitHub's custom domain docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

## Structure

```
index.html              → home page, interactive walkthrough
dj-entertainment.html    → DJ service page
photo-booth.html         → Photo Booth service page
360-video-booth.html     → 360 Video Booth service page
event-lighting.html      → Event Lighting service page
contact.html              → booking form
sitemap.xml / robots.txt  → SEO plumbing
assets/css/style.css      → all site styling
assets/js/main.js         → arch media cycling, nav, scroll effect, form handling
assets/media/             → your photos and video clips
```

## Adding more photos/videos later

Each service page's hero (and the matching section on the home page) uses this pattern — drop in more `<img>` or `<video>` elements inside `.arch-media` and they'll automatically join the rotation:

```html
<div class="arch-media">
  <img class="media-item" src="assets/media/your-photo.jpg" alt="Description">
  <video class="media-item" muted playsinline preload="metadata">
    <source src="assets/media/your-clip.mp4" type="video/mp4">
  </video>
</div>
```

## SEO notes

- Each service page has its own `<title>`, meta description, Open Graph tags, and `Service` + `FAQPage` schema (JSON-LD) — this is what lets each service rank for its own searches instead of competing with each other.
- Update `[CITY, STATE]` everywhere for local search relevance ("wedding DJ [city]", "photo booth rental [city]", etc.).
- Once you have a real domain, submit `sitemap.xml` to [Google Search Console](https://search.google.com/search-console) to speed up indexing.
- Consider adding a Google Business Profile — for local service businesses it often matters more than on-site SEO alone.
