# zonxpk.github.io

Personal GitHub Pages site for Pakawat Smutkun.

This repository is a collection of static portfolio pages and product case-study prototypes:

- `/index.html` is the main portfolio landing page.
  - The company work scenes, Space Twin and the header use `assets/deck.css` and `assets/deck.js`. On a laptop Space Twin is the last stop in the same frame as the scenes. On touch screens and narrow windows the scenes become a pile of cards to swipe, and the page scrolls freely. The scene markup is in `index.html`; without scripts every scene is listed one under another.
  - `assets/sound.js` makes the sounds in code, with no audio files. One mechanical knock plays for each slide, press, card and menu. They are off until the visitor presses Sound in the header.
  - `assets/space-twin/hero.js` is the packed Space Twin hero. Rebuild it from `tools/space-twin-hero/`.
- `/break-even/` is **When?**, a parody Thai super app: a home page with a playable order, plus how the real app is built.
- `/edusight/` is **EduSight**: student monitoring for a coding academy. The home page opens `original.html`, the teacher and parent dashboard.
- `/thaimart/` is **Shelf Ready** (first called ThaiMart): follow one bag from seller to store to shopper.
- `/performance-management/` is **Pay Reason**: turn a 360 degree review into a raise and a reason.
- `/work/floor.html` is the rebuilt mall floor plan from CP ORIGIN, with invented data: leases, sales, rent and events on one plan. Rules are in `floor.js`; test with `bun work/floor.test.js`.

## What’s inside

- A lightweight, no-build static site
- Custom HTML, CSS, and vanilla JavaScript
- Multiple presentation modes for hiring managers, technical leads, and recruiters
- Interactive product evidence through runnable prototypes and live embeds
- Accessibility-conscious structure with keyboard and reduced-motion support

## Local Preview

You can open the HTML files directly in a browser, or serve the repo locally:

```bash
python3 -m http.server 8000
```

Then visit:

- `http://localhost:8000/`
- `http://localhost:8000/break-even/`
- `http://localhost:8000/edusight/`
- `http://localhost:8000/thaimart/`
- `http://localhost:8000/performance-management/`

## Project Structure

```text
.
├── index.html
├── break-even/
│   └── index.html
├── edusight/
│   ├── index.html
│   ├── teacher.html
│   ├── parent.html
│   ├── js/
│   ├── css/
│   └── data/
├── performance-management/
├── thaimart/
│   ├── index.html
│   ├── 01-smartrewards.html
│   ├── 02-localpick.html
│   └── 03-vendorexpress.html
└── README.md
```

## Notes

- There is no build step for the root site.
- The `edusight` folder has its own `package.json` for targeted testing and local serving.
- Some `.bak` files are kept as backups while iterating on the first Shelf Ready prototype.
