# Leaves website

One-page site in plain HTML, CSS and JavaScript. There is no build step.

## Replace before launch

| What | Placeholder now | Where |
|---|---|---|
| Phone | (512) 555-0148 | `index.html`: search `555-0148` and `+15125550148` |
| Email | hello@leaves.example | `index.html` |
| Address | 123 Sample Street | `index.html`, footer |
| Hours | Monday to Saturday, 7 am to 6 pm | `index.html`: top bar and contact (the "6 days a week" fact must match) |
| Reviews | Three made-up samples | `index.html`: `SAMPLE REVIEWS`. Use real reviews, then delete each "Sample review" label |
| Before and after | Stock photo, "before" made by editing it | `assets/images/before-walk.webp`, `after-walk.webp`, and the note below the slider |
| Photos | Unsplash stock | `assets/images/` |
| Share image link | Relative path | `index.html`, `og:image`: use the full URL of your domain |

Confirm these statements match how you work: one crew for every service, written quotes, a drawing and plant list, a walkthrough at the end, debris hauled off, painted oak cuts, and planning around oak wilt season.

## Preview locally

    python -m http.server 4173

Then open http://localhost:4173.

## Deploy

1. Push this folder to a GitHub repository.
2. In Vercel, choose Add New > Project and import the repository.
3. Set Framework Preset to "Other", leave the build command empty, and deploy.

## Stock photo sources

Unsplash License (free for commercial use). The file is at `https://images.unsplash.com/photo-<id>`.

| File | Photo id |
|---|---|
| hero, hero-small, share | 1786654026766-8c6422fcbb84 |
| terrace | 1794843655183-8e7751dc1ef8 |
| hardscaping | 1761637822987-282e320d7ee9 |
| tree-work | 1626828476637-5bd713ef9f22 |
| xeriscaping | 1763147635949-b9b9940cde3d |
| live-oak | 1754321871548-61bdbc6f1506 |
| before-walk, after-walk | 1718019136589-153f99372c75 |
| gallery-agave | 1781030332057-09f9f3331432 |
| gallery-rock-garden | 1791237509384-89c3bb0815ce |
| gallery-patio | 1780838446281-9394772d07a8 |
| gallery-flagstone | 1795940513023-19ee60b6a598 |
| gallery-courtyard | 1791272973550-88294bbbae7c |
| gallery-crew | 1734079692160-fcbe4be6ab96 |
