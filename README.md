# VENZO

Brutalism + Liquid Glass tools dashboard powered by DINZ API.

## Requirements
- Node.js 18.17+
- A DINZ API key (optional for endpoints that allow anonymous access)

## Run locally
```bash
npm install
cp .env.example .env.local
# Edit .env.local and paste a freshly generated key
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel
1. Upload this project to a private GitHub repository or import it into Vercel.
2. In Vercel Project Settings → Environment Variables, add:
   - `DINZ_API_KEY` = your newly generated DINZ key
   - `DINZ_BASE_URL` = `https://api.dinz.biz.id`
3. Redeploy.

## API integration
- `GET /api/catalog` fetches DINZ documentation and extracts endpoint-shaped paths. If DINZ renders the catalogue entirely client-side, it falls back to a small starter list; in that case the UI warns that the catalogue is partial.
- `GET /api/proxy/<endpoint-path>?<params>` forwards requests to DINZ from the server and injects `DINZ_API_KEY` server-side.
- The proxy is fixed to the DINZ host and only accepts GET requests. A small set of identity, account-verification and telecom-related path patterns are intentionally blocked.

## Important
Do not commit `.env.local`, paste private keys into frontend code, or expose a real key in a public repository. Rotate any key that has been shared publicly.
