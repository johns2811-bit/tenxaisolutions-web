# Schone AI Solutions — `tenxaisolutions.com`

Production static website for **Schone AI Solutions**, hosted on **GitHub Pages** with custom domain `tenxaisolutions.com`.

## Files

- `index.html` — Single-file responsive marketing & capabilities website
- `CNAME` — Custom domain configuration for GitHub Pages (`tenxaisolutions.com`)
- `.nojekyll` — Disables Jekyll processing so static assets serve directly
- `robots.txt` — Search engine crawl rules
- `sitemap.xml` — XML sitemap for `https://tenxaisolutions.com/`

## Updating the Site

Edit `index.html`, then commit and push to `main`:

```powershell
git add .
git commit -m "Describe your change"
git push
```

GitHub Pages automatically republishes within a minute or two.

## DNS Configuration (Squarespace Domains)

Sign in to [login.squarespace.com](https://login.squarespace.com) with `CGS@tenxaisolutions.com` → **Domains** → **`tenxaisolutions.com`** → **DNS** → **DNS Settings**.

> **Important:** Keep the Google Workspace `MX` (`smtp.google.com`) and `TXT` (`v=spf1 include:_spf.google.com ~all`) records untouched so Gmail keeps working.

Delete only the Squarespace Website Defaults (`198.49.23.144`, `198.49.23.145`, `198.185.159.144`, `198.185.159.145`, and `www` → `ext-sq.squarespace.com`), then add:

| Type  | Host  | Data                      |
| ----- | ----- | ------------------------- |
| `A`   | `@`   | `185.199.108.153`         |
| `A`   | `@`   | `185.199.109.153`         |
| `A`   | `@`   | `185.199.110.153`         |
| `A`   | `@`   | `185.199.111.153`         |
| `CNAME` | `www` | `<owner>.github.io`     |

Once DNS propagates, enable **Enforce HTTPS** in the GitHub repository's **Settings → Pages**.

## Google Workspace Email Alias

The site's public email is `tenx@tenxaisolutions.com`. To receive and reply to it for free:

1. Sign in to [admin.google.com](https://admin.google.com) as `CGS@tenxaisolutions.com`.
2. Go to **Directory → Users** and select your user.
3. Under **User information → Alternate email addresses (email alias)**, add `tenx` (`tenx@tenxaisolutions.com`) and click **Save**.
