# AdsWise chat proxy (Cloudflare Worker, free plan)

1. `cd worker`
2. `npx wrangler login`
3. `npx wrangler secret put GEMINI_API_KEY`   (paste your Gemini key when prompted)
4. `npx wrangler deploy`  -> prints a URL like https://adswise-chat.<you>.workers.dev
5. Put that URL in `.env.local` of the site:  NEXT_PUBLIC_CHAT_API_URL=https://adswise-chat.<you>.workers.dev
6. Rebuild the site (`npm run build`) and upload `out/` again.

The key is never stored in the website code or repository.
