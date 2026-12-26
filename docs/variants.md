# Parallel copies (variants)

The site exists as several parallel copies for comparing design directions.
`main` is the source of truth and what GitHub Pages serves; variants carry one
direction each and are merged or deleted by decision, never by drift.

All copies share the film-masonry gallery (plain masonry columns, no collage).
The four variants are the 2 × 2 grid of field color × type family.

| Branch | Worktree | Port | Repo | Field | Type |
|---|---|---|---|---|---|
| main | austynmccall-site | 8000 | austynmccall | yellow | Space Grotesk |
| design/white-poppins | austyn-white-poppins | 8010 | austynmccall-white-poppins | white | Poppins |
| design/yellow-poppins | austyn-yellow-poppins | 8011 | austynmccall-yellow-poppins | yellow | Poppins |
| design/white-grotesk | austyn-white-grotesk | 8012 | (local) | white | Space Grotesk |
| design/yellow-grotesk | austyn-film-masonry | 8013 | (local) | yellow | Space Grotesk |

(`design/yellow-grotesk` matches `main`; its worktree directory keeps the old
`austyn-film-masonry` name.)

## Rules

- Start a copy: `git worktree add -b design/<name> ../<dir> main`, then
  `tools/serve.sh <port> <dir>`; stop with `tools/stop.sh <port> <dir>`
  (PIDs live in `.run/`; never kill by command pattern)
- Keep everything except the tested direction in sync with main (film js,
  booking, css infra); diverge only on what the variant exists to compare
- Merge a winner into main when decided; delete losing worktree + branch the
  same day
- Record any new port here
