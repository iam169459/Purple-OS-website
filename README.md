# Purple OS website

A polished public-facing showcase for Purple OS, with a Purple Midnight visual system, glass surfaces, CSS 3D depth, pointer-responsive tilt, and an interactive desktop concept.

The operating-system project itself is private. This repository contains only the public website; it does not publish the OS source code, internal documentation, build instructions, private roadmap, or private screenshots.

## Preview locally

From the repository root:

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Publish with GitHub Pages

In repository settings, open **Pages**, choose **Deploy from a branch**, select the `main` branch and the `/(root)` folder, then save.

## Design and interaction

- Responsive Purple Midnight design with layered glass surfaces.
- CSS 3D scene and orbital hero element.
- Pointer-responsive depth on supported desktop devices.
- Interactive desktop concept apps (illustrative only).
- Scroll progress, active navigation and section reveals.
- Keyboard focus styles and reduced-motion support.
- No third-party 3D runtime or framework dependency.

## Privacy

The desktop preview is an illustrative website concept, not a screenshot or a live build of the operating system. The public page intentionally avoids links to the private OS repository and does not reveal internal code, build instructions, development documentation, roadmap details, or private project assets.

## Files

- `index.html` — public landing page and metadata
- `assets/site.css` — visual system, responsive layout and 3D effects
- `assets/site.js` — desktop concept, navigation and motion interactions
- `assets/favicon.svg` — site icon
