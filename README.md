# Purple OS website

Static website source for GitHub Pages.

## Preview locally

From the repository root:

```sh
python3 -m http.server 8000 --directory docs
```

Then open http://localhost:8000.

## Publish with GitHub Pages

In the repository settings, open **Pages**, choose **Deploy from a branch**, select the `main` branch and the `/docs` folder, then save. Once the website branch is merged, GitHub Pages will publish the site at the repository's Pages URL.

The site deliberately links to the repository build guide instead of offering a download button: the repository currently has no published GitHub Release assets. All screenshots are existing repository assets under `docs/`.

## Files

- `index.html` — page structure and verified project copy
- `assets/site.css` — responsive Purple Midnight design
- `assets/site.js` — mobile navigation, year and copy button
- `assets/favicon.svg` — simple Purple OS mark
