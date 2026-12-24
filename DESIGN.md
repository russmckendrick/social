# The Journal

Russ Social is a starting point for Russ McKendrick’s writing, music, apps, books and social feeds. Let the artwork and short headlines lead. Every section has a direct route to its source.

## Layout

Use a centred page up to 1200px wide, with 90% width on desktop and 91% on phones. Separate desktop sections with fine rules and 44px of space. On phones use 22px gaps, 2px ink rules between sections and lighter hairlines between items.

- **Masthead** — Set the name beside the animated portrait. Keep russ.cloud and russ.fm together below the name, underlined with outbound arrows. Preserve the SVG’s natural 1552 × 1254 proportions so both shoulders curve down to the rule above the social links. On phones, layer the two-line name over the clear space beside the headphones and align both links to the right. Keep the portrait at the full height of the masthead.
- **Social feeds** — Show the service marks in their brand colours at rest. Use white variants for GitHub, Discogs and Medium on charcoal. Separate listening, writing and contact links with short rules on wide screens. Reveal the service name on hover and keyboard focus. End the row with the theme switch.
- **Lead stories** — Pair the latest blog post and weekly listening feature with a fine vertical rule between them. Give the blog cover more space on desktop. Keep links to the blog and Tunes available if either feed fails.
- **Apps & tools** — Show every configured app with its own artwork, domain and short description. Keep the icons still. Reveal the outbound arrow on hover and focus.
- **New on the shelf** — Show the same six newest releases on desktop and mobile. Count a box set once and skip the albums linked to it. On desktop, pair the linked sleeve and partially exposed record with the album title, artist and six selectable covers. Layer the captions in one grid cell so the tallest reserves space. Keep a direct russ.fm link even if the feed fails.
- **More writing and GitHub** — Place the next three posts beside the full contribution year, repository count and two featured repositories. Use five shades of grey for the calendar.
- **Books** — Link each cover directly, newest first. Use the book index when a direct link is missing. The footer carries the credit and source link.

| Width | Changes |
| --- | --- |
| Above 1050px | Four app columns and one row of book covers. |
| Up to 1050px | Two app columns and two rows of books. |
| Up to 820px | Equal lead story columns. Stack more writing and GitHub. |
| Up to 680px | Wrap social marks to eight per row. Use compact thumbnail and headline rows for both lead stories. Hide app descriptions. Show two rows of three linked sleeves with the collection count in the section heading. |

## Typography and colour

Use Georgia with Times New Roman and serif fallbacks for the name, headlines and record titles. Use locally hosted DM Sans 400 and 700 for text and controls. Small editorial labels and the record counter use a system monospace face.

| CSS token | Light | Dark |
| --- | --- | --- |
| Page `--bg` | #FAF9F6 | #18191A |
| Text `--ink` | #1C1C1B | #F4F4F1 |
| Secondary `--muted` | #615F5A | #B7B7B4 |
| Divider `--line` | #DAD9D3 | #393A3B |
| Section rule `--rule` | #474744 | #8A8A88 |
| Inset `--soft` | #EDECE7 | #292A2B |
| Icon surface `--app` | #FAF9F7 | #2D2E2F |
| Fine edge `--edge` | #211F1514 | #FFFFFF1F |

The first visit follows the operating system. The sun or moon button saves the visitor’s choice under `russ.social.theme`. The bootstrap in `index.html` sets the scheme before React paints. `useColorScheme` follows system changes until an explicit choice and keeps the browser colour, calendar and app artwork in sync.

## Link previews and icons

The 1200 × 630 Open Graph and Twitter card pairs the headphones portrait with the name in large serif type on warm paper. Set one short italic caption below a single rule. Keep links, arrows, social icons and other controls off the static card. Render with reduced motion so the portrait stays still with eyes open. Use the static head and headphones on a transparent background for browser and home-screen icons. Prefer the SVG favicon and keep transparent ICO and PNG fallbacks.

## Interaction

Keep the blink and nod inside the SVG. The shoulders stay still. On phones each sleeve opens the album on russ.fm. On desktop the thumbnails and previous and next controls change the cover, caption and link together. The left and right arrow keys move between focused covers. Preserve visible keyboard focus, accessible names and reduced motion support. Keep styles in Tailwind’s base and components layers.
