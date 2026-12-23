# Pulse Amplified

Russ Social is a personal showcase. Visitors should see Russ, his writing, his apps and his record collection together, with direct links to everything else. Keep content visible and avoid carousels, tabs and internal scrolling.

## Layout

The named grid areas in `src/index.css` position the tiles rendered by `BentoGrid.tsx`. The board uses 95% of the viewport up to 1440px. Desktop gaps are 15px and corners are 26px. Below 1101px the gaps shrink to 10px.

| Width | Arrangement |
| --- | --- |
| Above 920px | Twelve columns. The profile and latest post split the first row 7/5. Social links span the second row. The counts and newest sleeves split 3/3/6. GitHub sits beside Tunes, followed by the full-width app dock, then writing beside books. |
| 641–920px | Four columns. The profile, social links and dock each span the board. The post sits beside the records and counts. The app dock separates the GitHub and Tunes row from the writing and books row. |
| Up to 640px | A single stack with the two counts side by side. Use 94% width, 20px corners and 16px padding. The social strip wraps to seven columns. The four-column dock follows Tunes and precedes writing. |

The profile is a container. Its typography, portrait and hand-drawn marks scale together. Keep clear space above the grid so the headphones can break the top edge. The shirt must meet the lower edge. Only the lime backdrop clips the equaliser.

## Colour and type

| CSS token | Light | Dark |
| --- | --- | --- |
| Page `--bg` | #E4E6EE | #090A0E |
| Tile `--tile` | #FFFFFF | #17191F |
| Inset `--soft` | #F4F5F7 | #282931 |
| Text `--ink` | #121316 | #F6F6FC |
| Secondary `--muted` | #5C6068 | #B2B4C1 |
| Lime `--accent` | #D3FC44 | #D3FC44 |
| Cobalt `--pop` | #3146F6 | #3146F6 |

Use a small shadow in light mode and an inset hairline in dark mode. Keep the lime hero, ink record tile, cobalt book tile and photo overlays consistent across themes. Each app has its own glow colour in configuration. Social marks are monochrome until hover or focus.

Use the locally hosted Bricolage Grotesque 800 for the name, counts and headings. Use DM Sans 400 and 700 for body copy and controls. Their open font licences live in `public/fonts`.

The first visit follows the operating system. The sun or moon button saves an explicit choice under `russ.social.theme`. The bootstrap in `index.html` sets the initial scheme before React paints. `useColorScheme` handles live system changes until the visitor chooses a theme and keeps the calendar and browser colour in sync.

## Components and motion

- **Profile** uses the transparent, self-animated SVG in `public/avatars/russ-headphones-animated.svg`. The blink and nod live inside the SVG. Clip the portrait to its dark outer contour without a sticker border. Keep the gaps inside the headphones transparent. The portrait stays fixed as the pointer moves. The page adds equaliser bars and white accents for the underline, rays and lower star.
- **Find me** groups the social marks, then includes RSS, the feed contact and the theme button. Reveal service names on hover and keyboard focus. Keep accessible names on icon-only controls.
- **Apps & tools** shows the complete set of product links. Use local artwork, a restrained coloured glow and short descriptions. Russ.MD and Token Use follow the selected theme for their artwork and glow. The active icon lifts and its neighbours grow slightly. Keep the GitHub link separate from the app links.
- **Latest post and Tunes** use live covers with a bottom gradient, white titles and a cobalt badge. Keep the destination link usable when artwork or feeds are unavailable.
- **Records** shows six recent sleeves. Hovering or focusing a sleeve updates the caption and the record count artwork. The record slides out on interaction. The latest three book covers fan over the book count.
- **GitHub** fits the full contribution year to the available width, so its total describes the rendered data. Two repository links feature popular and recently active work.
- **More writing and My books** show the next three posts and all configured books, newest first. When a book lacks a direct URL, link to the book index.

Respect reduced motion in the page and in the SVG itself. All actions must be accessible without animation. Keep new rules in Tailwind's base and components layers.
