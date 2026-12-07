# Design Direction: Haris & Alya Wedding Planner

Direction set by an unslop pass (unslop-001, 2026-12-08), approved by the owner before execution. It supersedes the earlier theme-001 direction; the two-mode system and the palette-driven accent from theme-001 stay and are carried by this direction.

## Direction (five lines, unslop)

- **Product.** Planner pernikahan pribadi Haris & Alya untuk menyiapkan pernikahan 23 Januari 2028 di Sambas: budget, tamu, vendor, checklist, dana, inspirasi, palet.
- **Character.** Hangat, tenang, teliti.
- **World.** Majalah pernikahan di atas kertas undangan: halaman adalah halamannya, bukan tumpukan kartu; netral ivory/plum-tinta, warna dibawa palet pernikahan mereka sendiri.
- **Moments.** Nama pengantin serif raksasa langsung di latar halaman dan angka hari serif raksasa di kolom hitungan mundur; ringkasan keuangan sebagai buku besar bergaris tipis di kolom sebelahnya; halaman Palette tetap momen warna besarnya.
- **Signature.** "Pita palet": band warna-warna palet aktif (dari data palette yang sedang aktif) sebagai garis aturan penutup masthead hero, selebar kolom konten, berubah mengikuti palet; tidak ada strip dekoratif lain di aplikasi.

## How the direction is applied

- Surfaces are one neutral ramp tinted only slightly toward plum (dark bg `#131013`, near-black instrument surface with the raised surface one step up at `36 31 36` and hairline borders; light ivory `#faf6f3`, white surface, same composition). The surfaces no longer read pink or purple; the couple's palette and the accent carry the color, per the world line above.
- Two modes, one identity: light and dark are both complete themes (own surfaces, borders, muted text, status colors, shadows, backdrop), verified for contrast. Theme choice is a per-device preference (`ha_theme_mode`), never synced; first visit follows `prefers-color-scheme`; a tiny head script applies it before first paint.
- Accent from the palette: the web accent is `palette.themeHex`, the palette color chosen as "warna web", stored in the synced data. The raw hex is never used blindly: `deriveAccent` rebuilds it in HSL with lightness guaranteed per mode, then verifies numerically that accent on surface, accent on background, muted on surface, and text on accent all reach WCAG AA (4.5:1). A forced fallback to the mode's built-in dusty pink closes the last path to unreadable text. Green, orange, and red stay functional status colors and are never touched by the palette.
- Typography: DM Sans tabular (weight 500, one shared `CLS_FIG` class) for every operational figure in the app: money, statistics, hours and minutes (the planner voice, after the owner found serif figures hard to read). Cormorant Garamond remains for the couple's names, serif dialog titles, and the wedding-day motif (the wedding voice), with one deliberate exception: the dashboard countdown day number is a Cormorant display figure at magazine scale, the editorial moment of the home page. Weights are 400 and 500 only in classes (600 survives nowhere in the UI; `strong` is normalized to 500); hierarchy comes from size and color. Labels are sentence case at normal tracking. All figures use tabular numbers and one Rp format (`fmtRp`).
- Icons: one set (Tabler, pinned `@3.44.0`), sized by context (18px action and title icons, 14px inline, 20px thumbnails fallback, 28px empty states), colored by text role (muted by default, accent or semantic only when the color means something).
- Spacing sits on the 4px scale on all main surfaces; radii nest (card 16, inner boxes 12, dialog sheet 20, controls 10, inline fields 8). Status reads as quiet dotted text (dot + semantic-colored label); pills survive only where they are controls (filters) or the sync badge, whose wording says "cloud (Apps Script)" because that is what the backend is.
- Motion: named transitions only (colors, opacity, transform), one easing curve `cubic-bezier(0.22, 1, 0.36, 1)`, durations 150-200ms, no `transition-all`, no hover scaling or growing, no animated layout properties. The only loop is the spinner on the sync badge while a save is actually in flight. The palette ribbon is static.
- Dashboard fidelity to the concept B mockup (fidelity pass, concept-b-fidelity-001): on desktop the dashboard is a full editorial spread, not a shell page: the app sidebar steps aside there (`#app.dashboard-spread`, one centered column of at most 1120px) and a lowercase, letterspaced text nav in the masthead (beranda • checklist • budget • tamu • vendor • dana) does the navigating; the sidebar returns on every other page and the bottom nav on mobile. The names run at `clamp(52px, 8.6vw, 108px)` over a serif date line in the mockup's format (weekday, date, em dash, place; the em dash lives only in that display line). The palette ribbon is a triple segmented rule: three 3px lines, each segmented by the active palette's colors in order. The countdown label and ledger speak in the mockup's lowercase voice (hitungan mundur, ringkasan keuangan, dana dimiliki, budget dibutuhkan, selisih / tersedia, rincian anggaran), the two money figures stay plain text color and only the selisih figure carries the status color, and one Cormorant italic note under the ledger states the fund's position computed from the real figures (gap as a percentage of the budget). The sync badge and theme toggle sit small at the right end of the masthead row on desktop; on mobile the badge keeps the center of the row as before.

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

## Sync design (summary, details in Code.gs header)

Main data is stored chunked in PropertiesService with photos kept per item, the client sends only what changed (hash-gated), and verification reads a tiny meta record instead of re-downloading everything. The direction choice behind it: a save should feel instant and say honestly whether it landed. `palette.themeHex` rides inside that same synced data; the light/dark mode does not.
