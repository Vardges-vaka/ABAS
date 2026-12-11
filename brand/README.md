# Al Bait Al Soory: brand folder

- `brand-book.pdf` (and `brand-book.html`): the rules.
- `kit/logo`: logo versions, SVG and PNG.
- `kit/colors`: `colors.json` and `swatches.png`.
- `kit/fonts.md`: fonts and links.
- `kit/social`: profile picture, covers, highlight covers.
- `kit/templates`: `png` (ready) and `html` (editable, lines marked EDIT).
- `assets/photos`: resized copies of the restaurant's own dish photos.
- `src`: the builder. After an edit run `node brand/src/build.mjs` from the project root. It rebuilds everything and overwrites hand edits in `kit/templates/html`, so keep lasting changes in `src/art.mjs`.
