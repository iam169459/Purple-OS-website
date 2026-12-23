# Purple OS website

Public-facing showcase for Purple OS. The OS itself is a private project; this repository contains only the public website and illustrative interface artwork built with HTML and CSS.

## Preview locally

From the repository root:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish with GitHub Pages

In repository settings, open **Pages**, choose **Deploy from a branch**, select the `main` branch and the `/(root)` folder, then save.

## Privacy

The site intentionally does not link to the private OS repository or expose source code, build instructions, internal documentation, roadmap details, or private screenshots. The desktop shown on the page is an original CSS concept illustration, not a screenshot of a released build.

## Files

- `index.html` — public landing page
- `assets/site.css` — responsive glassmorphism design
- `assets/site.js` — mobile navigation and year
- `assets/favicon.svg` — site icon
