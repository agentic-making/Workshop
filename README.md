# Agentic Making — CHI 2027 Workshop website

A static, single-page site. There is no build step: open `index.html` in a browser to preview it.

## Files

| File | What it holds |
|---|---|
| `index.html` | All page content |
| `styles.css` | Layout and the black/neon theme (colors are variables at the top) |
| `script.js` | Mobile menu, portrait loading, scroll effects |
| `assets/` | Hero image, Figure 1, favicon, social preview image |
| `pdf/` | The workshop proposal |

## Common updates

**Add organizer photos.** Save a square image (about 400 × 400 px) under the name the card expects, for example `assets/organizers/liang-he.jpg`. The photo replaces the initials automatically. Each card's expected path is its `data-photo` attribute in `index.html`. Keynote photos work the same way under `assets/keynotes/`.

**Open submissions.** In `index.html`, search for `Submission form opening soon`. Replace that `<span>` with the link shown in the comment just above it, using the real form URL.

**Announce the second keynote.** Search for `Second keynote` in `index.html` and fill in the name and affiliation. Copy the structure of the Karthik Ramani card, including `data-photo`.

**Post the schedule.** The program shows offsets within each session (`0:00`, `0:10`, …). When CHI assigns the time slot, replace them with clock times in the `timeline__time` blocks, and add the workshop day to the "Workshop" row of the Key details card.

## Publishing on GitHub Pages

The proposal lists the site address as `https://agentic-making.github.io/Workshop/`. To publish there, put the contents of this folder at the root of a repository named `Workshop` under the `agentic-making` GitHub organization, then enable Pages for the `main` branch in the repository settings.
