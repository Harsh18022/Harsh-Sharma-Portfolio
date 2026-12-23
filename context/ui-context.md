# UI Context

## Theme

One person, two moods. The developer side is quiet: pale morning
blue, navy text, lots of space. The designer side is a sweet shop:
pastel hills, sticker lettering, things that move when you do.
Nothing uses pure black, hard red or sharp corners.

## Colors

| Role                  | CSS Variable                            |
| --------------------- | --------------------------------------- |
| Developer background  | `--mist`, `--mist-deep`                 |
| Developer text        | `--navy`, `--navy-soft`                 |
| Developer buttons     | `--blue`                                |
| Designer sections     | `--butter`, `--blush`, `--matcha`, `--sky`, `--lilac` |
| Designer text         | `--plum`                                |
| Sticker letters       | `--coral`, `--blueberry`, `--leaf`, `--tangerine`, `--grape`, `--rose` |

Values live in `app/globals.css`. Each page sets `--ink` and
`--button`, which shared components use.

## Typography

| Role                        | Font      | Variable |
| --------------------------- | --------- | -------- |
| Everything on both sides    | Poppins   | `--text` |
| Designer headlines, letters | Shrikhand | `--play` |

## Layout Patterns

- Designer sections are `.play-hill`: each one rolls over the last
- `BouncyText` for sticker lettering, `Mascot` for the character
- Developer sections after the demo are `.dev-split`: heading on the
  left, content on the right, first lines on one baseline
- `.prints` lays photos out in even rows, whatever their shape
- The photo is `HarshPhoto` on every page, so it glides between them

## Motion

- Scroll effects use CSS scroll timelines, so they only move while
  the visitor scrolls. Browsers without support show the end state.
- The social media section is pinned with GSAP ScrollTrigger: sets of
  posts change from right to left while their text rises into place.
- Everything respects reduced motion.
