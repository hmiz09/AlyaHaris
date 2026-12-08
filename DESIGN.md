# Design Direction: Haris & Alya Wedding Planner

Direction set by the Aurora Glass build (aurora-001, 2026-12-08): a total visual redesign chosen by the owner from three working code prototypes (Aurora Glass over Bento Grid and Midnight Premium), after the earlier evolutionary concepts were rejected as "the same app polished". It supersedes the unslop/concept-B editorial direction below the line; the two-mode system, palette-driven accent, sync design, undo/input UX and mobile hardening from the earlier passes all stay and are carried by this direction.

## Direction (Aurora Glass)

- **Product.** Planner pernikahan pribadi Haris & Alya untuk menyiapkan pernikahan 23 Januari 2028 di Sambas: budget, tamu, vendor, checklist, dana, inspirasi, palet.
- **Character.** Kekinian, ringan, percaya diri: the planner as a modern consumer app, not a document.
- **World.** Glassmorphism di atas langit palet: one fixed mesh of soft radial blobs built from the derived accent variables (`--pk`, `--accent-end`, `--pl`, `--pb`) floats behind everything, so changing the wedding palette recolors the atmosphere itself. Frosted glass cards (translucent tint + `backdrop-filter: blur(14px) saturate(150%)` + white/translucent stroke, radius 22-26) carry the content.
- **Moments.** The dashboard hero is one big glass card: kicker "Menghitung hari", the couple's names in Plus Jakarta Sans extrabold, the palette strip, then a giant bold-sans day figure with Jam/Menit/Detik frosted cells (seconds live). Finance is a conic-gradient donut whose percentage is computed from the real figures, beside its three money rows.
- **Signature.** The mesh itself is the signature now: it is drawn from the couple's own active palette, and the palette strip survives inside the hero as its working echo. Navigation is a floating frosted pill on mobile; on desktop a glass rail (and on the dashboard, the masthead text nav inside the hero, sidebar still stepped aside).

## How the direction is applied

- Glass discipline (performance contract): `backdrop-filter` lives ONLY on the large layers: hero/header, big cards (`.planner-card`), the floating nav pill / desktop rail, the modal sheet, the toast, the bulk bar. Rows, table cells, chips, inputs and stat tiles use solid or semi-transparent fills with no blur of their own. The mesh is a single fixed layer of pre-softened radial gradients: no `filter: blur`, no animation, no scroll repaint. `@supports not (backdrop-filter)` and `prefers-reduced-transparency: reduce` fall back to the solid per-mode surface everywhere.
- Contrast on glass: glass alphas are deliberately high (light white .70, dark [19,29,49] .72), and `deriveAccent` now verifies against the EFFECTIVE glass colors, worst case (glass tint blended over the strongest mesh blob the palette can produce): light surface [224,228,234] on bg [233,238,246], dark surface [41,54,84] on bg [7,13,26]. The 7-hex × 2-mode matrix (plus status colors on glass and on their tints) passes 112/112 at ≥4.5:1; no text sits directly on the mesh (the footer quote rides its own glass pill).
- Two modes, one identity: light is ivory-blue air (`#E9EEF6`), dark is deep navy (`#070D1A`); both complete themes. Theme choice is a per-device preference (`ha_theme_mode`), never synced; first visit follows `prefers-color-scheme`; a tiny head script applies it before first paint.
- Accent from the palette: unchanged mechanism. `palette.themeHex` via "Jadikan warna web", `deriveAccent` rebuilds it in HSL with per-mode guaranteed lightness and numeric AA verification against the glass references above; dusty-pink fallback still closes the last path. Green, orange, red stay functional (light orange/red darkened one step so they also hold AA on glass).
- Typography: Plus Jakarta Sans for everything, names included (400/500 body, 600 labels and buttons, 800 display). Figures are tabular via the shared `CLS_FIG` (weight 500); the countdown day figure is Jakarta 800 at `clamp(84px, 17vw, 148px)`. Cormorant and DM Sans are retired. All figures use one Rp format (`fmtRp`).
- Icons: one set (Tabler, pinned `@3.44.0`), sized by context, colored by text role.
- Radii grow up: cards 22, hero 26, header 24, sheet 24, inputs 14, buttons and chips are pills. Spacing stays on the 4px scale.
- Motion: named transitions only (colors, opacity, transform), one easing curve `cubic-bezier(0.22, 1, 0.36, 1)`, 150-200ms. The only loops are the sync spinner while a save is in flight and the countdown's single 1-second tick, which writes textContent of the hero cells only when they are on screen and the value changed.
- What did NOT change: sync v2 and Code.gs, all render/data logic, filters, modals, export, undo deletes, the modal input package, the theme system, and the dashboard-spread shell on desktop.

