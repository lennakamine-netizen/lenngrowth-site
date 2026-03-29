# LennGrowth.com - Deploy Guide

## Quick Start (Run Locally)

```bash
cd lenngrowth-site
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.

## Deploy to Vercel (FREE - Recommended)

### Option 1: One-Click Deploy
1. Push this folder to a GitHub repository
2. Go to https://vercel.com and sign in with GitHub
3. Click "Add New" → "Project"
4. Select your repository
5. Click "Deploy" — that's it!

### Option 2: Vercel CLI
```bash
npm install -g vercel
cd lenngrowth-site
vercel
```

## Connect Your Domain

1. Buy lenngrowth.com on Cloudflare Registrar (~$10/year): https://domains.cloudflare.com
2. In Vercel Dashboard → Your Project → Settings → Domains
3. Add "lenngrowth.com"
4. Update your domain's nameservers or add the DNS records Vercel gives you

## Add Ecommerce (Snipcart)

1. Sign up at https://snipcart.com (free to start, 2% per transaction)
2. Add this to your `app/layout.js` inside the `<head>` tag:
```html
<link rel="preconnect" href="https://app.snipcart.com" />
<link rel="stylesheet" href="https://cdn.snipcart.com/themes/v3.7.1/default/snipcart.css" />
```
3. Add this before the closing `</body>` tag:
```html
<script async src="https://cdn.snipcart.com/themes/v3.7.1/default/snipcart.js"></script>
<div hidden id="snipcart" data-api-key="YOUR_API_KEY"></div>
```

## Connect Contact Form (Free Options)

### Option A: Formspree (easiest)
1. Sign up at https://formspree.io (free tier: 50 submissions/month)
2. Change the form action to your Formspree endpoint

### Option B: Netlify Forms
If deploying on Netlify, just add `netlify` attribute to your form tag.

## Customize

- **Content**: Edit text directly in the page files under `app/`
- **Colors**: Change brand colors in `tailwind.config.js`
- **Font**: Change the Google Font import in `app/globals.css`
- **Photo**: Replace the placeholder in `app/about/page.js` with an `<img>` tag
- **Testimonials**: Replace placeholder testimonials in `app/page.js` with real ones
- **Case Studies**: Replace placeholder case studies in `app/portfolio/page.js`
- **Blog Posts**: Replace placeholder posts in `app/blog/page.js` with real content

## Total Running Cost

| Item                    | Cost          |
|-------------------------|---------------|
| Domain (Cloudflare)     | ~$10-12/year  |
| Hosting (Vercel free)   | $0/month      |
| SSL Certificate         | $0 (included) |
| Ecommerce (Snipcart)    | 2% per sale   |
| **Total**               | **~$1/month** |
