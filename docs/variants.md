# Parallel copies (variants)

The site exists as several parallel copies for comparing design directions.
`main` is the source of truth and what GitHub Pages serves; variants carry one
direction each and are merged or deleted by decision, never by drift.

| Branch | Worktree | Port | Repo | Differs in |
|---|---|---|---|---|
| main | austynmccall-site | 8000 | austynmccall | chaos collage film gallery |
| design/white-poppins | austyn-white-poppins | 8010 | austynmccall-white-poppins | white field + Poppins voice |
| design/yellow-poppins | austyn-yellow-poppins | 8011 | austynmccall-yellow-poppins | yellow field + Poppins voice |
| design/carousel-overlay | austyn-carousel-overlay | 8012 | (local) | tattoo carousels with corner arrows |
| design/film-masonry | austyn-film-masonry | 8013 | (local) | film gallery as plain masonry columns |

## Rules

- Start a copy: `git worktree add -b design/<name> ../<dir> main`, then
  `tools/serve.sh <port> <dir>`; stop with `tools/stop.sh <port> <dir>`
  (PIDs live in `.run/`; never kill by command pattern)
- Keep everything except the tested direction in sync with main (film js,
  booking, css infra); diverge only on what the variant exists to compare
- Merge a winner into main when decided; delete losing worktree + branch the
  same day
- Record any new port here