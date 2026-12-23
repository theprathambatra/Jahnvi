# Jahnvi Kalia

[View the portfolio](https://theprathambatra.github.io/Jahnvi/)

Personal portfolio for public relations and communications. The site includes a responsive portrait, a Porsche opening sequence, selected campaigns, a photo gallery, an interactive pitch generator and a downloadable résumé.

## Preview

Run this from the repository root with Python 3 installed.

```sh
python3 -m http.server 8000 --directory dist
```

Open [localhost:8000](http://localhost:8000/). Press Escape to skip the opening sequence.

## Edit and rebuild

- `build.cjs` generates the main pages and six project pages.
- `doodles.cjs` holds the hand-drawn SVG icons used by the page generator.
- `hero.html` contains the homepage portrait and greeting.
- `projects.js` contains project descriptions and image references.
- `dist/` contains the ready-to-serve website, including the original CSS, browser scripts, photos, fonts, license files and résumé. Keep this directory when rebuilding.

After changing the generator, hero or project data, run the following with Node.js installed.

```sh
node build.cjs
```

No package installation is required. Commit the generated pages at the repository root and inside `dist/` together with the source changes.

## Hosting

GitHub Pages serves the root of `main`. The root pages load shared assets from `dist/`. Keep `.nojekyll` in place. For other static hosts, deploy the contents of `dist/` alone. Relative links support both domain roots and subdirectories.

Font licenses are in `dist/`. The menu photograph of Billie Eilish is by [Raph_PH](https://commons.wikimedia.org/wiki/File:BillieEilishO2140725-39_-_54665577407_(cropped).jpg), displayed in monochrome under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
