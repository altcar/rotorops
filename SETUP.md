# Setup Guide — RotorOps

## Prerequisites
- Cloudflare account (free tier works)
- GitHub account
- Node.js 18+

## 1. Create a Cloudflare API Token

1. Go to https://dash.cloudflare.com/profile/api-tokens
2. Click "Create Token"
3. Use "Edit Cloudflare Workers" template, or create custom with:
   - **Account: Workers Scripts: Edit**
   - **Account: Workers KV Storage: Edit**
   - **Account: Workers AI: Read**
4. Set Account Resources to your account
5. Copy the token

## 2. Set GitHub Secrets

```bash
gh secret set CLOUDFLARE_API_TOKEN --repo altcar/rotorops
# paste your token when prompted

gh secret set CLOUDFLARE_ACCOUNT_ID --repo altcar/rotorops
# value: 4012f7f23d815ed28c0f45e8ce57cd3e
```

## 3. Deploy

Push to `main` — GitHub Actions will automatically deploy the worker.

Or deploy manually:
```bash
cd worker
npm install -g wrangler
wrangler deploy
```

## 4. Enable GitHub Pages

Go to Settings → Pages → Source: "Deploy from a branch" → Branch: main, Folder: /docs

## Live URLs

- **Service:** https://rotorops.hheylau.workers.dev
- **GitHub Pages:** https://altcar.github.io/rotorops/
- **GitHub Repo:** https://github.com/altcar/rotorops

## Business Contact

- **Email:** connecti@shalev.eu.org
- **GitHub:** https://github.com/altcar
- **LinkedIn:** https://www.linkedin.com/in/shalevl/
- **Location:** Bristol, UK

## Payments

For paid tiers (Builder $19/mo, Fleet $99/mo), contact connecti@shalev.eu.org to set up a Stripe subscription.