# Design Direction: Haris & Alya Wedding Planner

Reading this as: a private wedding planner for one couple (Haris & Alya, Makassar), in a modern wedding language with two first-class modes, clean light and sleek dark, dial ENERGY 2 / RHYTHM 2 / MOTION 1.

- ENERGY 2 (balanced): the owner asked for "modern", so the hero speaks a little louder (larger serif, more air) while the working pages stay calm and scannable.
- RHYTHM 2 (balanced): sections share one card system, with deliberate breaks: the hero is larger and lighter, inner boxes are smaller and flatter than the cards that hold them.
- MOTION 1 (hover states only): motion only confirms an action (color change, spinner while syncing). No entrance choreography, no scaling buttons. A theme or accent change is instant, not animated, so the couple sees the result they picked.

## Identity

- Two modes, one identity: light mode is ivory (`#faf6f3` background, white surfaces, deep plum text) for daytime and shared screens; dark mode is the existing deep plum with dusty pink for evenings. Both are complete themes, not a filter over one another: each has its own surface, border, muted text, status colors, shadows, and dialog backdrop, all verified for contrast.
- Accent from the palette: the web accent is not a fixed pink anymore. It is `palette.themeHex`, the palette color the couple chose as "warna web", stored in the synced data so it follows them across devices. The raw hex is never used blindly: per mode it is darkened or lightened until accent text on the surface and text on the accent both reach WCAG AA (4.5:1). Tints (soft surface, border, muted text) are derived from the same hex, so one choice re-skins the whole app coherently. Green, orange, and red stay functional status colors and are never touched by the palette.
- Typography: Cormorant Garamond for names, dates, and money figures (the wedding voice), DM Sans for everything operational (the planner voice). Card titles keep uppercase but with tracking tightened to 0.08em, which reads modern instead of letterspaced-by-default.
- Motif: the couple's names in italic serif, repeated at the hero and at the wedding-day row of every timeline. That, not decoration, is the identity.

## Decision log (one line each, R-31)

| Decision | Reason |
|---|---|
| Two modes, light and dark, both complete | The owner uses the planner day and night and asked for both; a broken second mode would be worse than none (R-34) |
| Theme choice stored per device, never synced | Mode is a property of the screen in front of you, not of the wedding data the couple shares |
| Theme applied by a tiny script in the head | The correct mode must be set before first paint, or every visit flashes the wrong theme |
| Accent derived from palette.themeHex | The palette page already holds the couple's colors; making one of them drive the web turns a reference list into the app's actual identity |
| Accent auto-adjusted per mode for contrast | A pastel that is beautiful as a swatch fails as small text on white; the adjustment keeps the hue and fixes only the lightness |
| on-accent computed from the final accent | White text on a light accent (or dark text on a dark one) is the classic palette-driven failure, so the pairing is solved, not assumed |
| Semantic colors excluded from the palette | Green/orange/red must keep meaning money and RSVP state in both modes, whatever wedding color is chosen |
| Hero type larger, card padding roomier | "Modern" here means air and confidence in the type, not new decoration; nothing was added, space was |
| Card radius 16px, inner boxes 10-12px, pills only for status | Radius follows nesting depth, so the eye can tell a container from a chip inside it |
| Shadows much softer, from one variable per mode | One soft shadow marks elevation in light mode and barely exists in dark; a shadow value that only works in one mode is how toggles break |
| Primary buttons solid accent, no gradient | A gradient on every button made the accent decorative; solid keeps it a clear "main action" signal |
| Hero surface solid with a 3px accent top edge | The old radial glow was decoration without a job; the edge marks the hero as the top of the hierarchy |
| Tabler icons, sparingly (sun/moon for the toggle) | Icons mark navigation, card titles, and the one mode toggle; a repeated icon on every row added noise, not meaning |
| No emoji in UI copy | The planner is personal because it holds this couple's real data, not because of generic wedding symbols |
| Copy in Indonesian, plain verbs | The users write Indonesian; buttons say the exact action (Tambah Tamu, Simpan, Coba lagi, Jadikan warna web) |
| Sync badge wording says "cloud (Apps Script)" | The backend is Apps Script PropertiesService, not a spreadsheet, and the label must say what is true |

## Sync design (summary, details in Code.gs header)

Main data is stored chunked in PropertiesService with photos kept per item, the client sends only what changed (hash-gated), and verification reads a tiny meta record instead of re-downloading everything. The direction choice behind it: a save should feel instant and say honestly whether it landed. `palette.themeHex` rides inside that same synced data; the light/dark mode does not.
