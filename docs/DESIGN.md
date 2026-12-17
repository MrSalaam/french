# Design system: "le cahier"

The look comes from the French school exercise book, because that is what a French learner recognises.

| Idea | In the product |
|---|---|
| Blue ink = French and primary actions | `--accent`; any element with `lang="fr"` is set in blue ink automatically (`globals.css`) |
| Graphite pencil = English and secondary text | `--ink-2`, `--ink-3` |
| Red pen = corrections | `--danger`: wrong answers struck through, the underline of the current page, the margin rule |
| Highlighter = a key point | `.marker` and `--marker` (the lesson objective, tips) |
| Seyès paper | `.paper` (32px grid, fine horizontal rules) behind the learning area and the login page |
| The date at the top of a page | the handwritten date on the learning home (`font-hand`, `.date-rule` draws the double red rule once) |
| Slate (ardoise) | the dark theme: a blue-black board with the same ruling |

**Type.** Familjen Grotesk for the interface and headings, Literata for lesson text (a serif designed for reading on screens), La Belle Aurore for the handwritten date only.

**Rules of thumb**
- Content sits on paper; cards are for things you act on. Keep the ruling behind solid surfaces so text is never on lines.
- Sentence case everywhere. No small-caps labels above headings, no dot-joined meta strings, no arrows on buttons.
- Touch targets are at least 44px (`min-h-11`). On phones the learning area uses a bottom tab bar.
- One memorable moment per page at most (the date, the index card). Motion only to answer an action, plus the date rule once on load. `prefers-reduced-motion` is respected.
- Copy never implies a guarantee about a TCF or NCLC result.

**Where things live.** Tokens: `src/app/globals.css`. Shared components: `src/components/ui/primitives.tsx` (Card, Button, ProgressRing, Chip, BackLink). Learning shell and navigation: `src/app/(learn)/layout.tsx`, `src/components/layout/LearnHeader.tsx`. Dashboard and settings keep the sidebar (`Sidebar.tsx`).
