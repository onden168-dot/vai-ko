# VAI KO — Official Shop

The official shop website for **VAI KO VC**: ranks, game passes and VAI KO outfits.

Built with **Next.js 15**, **TypeScript** and **Tailwind CSS v4**, exported as a static site and hosted free on **GitHub Pages**.

## How buying works

The website never takes payments and never handles Robux. Every **Buy on Roblox** button opens the real Game Pass or Marketplace item on **roblox.com**, where the player pays with their own Robux. Robux goes to your Roblox account. Items without a Roblox link show **Coming soon**. Only `https://*.roblox.com` links are accepted, so the shop can never send buyers to a fake payment page.

## Editing the shop (admin)

1. Open the site → footer → **Admin**, sign in. Default password: `VaiKo-Admin-2026!`
2. **Items**: add, edit, reorder, hide or delete ranks, game passes and clothing. Set the Robux price and paste the Roblox link.
3. **Edit shop**: shop name, tagline, homepage text, announcement bar, game link, group link, footer and colour theme.
4. Changes appear for you instantly as a preview (amber bar at the top). Visitors don't see them yet.
5. **Publish** → **Copy shop data** → replace `DEFAULT_SHOP` in `src/lib/shop-data.ts` with it (or ask Claude to commit it). GitHub Actions rebuilds and the site is live in about a minute.

### Change the admin password

Set the repository variable / env `NEXT_PUBLIC_ADMIN_PASSWORD_HASH` to the SHA-256 of `vaiko-admin:<new password>`.
On a static site this password only guards the editor screen. It can't change the live shop, because publishing goes through GitHub.

## Prices must match Roblox

The price shown on the site is for display. The real price is whatever you set on the Game Pass / item on Roblox, so keep them the same.

## Develop

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static site in ./out
```

## Deploy (GitHub Pages, free)

`.github/workflows/deploy.yml` builds and deploys on every push to `main`.
One-time setup: repo **Settings → Pages → Source: GitHub Actions**.
Site URL: `https://<user>.github.io/<repo>/`

## Structure

```
src/app/            page.tsx (home), store/ (shop), item/ (?id=), login/ (admin), admin/
src/components/     Navbar, Footer, ItemCard, ItemArt, BuyButton, PlayButton, admin/*
src/lib/shop-data.ts  ← the published shop (items + settings)
src/lib/store-context.tsx  admin draft/preview logic
```

---

Roblox and Robux are trademarks of Roblox Corporation. VAI KO is not affiliated with or endorsed by Roblox Corporation.
