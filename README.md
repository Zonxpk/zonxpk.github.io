# zonxpk.github.io

Personal GitHub Pages site for Pakawat Smutkun.

This repository is a collection of static portfolio pages and product case-study prototypes:

- `/index.html` is the main portfolio landing page.
- `/break-even/` is **When?**, a parody Thai super app: a home page with a playable order, plus how the real app is built.
- `/edusight/` is **Code Replay** (first called EduSight): replay how a student wrote their code.
- `/thaimart/` is **Shelf Ready** (first called ThaiMart): follow one bag from seller to store to shopper.
- `/performance-management/` is **Pay Reason**: turn a 360 degree review into a raise and a reason.
- `/work/` holds two rebuilt internal tools with invented data. `mall.html` is Mall Ops (CP ORIGIN): floor plan, event bookings, leads, monthly report, branches, site visits and approvals. `identity.html` is Identity checks (blockfint): review queue, cases, customer capture, check rules and quality. They share `console.css` and `console.js`. Rules, screens and tests are separate: `bun work/mall.test.js`.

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
