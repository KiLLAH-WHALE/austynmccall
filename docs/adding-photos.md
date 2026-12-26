# Adding photos

Photos arrive as inbox screenshots and leave as site JPEGs.

- Inboxes: `~/tattoo-inbox`, `~/ceramic-inbox` — drop PNG/JPG there
- Convert: `magick "<src>" -quality 88 images/<name>.jpg`
- Names are content-based and stable (`tattoo-back-script-dragonfly.jpg`,
  `ceramic-cup-fantasy-script.jpg`, …). Swapping in a real photo means
  overwriting the same path; html, alt text and grids need no edits
- Film list (`js/film-images.js`): after adding entries run
  `python3 tools/film-dims.py` to fetch intrinsic dimensions so the gallery
  can reserve each aspect before its photo loads
- Alt text: look at each photo and describe placement and style
  ("blackwork tattoo of open scissors on the thigh"), never just "photo"
- Shop cards: prices/titles read `price tbd` until real numbers exist;
  replace the placeholder line, keep the card structure
- Inbox screenshots carry Instagram UI chrome; that is accepted for
  prototypes and disappears when real photos replace them