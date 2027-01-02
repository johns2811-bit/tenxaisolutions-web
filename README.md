# Schone AI Solutions — `tenxaisolutions.com`

Static production website for **Schone AI Solutions**, hosted on **GitHub Pages** with the custom domain `tenxaisolutions.com`.

## Repository Structure

- `index.html` — Semantic markup with strict Content Security Policy (zero external JS/CSS/font CDNs, zero inline scripts or styles)
- `assets/css/sxs-core.css` — Self-hosted responsive design system (`--sxs-*` tokens, warm editorial palette, system editorial serif and clean geometric sans stacks)
- `assets/js/sxs-app.js` — Client-side interactivity (filterable capabilities, process selector, team tabs, accessible modals, direct AJAX inquiry form)
- `.well-known/security.txt` — Security disclosure metadata
- `CNAME` — Custom domain configuration (`tenxaisolutions.com`)
- `.nojekyll` — Disables Jekyll processing for direct static serving
- `robots.txt` / `sitemap.xml` — Search engine crawl rules and sitemap

## Configuration Notes

- **Discovery Booking Link:** Update `bookingUrl` inside `assets/js/sxs-app.js` and the matching primary anchor URLs in `index.html`.
- **Direct Form Delivery (One-Time Activation):** Inquiries submit via HTTPS POST to FormSubmit (`https://formsubmit.co/ajax/info@tenxaisolutions.com`). After pushing live, submit one real test inquiry on `https://tenxaisolutions.com/` and click the confirmation link sent to `info@tenxaisolutions.com` to activate forwarding.

## Publishing Updates

Commit and push changes to `main`:

```powershell
git add .
git commit -m "Describe your change"
git push origin main
```

GitHub Pages automatically republishes within a minute or two.
