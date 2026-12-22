# Stocks.RWA.win (DStocks) homepage

Static Next.js 16 marketing site (App Router, static export), Tailwind 4, TypeScript, Framer Motion and Lucide.
All copy, tiles and links live in `src/content/site.ts`. Every account action points to the single `DASHBOARD_LINK` constant there ([Dashboard link], to confirm).

## Run locally (Windows, macOS or Linux)

Requires Node.js 20 or newer.

```
npm install
npm run dev
```

Then open http://localhost:3000.

## Build the static site

```
npm run build
```

The static output is written to `out/` (serve it with any static host).

## Assets

`public/` already contains the exported glass tiles (`public/tiles/`), images and logos.
`npm run assets` re-exports tiles from the designer's handoff folder; it is skipped automatically when that folder is not present (for example on Windows), so the shipped `public/` files are used as they are.

## Notes

- Items marked [TO CONFIRM] in `src/content/site.ts` still need confirmation.
- Company logos appear only as examples of stocks that can be tokenized, not as partners.
