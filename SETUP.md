# Setup Guide — RotorOps

## Prerequisites
- Cloudflare account (free tier works)
- GitHub account
- Node.js 18+

## 1. Cloudflare Builds (git connected — no API token needed)

The worker is connected to the GitHub repository via Cloudflare Builds.
Push to `main` with changes in `worker/` triggers automatic deploy.

No API token or GitHub secrets required.

## 2. Manual deploy (optional)

```bash
cd worker
npm install -g wrangler
wrangler deploy
```

## 3. Enable GitHub Pages

Go to Settings → Pages → Source: "Deploy from a branch" → Branch: main, Folder: /docs

## 4. Enable GitHub Pages

Go to Settings → Pages → Source: "Deploy from a branch" → Branch: main, Folder: /docs

## Live URLs

- **Service:** https://aeroops.hheylau.workers.dev
- **GitHub Pages:** https://altcar.github.io/rotorops/
- **GitHub Repo:** https://github.com/altcar/rotorops

## Business Contact

- **Email:** connecti@shalev.eu.org
- **GitHub:** https://github.com/altcar
- **LinkedIn:** https://www.linkedin.com/in/shalevl/
- **Location:** Bristol, UK

## Payments

For paid tiers (Builder $19/mo, Fleet $99/mo), contact connecti@shalev.eu.org to set up a Stripe subscription.
