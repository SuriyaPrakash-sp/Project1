# What was applied from the master prompt

Your pages, styles, layout, copy and images were **not rebuilt**. This is your original static project with
the non-visual parts of the master prompt added. A before/after screenshot comparison of Home, About, Services
and Contact (1366 px and 390 px wide) is pixel-identical everywhere above the footer.

## The only two visible changes
1. **Footer:** one new "Privacy" link under Navigate on every page (the Privacy page is new).
2. **Contact form:** it used to show "Your message has been received" while sending nothing. It now really delivers:
   - default: opens WhatsApp with the message pre-filled (number in `data-whatsapp` on the form, currently 919865185095), with an "Open WhatsApp" link if the popup is blocked;
   - optional: set `data-endpoint="https://..."` on the `<form>` (Formspree, Google Apps Script, Make, your own server) and it POSTs JSON instead, with a WhatsApp fallback if that fails.
   - If the endpoint is on another domain, add that domain to `connect-src` in the Content-Security-Policy `<meta>` in `contact.html`.
   - To go back to the old behaviour, restore `main.js` from git (`git checkout main.js`).

## Invisible changes
| Area | What |
|---|---|
| Search | `<link rel="canonical">`, Open Graph and Twitter tags, SVG favicon, `images/og-image.jpg` (1200x630) on every page |
| Structured data | JSON-LD per page: EducationalOrganization, WebSite, AboutPage, ContactPage, Course (GNM and DMLT, no prices) |
| Crawlers | `robots.txt` (allows Googlebot, Bingbot, GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot), `sitemap.xml`, `llms.txt` (all dated 2026-12-19) |
| Headings | One `<h1>` per page and an ordered h1 > h2 > h3 outline. CSS got matching selectors, so sizes did not change |
| Accessibility | Form inputs now set `aria-invalid` and `aria-describedby` on errors; the form spam trap is hidden from keyboard and screen readers |
| Security | Content-Security-Policy `<meta>` on every page, form spam trap (honeypot) |
| Utility pages | `404.html` (GitHub Pages serves it automatically) and `privacy.html` (plain draft, **not legal advice**: have the college review it) |

## Tested
Headless Chromium against a local copy that mimics GitHub Pages URLs: all pages load with no console or CSP errors;
JSON-LD parses; sitemap URLs and internal links resolve; form tested for invalid input, WhatsApp hand-off, spam trap,
endpoint success and endpoint failure; spam trap is skipped by the Tab key.
**Not tested:** real WhatsApp delivery, other browsers, the live GitHub Pages deployment.

## Please confirm (M = missing, A = assumed, B = from your site, verify)
- **M** Affiliation / approval / registration numbers, office hours, fee amounts, real social profile URLs.
- **A** +91 98651 85095 is on WhatsApp (used by the form).
- **A** Parent organisation is not stated in markup; "Arivagam Educational Foundation" appears only in `images/logo.jpeg`.
- **A** Privacy page wording ("keep your message only as long as needed", "no cookies or analytics") reflects the current code; update it if you add analytics.
- **A** `images/og-image.jpg` is cropped from `images/u.jpeg`. Those photos look like renders; confirm they show the real campus before sharing links.
- **B** Founded 2023, "2+ years", "50+ students trained", "24/7 medical support", the 2023 to 2026 timeline, and the three student/parent testimonials (Divya R., Karthik S., Meena V.). Your prompt allows only real, verified entries. These are untouched, but please confirm they are true.
- **B** Durations and eligibility (DMLT 2 years, 10+2 Science preferred; GNM 3 years + 6 months, 10+2 any stream, age 17 to 35) and the address and phone numbers.

## Found but left alone (they would change the look or content; say the word and I will apply them)
- Small text in sage green on the light background (`.eyebrow`, the "Contact us" link on Services, the form success message) measures about 3.5:1; WCAG AA needs 4.5:1. A slightly darker green fixes it.
- The Facebook, Instagram and YouTube icons in the footer link to `#`. Real URLs, or removing them, would be better.
- Footer says "© 2025". It is now 2026.
- A visible FAQ section (plus FAQPage markup) would help search and AI answers, but it adds a new section.
- `style.css` is an old, unused stylesheet; the pages use `styles.css`.
- The images in `images/` are not used on any page yet.

## Off-site to-do
Submit `https://arivagam.org/sitemap.xml` to Google Search Console and Bing Webmaster Tools, create a Google Business Profile,
list the college on education directories, and make sure no firewall or Cloudflare rule blocks the crawlers named in `robots.txt`.