## Decision log (one line each, R-31)

| Decision | Reason |
|---|---|
| Direction from the product, not from trend words | "Modern" alone produced a template last time; kertas undangan dan kain gives every pass a test to pass |
| Surfaces desaturated toward a plum-tinted neutral | A background that reads purple makes the whole app one color; the world belongs in the accent and the moments, not the walls |
| Signature is the palette ribbon in the hero | It is drawn from the couple's own active palette, so it is the one detail no other planner could have, and it makes the palette feature visible on the home screen |
| Ribbon is the only strip; the dashboard palette card keeps its own swatch strip | The card strip is a working control (click to copy hex), the ribbon is the signature; two different jobs, no third decoration |
| Sentence case labels, weights capped at 500 | Uppercase tracked labels and 700 weights were the loudest remaining template tells; hierarchy now comes from size and color |
| Tabular numbers everywhere (body-level plus explicit on key figures) | A planner is read in columns of figures; proportional figures made Rp amounts wobble between rows |
| Status as dot + colored text instead of filled pills | The pill fill shouted louder than the status meant; the dot keeps the meaning at reading volume |
| Icon sizes fixed per context, colors follow text roles | Icons in five sizes and four own colors read as decoration; one size per context reads as a system |
| Progress fill no longer animates its width | Width is a layout property and the fill change is feedback, not a show; the value still updates instantly on every render |
| `applyAccent()` also runs at the top of `renderContent()` | Every content re-render follows a data change; deriving there too means a palette edit can never leave a stale accent or ribbon behind |
| Theme applied by a tiny script in the head | The correct mode must be set before first paint, or every visit flashes the wrong theme |
| Theme choice stored per device, never synced | Mode is a property of the screen in front of you, not of the wedding data the couple shares |
| Primary buttons solid accent, no gradient | A gradient on every button made the accent decorative; solid keeps it a clear "main action" signal |
| Tabler icons, sparingly (sun/moon for the toggle) | Icons mark navigation, card titles, and the one mode toggle; a repeated icon on every row added noise, not meaning |
| No emoji in UI copy | The planner is personal because it holds this couple's real data, not because of generic wedding symbols |
| Copy in Indonesian, plain verbs | The users write Indonesian; buttons say the exact action (Tambah Tamu, Simpan, Coba lagi, Jadikan warna web) |
| Sync badge wording says "cloud (Apps Script)" | The backend is Apps Script PropertiesService, not a spreadsheet, and the label must say what is true |
| Italic serif kept for the couple's names and wedding-day rows | That is the product's real motif from the original design, not emphasis styling; body text lost its italics in this pass |
| Hero rebuilt as concept C ("dark instrument") | One giant DM Sans day figure with hours/minutes beside it reads instantly; the palette ribbon grew into a full-width band so the signature survives the bigger composition, and the old pink hero border-top went away |
| All figures moved from Cormorant to DM Sans tabular (`CLS_FIG`) | The owner found serif money figures hard to read; one shared class keeps every figure in the app consistent |
| Dashboard finance became one wide panel (Dana dimiliki / Estimasi biaya / Sisa) | Three figures in one row with one thin accent bar and one quiet status line replaces two boxed halves plus a loud status block; the per-source breakdown list stays below it |
| Row deletes use an Undo toast (`deleteWithUndo`), confirms stay for mass actions only | Deletes are synced to both phones, so a mis-tap must be reversible without a dialog tax on every delete |
| Enter in a modal saves; first field autofocuses; required names validate inline | Data entry is the app's daily work; silent failures and field-hopping Enter wasted taps, red border + message + focus says exactly what is missing |
| Mobile hardening: `overflow-x: clip` on body, main inputs at 16px, toast above nav + safe-area | Prevents horizontal scroll and iOS focus zoom on the phones this app actually runs on |
| Dashboard rebuilt as concept B, editorial magazine (owner correction, replaces the concept C structure) | The owner picked the wrong letter; B's masthead and ledger are the direction, C's hero card and wide panel are retired |
| Hero has no card: names sit directly on the page background, ribbon is the masthead rule | A bordered box around the names read as another app card; the magazine page is the surface |
| Countdown day figure is display serif; every operational figure stays DM Sans tabular | One display figure is the moment; prices and statistics stay in the planner voice where columns must line up |
| Finance summary is a hairline ledger with dotted-leader detail rows, not cards | The ledger is the magazine form of the same numbers; boxes around every total were the template habit B removes |
| Everything else from the concept C build is kept: undo deletes, modal input UX, figure font, mobile hardening, dark instrument surfaces | The correction was about the dashboard's structure and feel, not about the plumbing that already worked |
| Fidelity pass: dashboard desktop drops the sidebar for a centered 1120px spread with a masthead text nav | The owner judged the first B build against the mockup and demanded "sama persis"; the sidebar and the narrower column were the largest remaining deltas, and the masthead nav is real navigation, not decoration |
| Ribbon became a triple segmented rule | The mockup's rule is three stacked lines, not one band; each line still carries the palette in order, so the signature survives the stricter form |
| Ledger rows renamed to the mockup's wording and the status line became a computed serif italic note | "Estimasi biaya / Sisa" plus a dot status read as app UI; the mockup's ledger voice (budget dibutuhkan, selisih / tersedia, one italic sentence with the gap percentage) says the same numbers as an editorial page, computed from data, never invented |
| Dashboard editorial labels are lowercase; the rest of the app keeps sentence case | Lowercase letterspaced labels are the mockup's masthead voice and belong to the spread; operational pages keep the calmer sentence case from the unslop pass |
| Total redesign to Aurora Glass (owner's pick from three working prototypes) | The owner rejected every evolutionary concept as "the old app polished" and asked for a modern/kekinian redesign; Aurora won over Bento Grid and Midnight Premium |
| Mesh built from the derived accent variables, one fixed gradient layer | The atmosphere must follow the palette like the accent does; one pre-softened layer keeps scroll free of repaints and blur filters |
| backdrop-filter only on hero/cards/nav/modal/toast | Blur is the most expensive paint on low-end Android; small elements get the same look from semi fills over already-blurred cards |
| Glass alphas high (.70/.72) and deriveAccent checks effective glass colors | Translucent surfaces move the contrast target; the AA guarantee had to be re-aimed at the worst glass-over-blob blend or it would silently stop being true |
| Countdown moved into the hero; finance ledger became a donut card + rincian card | That is the prototype the owner approved: one giant bold day figure in the glass masthead, and the fund's position readable as a ring percentage computed from the data |
| One 1s interval that only writes changed countdown text | Seconds must tick like the prototype, but a re-render per second would tax the whole page; three textContent writes are nearly free |
| Cormorant and DM Sans retired; Plus Jakarta Sans everywhere | The Aurora voice is one grotesk at several weights; keeping a serif for names would anchor the redesign to the old identity |
| Footer quote rides a glass pill | It was the one muted text sitting directly on the mesh, the single spot the contrast model cannot cover |

## Sync design (summary, details in Code.gs header)

Main data is stored chunked in PropertiesService with photos kept per item, the client sends only what changed (hash-gated), and verification reads a tiny meta record instead of re-downloading everything. The direction choice behind it: a save should feel instant and say honestly whether it landed. `palette.themeHex` rides inside that same synced data; the light/dark mode does not.
