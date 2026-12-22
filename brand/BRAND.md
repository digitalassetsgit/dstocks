# DStocks — Brand System v1.0

Proposal, 1 November 2026. Grounded in the live landing-page copy. It adds no product, regulatory, availability or partnership claims.

The board is `brand/dstocks-brand-kit.png` (source: `brand/dstocks-brand-kit.html`). The vector mark is `brand/dstocks-mark.svg`.

---

## 1. The idea: the dot is the difference

Every DStock carries its origin in its ticker: **AAPL.d**. The dot is the smallest possible mark of the change — the point where a familiar share becomes a digital asset. It is also the point where the familiar becomes legible to a new market.

The brand should feel like the names it carries: established, precise, unhurried. The technology is new; the tone is not breathless.

**Brand architecture**

| Level | Name | Mark |
| --- | --- | --- |
| Platform | Stocks.RWA.win | Existing isometric S (keep) |
| Product | DStocks | Proposed dot-d mark (this book) |
| Ecosystem | RWA Chain, RWAUSD.Ai, DiPay.Ai, Gold.RWA.win | Their own marks; never merge into DStocks |

**Positioning.** For eligible investors outside the United States, DStocks is the plain-spoken way to hold tokenized stocks and ETFs: the names they know, in a format built for digital markets.

**Promise.** One share. One DStock.

**Character.** Institutional-modern. Calm, exact, quietly confident. Not a crypto startup, not a legacy broker, not a trading game.

**What the brand is not:** hype, speculation, speed-for-its-own-sake, neon, coins, rockets, mascots, fake dashboards, price theatrics.

---

## 2. The mark

A lowercase **d** built from two shapes: a filled circle (the bowl) and a stem.

- The **dot** is the share — the real thing underneath.
- The **stem** is the token — the digital form around it.
- The **join** is the 1:1 relationship.

It is not a letterform with a decorative dot added. The dot is the bowl. This is what makes it specific to DStocks rather than a generic fintech monogram.

**Construction** (120 × 120 viewBox)

| Part | Measure |
| --- | --- |
| Bowl diameter | 60 units (r 30), centre 44, 72 |
| Stem | 18 wide, from y 10 to baseline y 102 |
| Overlap | 8 units; the stem covers the bowl's right edge |
| Top | 9-unit radius; bottom sits flat on the baseline |

**Clear space.** Keep at least one bowl radius (30 units) clear on all sides. Nothing enters this zone.

**Minimum sizes.** 16 px for the favicon/mark alone; 24 px in UI; 32 px in the site header. Below 16 px, use the dot alone only if the context already names DStocks.

**Variants**

- **On navy:** white stem, champagne bowl (primary).
- **On light:** navy stem, champagne bowl.
- **Single colour:** all-navy or all-white; the dot becomes a solid bowl. Use only when reproduction forbids champagne.

**Do not:** gradient the stem, outline the bowl, place the dot outside the stem, rotate the mark, add a shadow inside the mark, or set the wordmark in the mark's place.

**Lockup.** Mark + `DStocks`, set with a generous optical gap of about one-fifth the mark height (its built-in clear space counts toward it); wordmark in Inter Tight 600 at −5.5% tracking. The mark may appear alone; the wordmark may not appear without the mark in product contexts.

---

## 3. Color

The palette already lives in `src/app/globals.css`; do not fork it.

| Token | Hex | Role | Share |
| --- | --- | --- | --- |
| Midnight | `#000D3A` | Field, dark surfaces, primary type on light | ~67% |
| Electric | `#1E6BFF` | Action, links, focus, active states | ~18% |
| Teal | `#087F8C` | Proof: 1:1, verification, positive states | ~10% |
| Champagne | `#B99A5B` | The dot, the `.d`, value marks | ≤5% |
| Cool white | `#F5F7FA` | Light field and negative space | — |

**Tints on dark:** champagne `#E7C98B` for the `.d` and dots (contrast); aqua `#2BC0CC` for the filled connector dot. These are luminance adjustments of the core tokens, not new brand colours.

**Rules**

- Navy is the field, not a decoration; white space is part of the system.
- Electric blue is for action and emphasis, never for large backgrounds behind body copy.
- Teal means proof. Do not use it for marketing emphasis.
- Champagne is reserved for the dot, the ticker suffix and small value marks. It must never exceed 5% of a composition.
- No gradients on type. The one permitted gradient is the hero's navy-to-electric field.

---

## 4. Typography

