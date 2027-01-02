# TenX AI Solutions — `tenxaisolutions.com`

Static production website for **TenX AI Solutions**, hosted on **GitHub Pages** with the custom domain `tenxaisolutions.com`.

## Repository Structure

- `index.html` — Semantic markup with strict Content Security Policy (zero external JS/CSS/font/image CDNs, zero inline scripts or styles)
- `assets/css/tx-core.css` — Self-hosted responsive design system (`--tx-*` tokens, matte black & brushed gold palette, Rocky Mountain peaks backdrop, self-hosted editorial serif typography)
- `assets/js/tx-app.js` — Client-side interactivity (filterable capabilities, process selector, team tabs, accessible modals, direct AJAX inquiry form)
- `assets/img/tx-peaks.jpg` — Metadata-stripped Rocky Mountain peaks background photograph
- `assets/fonts/tx-*.woff2` — Self-hosted editorial serif font weights (`TenXDisplay` & `TenXText`)
- `.well-known/security.txt` — Security disclosure metadata
- `CNAME` — Custom domain configuration (`tenxaisolutions.com`)
- `.nojekyll` — Disables Jekyll processing for direct static serving
- `robots.txt` / `sitemap.xml` — Search engine crawl rules and sitemap

## Configuration Notes

- **Discovery Booking Link:** Update `bookingUrl` inside `assets/js/tx-app.js` and the matching primary anchor URLs in `index.html`.
- **Direct Form Delivery (One-Time Activation):** Inquiries submit via HTTPS POST to FormSubmit (`https://formsubmit.co/ajax/info@tenxaisolutions.com`). After pushing live, submit one real test inquiry on `https://tenxaisolutions.com/` and click the confirmation link sent to `info@tenxaisolutions.com` to activate forwarding.

## Publishing Updates

Commit and push changes to `main`:

```powershell
git add .
git commit -m "Describe your change"
git push origin main
```

GitHub Pages automatically republishes within a minute or two.
