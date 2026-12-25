# Vibears.in — Main Hub (`vibears-hub`)

Modern, lightweight, **AdSense-ready static Next.js hub** for **https://vibears.in**, uniting the four family-safe platforms of the Vibears digital ecosystem alongside original editorial essays and mandatory trust/legal pages.

## What's Included

- **Static Export (`output: 'export'`)**: Compiles directly to `out/` so Nginx serves HTML/CSS/JS with **0 MB extra Node/PM2 RAM** on your VPS.
- **4 Featured Ecosystem Platforms** (strictly family-safe & AdSense compliant):
  - [Vibears Shayari](https://shayari.vibears.in) — Multilingual poetry, 10s Reel Studio & Gifts
  - [Divya Granth](https://divyagranth.vibears.in) — Spiritual & Sacred Texts
  - [Bal Kadam](https://balkadam.vibears.in) — Kids Learning & Stories
  - [HomePulse](https://homepulse.vibears.in) — Smart Home & Utility App
- **Original Editorial Content**: `/journal` + 4 full essays so `vibears.in` has substantial original inventory (not a thin link directory).
- **Mandatory Legal & AdSense Files**:
  - `/privacy-policy` (Google AdSense, DoubleClick cookie & opt-out disclosures, DPDP/GDPR rights)
  - `/terms`, `/disclaimer`, `/about`, `/contact` (`support@sushilkumar.tech`)
  - `/ads.txt` → `google.com, pub-4092338212854824, DIRECT, f08c47fec0942fa0`
  - AdSense `<script>` and `<meta name="google-adsense-account">` directly in static `<head>`
  - `robots.txt` (with `Mediapartners-Google` allowed) and `sitemap.xml`
- **SEO & Accessibility**: Unique metadata, canonical URLs, OpenGraph/Twitter banner (`public/og-image.png`), JSON-LD schemas (`Organization`, `WebSite`, `ItemList`, `FAQPage`, `Article`), mobile navigation drawer, and accessible FAQ accordion.

## Local Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # Static export generated inside out/
```

## VPS Deployment (`2.29.187.137`)

### 1. Update DNS on Hostinger
Replace the parked `@` A record with:
- **Type:** `A` | **Name:** `@` | **Points to:** `2.29.187.137`
- (`www` already uses `CNAME -> vibears.in`.)

### 2. Clone & Build on VPS (`/var/www/vibears-hub`)
```bash
mkdir -p /var/www/vibears-hub
cd /var/www/vibears-hub
git clone https://github.com/sushil-stack-95/vibears-hub.git .
npm install
npm run build
```

### 3. Configure Nginx & SSL
```bash
cp deploy/nginx-vibears-hub.conf /etc/nginx/sites-available/vibears-hub
ln -sf /etc/nginx/sites-available/vibears-hub /etc/nginx/sites-enabled/vibears-hub
nginx -t && systemctl reload nginx
certbot --nginx -d vibears.in -d www.vibears.in
```

### 4. Auto-Deploy (GitHub Actions)
`.github/workflows/deploy.yml` deploys on every push to `main` using your repository secrets:
- `SERVER_HOST`
- `SERVER_USER`
- `SERVER_PASSWORD`

## Verification Checklist
- [ ] `https://vibears.in` loads the main hub (no parked page).
- [ ] `https://vibears.in/ads.txt` returns `google.com, pub-4092338212854824, DIRECT, f08c47fec0942fa0`.
- [ ] `https://vibears.in/privacy-policy`, `/terms`, `/disclaimer`, `/about`, `/contact`, and `/journal` all return HTTP 200.
- [ ] Click **Verify** / submit review for `vibears.in` in Google AdSense.
- [ ] Click **VERIFY** for `shayari.vibears.in` TXT record in Google Search Console.
