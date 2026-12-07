# Design Direction: Haris & Alya Wedding Planner

Reading this as: a private wedding planner for one couple (Haris & Alya, Makassar), in a dark dusty-pink language, dial ENERGY 1 / RHYTHM 2 / MOTION 1.

- ENERGY 1 (calm): this is a tool the couple opens daily to tick off tasks and money, not a showcase page. One focal point per screen, no shouting.
- RHYTHM 2 (balanced): sections share one card system, with deliberate breaks: the hero is larger and lighter, inner boxes are smaller and flatter than the cards that hold them.
- MOTION 1 (hover states only): motion only confirms an action (color change, spinner while syncing). No entrance choreography, no scaling buttons.

## Identity

- Palette: dusty pink on deep plum. `--pk` pink is the single accent, `--pd` near-white pink text, `--pl`/`--pb` plum surfaces and borders. Green, orange, and red exist only as functional status colors (paid, pending, problem), never as decoration.
- Typography: Cormorant Garamond for names, dates, and money figures (the wedding voice), DM Sans for everything operational (the planner voice).
- Motif: the couple's names in italic serif, repeated at the hero and at the wedding-day row of every timeline. That, not decoration, is the identity.

## Decision log (one line each, R-31)

| Decision | Reason |
|---|---|
| Dark plum background | Evening, intimate feel that matches dusty pink, and the app is mostly used on phones indoors |
| Pink as the only accent | One accent keeps status colors meaningful: green/orange/red always mean money or RSVP state |
| Primary buttons solid pink, no gradient | A gradient on every button made pink decorative; solid keeps it a clear "main action" signal |
| Hero surface solid with a 3px pink top edge | The old radial glow was decoration without a job; the edge marks the hero as the top of the hierarchy |
| Cormorant Garamond for figures and names | Serif numerals read as wedding stationery, which separates money totals from plain data |
| DM Sans for UI text | Neutral and legible at 12-15px on small screens, it does not compete with the serif voice |
| Card radius 14px, inner boxes 10-12px, pills only for status | Radius follows nesting depth, so the eye can tell a container from a chip inside it |
| Status is the only pill | A pill now always means "state you can act on" (RSVP, vendor status, sync), everything else is plain text |
| Tabler icons, sparingly | Icons mark navigation and card titles only; a repeated icon on every row added noise, not meaning |
| No emoji in UI copy | The planner is personal because it holds this couple's real data, not because of generic wedding symbols |
| Copy in Indonesian, plain verbs | The users write Indonesian; buttons say the exact action (Tambah Tamu, Simpan, Coba lagi) |
| Sync badge wording says "cloud (Apps Script)" | The backend is Apps Script PropertiesService, not a spreadsheet, and the label must say what is true |

## Sync design (summary, details in Code.gs header)

Main data is stored chunked in PropertiesService with photos kept per item, the client sends only what changed (hash-gated), and verification reads a tiny meta record instead of re-downloading everything. The direction choice behind it: a save should feel instant and say honestly whether it landed.