| Role | Family | Weights | Use |
| --- | --- | --- | --- |
| Display and UI | Inter Tight | 400–700 | Headlines, body, buttons, navigation |
| Data | JetBrains Mono | 400–600 | Tickers, labels, prices, legal microcopy |

**Rules**

- Display tracking −4% to −5.5%; body tracking 0; line-height 1.02–1.1 for display, 1.5–1.6 for body.
- Tickers are always mono, with the `.d` in champagne. Never set a ticker in the sans.
- Eyebrows and status labels are mono, uppercase, 0.12–0.2em tracking.
- Sans argues; mono proves. Do not reverse the roles.
- Minimum body size 14 px; minimum label size 11 px (10 px for dense legal notes).

---

## 5. Voice

**Principles**

1. **Name the thing.** Stocks, ETFs, tokens, shares. No synonyms, no "assets" when "share" is meant.
2. **Qualify the claim.** If it is conditional, say so: "where applicable", "eligible investors outside the US".
3. **Short declaratives.** One idea per sentence. Full stops, not exclamation marks.
4. **Respect the reader.** Explain the structure, not the excitement.

**Do**

- "One share. One DStock."
- "Each DStock tracks one stock or ETF, backed 1:1 where applicable."
- "The names you know. As DStocks."
- "Know exactly what you hold."

**Don't**

- "Unlock the future of investing."
- "Own Apple stock on-chain, instantly."
- "Revolutionary", "democratize", "supercharge", "to the moon".
- "Guaranteed", "risk-free", "passive income".
- Any claim of partnership implied by a company logo.

**Lexicon**

| Use | Avoid |
| --- | --- |
| DStock, DStocks | dStock, d-stock, D-STOCK |
| `.d` suffix | ".D", "dot d" in customer copy |
| tokenized stock or ETF | crypto stock, synthetic share |
| backed 1:1 where applicable | fully collateralized, guaranteed |
| eligible investors outside the US | everyone, global access |

---

## 6. Signature elements

These are the assets that make DStocks recognisable without the logo.

1. **The ticker.** `AAPL.d` in mono, champagne suffix. The atomic unit of the brand.
2. **The dot.** A single champagne circle. Used as a status marker, an eyebrow separator, and the bowl of the mark. One per composition.
3. **The 1:1 connector.** Open circle → hairline → filled teal circle, labelled `1:1`. This is the brand's diagram, not a generic divider. The current Explore cards show only the label; restore the full diagram where space allows.
4. **Blue glass.** The transparent brand renders in `public/tiles`: one object per surface, deep blue light, one clean highlight, ideally champagne, no scene, no props.
5. **The hairline.** 1 px rules at low opacity separate ideas. No boxes inside boxes.

---

## 7. Applications

- **Site header.** Keep the Stocks.RWA.win corporate S and wordmark. Use the dot-d only in DStocks contexts: the Explore section, DStock cards, social avatars, product screens.
- **Explore cards.** Ticker first, dot-d or brand render second, 1:1 connector last. Status is a teal dot plus uppercase mono; it is not a traffic light.
- **Social / OG.** Navy field, one ticker, one line of copy, the mark. Never a price, chart or return figure.
- **App icon.** Navy or electric field, white stem, champagne bowl. No container shadow beyond the platform's own.
- **Documents and decks.** White field, navy type, one champagne rule, mono labels. The cover may use the dark field.
- **Motion.** Short, eased, physical. The mark does not spin, bounce or draw itself indefinitely. Respect `prefers-reduced-motion`.

---

## 8. Guardrails

- A company logo identifies the underlying company only. It never implies a partnership, endorsement or sponsorship. Keep the site's existing disclaimer wherever logos appear.
- Do not publish prices, yields, returns or availability in brand assets. Those are product data, not brand decoration.
- Every availability statement carries its condition: product, country, verification, eligibility.
- Do not describe a DStock as direct registered ownership of a share. The site's terms govern; the brand must not outrun them.
- Do not use the mark to imply that Stocks.RWA.win is a broker or exchange. Regulated services are provided by applicable partners.
- Champagne is never used to suggest gold, bullion or a guarantee.

---

## 9. Open items before adoption

1. Confirm the legal entity and the relationship between the DStocks product name and the Stocks.RWA.win platform name.
2. Clear the `.d` suffix and the dot-d mark for trademark use in target markets.
3. Confirm the jurisdiction list and the exact eligibility wording with legal; the brand book inherits the site's `[TO CONFIRM]` items.
4. Decide whether the existing S remains the platform mark long-term or is retired into the dot-d system.
5. Produce true vector wordmark outlines once the lockup is approved; the current wordmark is typeset in Inter Tight.
