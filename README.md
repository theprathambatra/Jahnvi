# Jahnvi Kalia

Personal portfolio for public relations and communications. The site includes a responsive portrait, a Porsche opening sequence, selected campaigns, a photo gallery, an interactive pitch generator and a downloadable résumé.

## Preview

Run this from the repository root with Python 3 installed.

```sh
python3 -m http.server 8000 --directory dist
```

Open [localhost:8000](http://localhost:8000/). Use a web server so that root-relative URLs resolve correctly. Press Escape to skip the opening sequence.

## Edit and rebuild

- `build.cjs` generates the main pages and six project pages.
- `hero.html` contains the homepage portrait and greeting.
- `projects.js` contains project descriptions and image references.
- `dist/` contains the ready-to-serve website, including the original CSS, browser scripts, photos, fonts, license files and résumé. Keep this directory when rebuilding.

After changing the generator, hero or project data, run the following with Node.js installed.

```sh
node build.cjs
```

No package installation is required. Commit the regenerated HTML files together with the source changes.

## Hosting

Serve `dist/` as the document root on a static host. The site uses root-relative links. A host serving the site under a subdirectory such as `/Jahnvi/` will require a URL prefix adjustment.

Font licenses are in `dist/`. The menu photograph of Billie Eilish is by [Raph_PH](https://commons.wikimedia.org/wiki/File:BillieEilishO2140725-39_-_54665577407_(cropped).jpg), displayed in monochrome under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
