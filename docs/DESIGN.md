# Design system: the Schoolsify look

The learning platform uses the same visual language as the Schoolsify public pages, so the two products feel like one family.

| Idea | In the product |
|---|---|
| Deep brand blue | `--accent` / `--brand-panel` (#002fa6): primary buttons, links, active states, and big flat panels (the next-lesson panel, the navigation rail, the sign-in panel). Any element with `lang="fr"` is set in this blue (`globals.css`) |
| Sun yellow and sky blue | `--sun` (#ffc800) and `--sky` (#8cb1ff): the two flat highlight colours, used for badges, streaks, stickers and tile captions |
| Grey canvas, white cards | `--bg` (#f3f4f6) behind white `rounded-2xl` cards with a 1px `--line` border. Cards use borders, never soft shadows |
| Pill buttons | Primary, secondary, sun and white tones in `primitives.tsx`; flat fills, `rounded-full` |
| Sticker | `.sticker`: a flat sun card with a hard offset shadow, slightly tilted. One per page at most (the review count on the home panel, the promise on the sign-in panel) |
| Alternating tile colours | Practice tiles and quick-practice tiles cycle white, sun, brand blue, sky |
| Charcoal dark mode | Neutral greys with no blue cast; brand blue lifts to #5b9dff for text and links |

**Type.** Jost for the interface and headings, Baloo 2 (bold) for chunky display headings via `.font-chunk`, Literata for lesson reading text.

**Layout.** On a computer, a brand-blue navigation rail runs down the left (Learn, Course map, Practice, Progress, with your account at the foot). On a phone, a slim brand-blue top bar and a bottom tab bar. Beside each page, a vertical list (`AreaShell`) shows every page in the current area and stays pinned as you scroll. On a phone it becomes a row of pill buttons above the page, so nothing is more than a tap away.

**Rules of thumb**
- Content sits on the grey canvas; white bordered cards are for things you act on; flat colour panels are for the one thing that matters most on the page.
- Sentence case everywhere. No small-caps labels above headings, no dot-joined meta strings in body copy.
- Touch targets are at least 44px (`min-h-11`).
- Motion only to answer an action, plus one gentle rise when a page opens. `prefers-reduced-motion` is respected.
- Copy never implies a guarantee about a TCF or NCLC result.

**Where things live.** Tokens: `src/app/globals.css`. Shared components: `src/components/ui/primitives.tsx` (Card, Button, ProgressRing, Chip, BackLink). Navigation: `src/components/layout/LearnHeader.tsx` (rail, mobile bars, `AreaNav`). The learning pages and the dashboard and settings pages share one layout.
