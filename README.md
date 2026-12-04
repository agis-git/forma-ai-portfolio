# FORMA / AI

My creative AI portfolio brings together the software I build, the 3D films I make for GNC Visuals, and small experiments you can play with in your browser.

**[Open the portfolio](https://agis-git.github.io/forma-ai-portfolio/)** · [Browse all 14 projects](https://agis-git.github.io/forma-ai-portfolio/#work) · [Watch the GNC Visuals reel](https://agis-git.github.io/forma-ai-portfolio/#project/gnc-visuals)

[![FORMA / AI homepage with the copper and silver Orbital Knot sculpture](docs/portfolio-preview.webp)](https://agis-git.github.io/forma-ai-portfolio/)

## Independent projects

| Project | Inside the portfolio |
| --- | --- |
| [GhostNet](https://agis-git.github.io/forma-ai-portfolio/#project/ghostnet) | Launcher artwork from the GhostNet Tactical Android test build, version 0.3.45. |
| [DPL SEO Audit Site](https://agis-git.github.io/forma-ai-portfolio/#project/dpl-seo-audit-site) | A look at the dashboard for reviewing page metadata, image alt text, and internal links. |
| [Site Security](https://agis-git.github.io/forma-ai-portfolio/#project/site-security) | The CyberInspector dashboard for reviewing website security findings and comparing past reviews. |
| [Trashly](https://agis-git.github.io/forma-ai-portfolio/#project/trashly) | A Discord bot for moderation, channel statistics, community activities, and AI-assisted questions. |
| [Aegis Antivirus](https://agis-git.github.io/forma-ai-portfolio/#project/aegis-antivirus) | A Windows application for file scanning, quarantine, and malware triage, built with Rust and .NET. |
| [GNC Visuals](https://agis-git.github.io/forma-ai-portfolio/#project/gnc-visuals) | A silent reel and stills from three 3D films featuring a gyroscope, a camera, and the NYX hypercar. |

## Try the studio experiments

- **Make a print.** Set a title and ink color in [Poster Press](https://agis-git.github.io/forma-ai-portfolio/#project/poster-press), then download the 700 × 880 PNG. For a different palette, dial in a hue with [Chromatic Index](https://agis-git.github.io/forma-ai-portfolio/#project/chromatic-index).
- **Compose a loop.** In [Signal Garden](https://agis-git.github.io/forma-ai-portfolio/#project/signal-garden), switch on a few notes, press play, and change the tempo while the eight-step pattern repeats.
- **Explore a form.** Shift the ridges in [Landscapes in Lines](https://agis-git.github.io/forma-ai-portfolio/#project/landscapes-in-lines), inspect the three sculptures in [Material Studies](https://agis-git.github.io/forma-ai-portfolio/#project/material-studies), or change a CSS swatch in [From Code to Color](https://agis-git.github.io/forma-ai-portfolio/#project/from-code-to-color).
- **Shape an idea.** Follow an exhibition request through [From Note to Brief](https://agis-git.github.io/forma-ai-portfolio/#project/from-note-to-brief). In [Prompt Workbench](https://agis-git.github.io/forma-ai-portfolio/#project/prompt-workbench), choose a subject and direction, then copy the prompt into your preferred AI tool.

## Run locally

The portfolio is a static site built with HTML, CSS, and vanilla JavaScript. Clone the repository and open `index.html` in your browser, or serve it locally with Python 3.

```sh
git clone https://github.com/agis-git/forma-ai-portfolio.git
cd forma-ai-portfolio
python -m http.server 8000 --bind 127.0.0.1
```

Open [the local portfolio](http://127.0.0.1:8000/). The artwork, film clips, and interactive controls run locally.

## Inside the repository

| File | What it contains |
| --- | --- |
| [index.html](index.html) | The homepage, project cards, and workbench layout. |
| [style.css](style.css) | Typography, responsive layouts, and project views. |
| [archive.js](archive.js) | Project notes, search, filters, and direct project links. |
| [studio.js](studio.js) | Canvas artwork, the Web Audio sequencer, and experiment controls. |
| [projects/](projects/) | Interface previews, project artwork, and GNC Visuals media. |

GitHub Pages serves the site from the root of `main`.
