# Montone store

Website for Montone (montone.ae): a home view with Shopify checkout and a café view that sends quote requests instead of showing prices.

Prepared by McCollins Media.

## What's in this folder

- `index.html`: the page itself.
- `assets/`: the site's code (`app.js`, `app.css`) and all images.
- `api/`: small server functions that run on Vercel:
  - `products.js` loads live products, prices and photos from Shopify.
  - `quote.js` sends café quote requests.
  - `subscribe.js` handles newsletter sign-ups.
- `docs/montone-sheet-script.gs`: the Google Sheet script that logs quote requests.
- `vercel.json`: page addresses and caching settings.

There's no build step. Vercel serves the files as they are.

## Put it live from GitHub

1. Create a new repository on GitHub and upload everything in this folder. `README.md`, `index.html`, `assets`, `api` and the rest should sit at the top level, not inside another folder.
2. In Vercel, click **Add New → Project**, choose the repository, and click **Deploy**. Leave every setting as it is: no framework, no build command.
3. After this, every change pushed to GitHub goes live automatically.

## Optional settings (Vercel → Project → Settings → Environment Variables)

These turn on email and Google Sheet copies of quote requests. Quotes reach WhatsApp without them.

| Name | What it is |
|---|---|
| `RESEND_API_KEY` | Key from resend.com, used to email quote requests |
| `QUOTE_EMAIL_TO` | Address that receives quote requests |
| `QUOTE_EMAIL_FROM` | Sender address, on a domain verified in Resend |
| `SHEET_WEBHOOK_URL` | Web app link of the Google Sheet script in `docs/` |
| `SHEET_SECRET` | The same secret word set inside that script |

Redeploy once after adding them.

## Common edits

- Phone and WhatsApp numbers: `WA` and `WAN` at the top of `assets/app.js`.
- After changing `app.js` or `app.css`, raise the `?v=` number in `index.html` so browsers load the new version.
