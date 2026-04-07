# Build Log — Personal Index

**Date:** 2026-04-07
**Output:** `index.html` (new file, ~900 lines, single-file HTML/CSS/JS)

---

## 1. References Consulted

### Design brief
- `inspirations/design_manifest.md` — read in full. Extracted the operative
  constraints:
  - **Movements:** Constructivism (assembled, industrial), Bauhaus
    (rationalised), Swiss / International Typographic Style (grid,
    asymmetrical, leftward, negative space).
  - **Geometry:** circles + squares + triangles only; rings around circles;
    tapering lines; punch-tape circular grids.
  - **Palette:** B/W + primary R/B/Y, orange as accent only, vintage muted
    hues; primaries used as sparing splashes.
  - **Type:** geometric sans-serif (Futura / DIN / Helvetica); heavy
    tightly-spaced wordmarks à la NASA worm.
  - **Mood:** sterile lab, 1960s NASA, 2001: A Space Odyssey.

### Existing samples (the user's "amateur" baseline)
- `personal.html` — read structurally (tokens, hero, dossier folder, dark
  blueprint skills, NASA poster cards, contact patch, reveal JS). Used it to
  understand the conventions the user already likes (mission patch, eyebrow
  rules, doc-id stamps, scroll reveal, NASA bands) — and to *avoid copying*
  any of its specific structure.
- `rhinelab.html` — read the top ~150 lines (tokens, nav, hero) for the
  darker "deep space" variant of the same DNA (gold/teal on black).

### Inspiration screenshots (`inspirations/*.png`) — reviewed visually
- **6.42.03** — Trimounts: Swiss layout, leftward stacked text, single
  centered black circle with yellow tapering lines. → informed the orbital
  diagram and the "tile glyph" approach.
- **6.42.20** — countless research / pipeline: dark vignette + thin sans
  with bold inline highlights. → informed bio paragraph weight contrast.
- **6.42.39** — FUTURE / "designed, created, tested": large circle + long
  thin column type. → informed circular hero diagram.
- **6.42.54** — Project Horizon Arc 01: huge "01:" numeral + project label
  + thin separator rules. → informed `section-num` + `proj-top` numbering.
- **6.43.10** — flat-lay folder/cassette photo with orange label strips.
  → not literally copied, but reinforced the orange-strip + tag motif on
  the portrait card.
- **6.43.19** — moonscape: dark void w/ single bright circle. → informed
  the dark Manifest section's restraint.
- **6.43.31** — astronaut interior, polished metal sterile. → mood only.
- **6.43.45** — Saturn V launch + colored stripe footer (red/gold/teal).
  → directly informed the **footer color stripe**.
- **6.43.50** — kerning collision wordmark "Unrelenting". → informed the
  outline+fill mixed-treatment of the hero title.
- **6.44.17** — annotated planet/orbit with text label. → informed the
  `diagram-label` annotation lines on the hero diagram.
- **6.44.35** — galaxy w/ centered subtitle. → mood only.
- **6.44.46** — "Once upon the land": symmetrical industrial framing.
- **6.45.04** — F-axis + circular target + "lift off": annotated diagram
  on black. → informed the dark **Punch Card panel** in Telemetry.
- **6.45.15** — Lonetrail circular target with concentric rings + offset
  light source. → directly informed the **mission patch** core.
- **6.45.29** — Drone Operating Limit / 5000-4000m ladder w/ icon.
  → directly informed the **hero-ruler** at the bottom of the hero.
- **6.45.42** — "A NEW AGE IS UPON US" wide-spaced caps on void.
  → informed the wide-letterspaced eyebrow / patch text.
- **6.46.04** — game UI w/ punch-card thumbnails + corner pip stamps.
  → informed the **punch grid** of dots in the panel.
- **6.46.18** — The Shard altitude diagram (1000/0000 ladder + arrows).
  → reinforced the hero-ruler ticks.
- **6.46.24** — De Stijl + Lonetrail palette swatches.
  → palette anchored to vintage R `#C8361F`, B `#1B3A8B`, Y `#E8B626`,
    paper `#EDE7D3`, ink `#101010`.
- **6.46.44** — "Project - 04" with vinyl-stripe disc icon and rainbow
  tape stripe footer. → informed both the proj-top stamp + footer stripe.
- **6.47.06** — "1967 You're Welcome" tourist poster w/ flat handshake in
  primary colors. → palette anchor + flat-tile manifesto idea.
- **6.47.17** — Galleria Stellaria poster (teal duotone, big condensed
  wordmark, R/P chip). → informed the wide blue **Galleria Stellaria card**
  in the Work grid.
- **6.47.32** — S.H.A.T. gold poster w/ centered industrial photo and
  R/P chip. → informed the **dotted-acronym treatment** on project cards.
- **6.49.52** — full-page Lonetrail dark target w/ gold cross + wide
  letter-spaced "LONETRAIL" wordmark. → informed the patch + dark Manifest.

---

## 2. Decisions

- **Don't overwrite the user's existing files.** `personal.html` and
  `rhinelab.html` are baselines; the new build goes to a new file
  (`index.html`).
- **One self-contained HTML file.** No build step, no framework. Pure
  HTML + CSS + ~15 lines of JS for reveal-on-scroll and the skill-bar
  trigger. Easier to iterate, paste, or fork.
- **Palette anchored to the manifest, not the existing samples.** The
  user's `personal.html` drifted toward warm tans + teal + olive — pleasant
  but off-spec. Pulled it back to true vintage primaries on a single
  paper-cream base + a single dark inversion section.
- **Asymmetric Swiss layout, leftward.** Section headers use a 3-column
  `auto / 1fr / auto` grid (`§ NUM` · big title · meta) — Swiss-style.
- **Geometry only.** No photos. The "portrait" is a constructed circle +
  ellipse silhouette with a screen-blended dot overlay; the hero "satellite"
  diagram is pure CSS rings + dots; the manifest tiles use a literal
  circle / square / triangle.
- **Restraint with the primaries.** Red as the dominant accent (eyebrow,
  one card, mission-patch core); blue for the wide card; yellow only on
  the manifest tile and punch-card highlights. Everything else is ink
  on cream.
- **Single dark inversion.** Only the Manifest section flips to ink/paper,
  matching the manifest's "splash sparingly" rule.
- **Type.** Used Archivo Black as the Futura-worm stand-in (free, heavy,
  geometric, tight) + Space Grotesk for body + JetBrains Mono for the
  doc-stamp / coordinate / label voice.

---

## 3. What I Built — Section Map

| § | Section | Key motifs |
|---|---------|------------|
| — | Nav | Brand mark (concentric circle + crossbar), monospace doc label, 6px-square link bullets, status meta |
| 01 | Hero | Punch-card dot field, registration corners, vertical doc stamp, outline/fill mixed headline, 4-cell meta strip, CSS orbital diagram (4 rings + 3 satellites + spinning tick ring + annotation labels), bottom altimeter ruler |
| 02 | Dossier / About | Constructed geometric "portrait" tile w/ red bottom strip, eyebrow + tightly-set headline, 3-stat ruler |
| 03 | Operating Manifest | Dark inversion. 3 square tiles, each with a primary-color glyph (circle/square/triangle) → Reduce / Standardise / Endure |
| 04 | Selected Index / Work | 6-col asymmetric grid: red featured card w/ inline orbit diagram, two halves, one medium, one full-width blue Galleria-Stellaria card w/ ghost numeral |
| 05 | Telemetry | Dashed-fill skill bars + dark "Punch / Card" panel with R/B/Y punch dots and coordinate readouts |
| 06 | Open Channel / Contact | Cream-tinted, big "Get in touch" headline, CTA, meta list, circular mission patch |
| — | Footer | R/Y/B/cream stripe, 4-col index, end-of-document line |

---

## 4. Things Deliberately Left Out

- No images. The aesthetic is constructable from pure geometry per the
  manifest's "assembled" rule.
- No real content. All copy is lorem-ipsum / placeholder per the user's
  instruction.
- No framework / no fonts beyond Google Fonts. No JS animation library;
  reveal is one IntersectionObserver.
- Did not touch `personal.html` or `rhinelab.html`.

---

## 5. Followups (when real content arrives)

- Replace name, location, social handles, project names, dates.
- Decide whether to keep the geometric portrait or swap in a real photo
  (would suggest a duotone-treated photo with the cream + ink palette).
- Hook the contact CTA to a real mailto / form.
- Add real project links and case-study pages.
- Consider a "/colophon" page describing the design system.

---

# Build Log — Routed Rebuild

**Date:** 2026-04-07
**Output:** React + Vite app with routed tabs, shared design system, and theme toggle

## 1. Why the architecture changed

- The previous root build was a single self-contained HTML file. It was a strong visual study, but it could not support proper page routing or a reusable page system cleanly.
- The new build converts the site into a lightweight React app with **`HashRouter`** so it works as a multi-route site on static hosting without server-side rewrite configuration.
- The previous root file was preserved as **`legacy/index-static-reference.html`** before replacement.

## 2. What was added

- Routed top-level tabs:
  - `/`
  - `/profile`
  - `/work`
  - `/lab`
  - `/contact`
- A persistent **light / dark theme toggle** stored in local storage.
- A shared visual system based on the design brief:
  - geometric orbital diagrams
  - Swiss-style section headers
  - restrained primary accents on paper / ink surfaces
  - muted dark-mode palette influenced by the inspiration set
- Modular content structures so placeholder copy can be swapped for real portfolio material later without redesigning the whole site.

## 3. Assumptions

- Used **Kim Seunghyun** as the temporary display name based on the local project path.
- Kept project names, biography details, and contact channels as placeholders where no real content was provided.
- Treated the color screenshot as two palette cues:
  - De Stijl-style primaries for selective accents
  - Lonetrail-style muted tones for dark mode atmosphere

## 4. Validation

- Ran **`npm run build`**
- Result: production build completed successfully with Vite

---

# Build Log — Snap Panel Rewrite

**Date:** 2026-04-07
**Output:** Full-screen routed panels with research-led copy and discrete page snapping

## 1. Why this rewrite happened

- The earlier routed version still felt too dense and too "UI-card" driven.
- It did not reflect the design brief strongly enough in terms of:
  - negative space
  - asymmetrical poster logic
  - NASA / Apollo document language
  - meaningful motion
- The user explicitly asked for:
  - a fuller NASA feeling
  - more spacious composition
  - a real orbital animation
  - scroll behavior that snaps panel-to-panel rather than gliding continuously

## 2. What changed

- Rebuilt each route as a **full-screen snap deck**.
- Added discrete wheel / key snapping so the experience behaves more like sequential poster panels.
- Reworked the content so each panel explains a distinct research finding:
  - Swiss Style / International Typographic Style
  - Bauhaus + Constructivism
  - NASA graphics standards / Apollo mission-control references
  - specific local inspiration motifs from the image set
- Reintroduced orbit animation as actual orbiting bodies around a central planetary form.
- Shifted the site shell to a fixed-header + internal route-scroll model so the header remains stable above the content.

## 3. Validation

- Ran **`npm run build`**
- Result: production build completed successfully with Vite

---

# Implementation Log — Legacy Motif Integration

**Date:** 2026-04-07
**Output:** `02A` artwork integrated with dossier artifacts, `03 Lab` rebuilt toward a less symmetric deep-space mood, and legacy typography cues reintroduced

## 1. Main changes

- **Typography direction**
  - Reintroduced the legacy type pairing direction from `legacy/personal.html`:
    - **Bebas Neue** for heavy, clumped display treatment
    - **Barlow Condensed** for supporting condensed labels and wide-spaced dark-route text
  - Kept `IBM Plex Mono` for document / telemetry labeling

- **`02A Work`**
  - Kept the gold poster direction, but integrated it into the page with a **folder / dossier / cassette** artifact cluster inspired directly by the `Alex Mercer` legacy page.
  - Reduced the feeling of a disconnected “art insert” by letting the artwork share the same paper / archive language as the page.
  - Preserved the main industrial focal object while making the composition less rigid and more layered.

- **`03 Lab`**
  - Replaced the previous symmetric `Dark Signal` target treatment with a more spacious, off-axis composition:
    - dark void field
    - offset planet / target relationship
    - Morse code
    - `THINK / THEN / BUILD.` stacked display cue from the legacy reference
  - Added a **`Legible / Cinematic`** toggle:
    - `Legible` keeps the route text fully readable
    - `Cinematic` lets the artifacts dominate and fades supporting copy
  - Reduced symmetry in the dark route by:
    - stacking telemetry notes vertically instead of three equal columns
    - staggering the source notes
    - reducing box-grid regularity

## 2. Source references applied in this pass

- `legacy/personal.html`
  - `THINK / THEN / BUILD.` stacked reveal treatment
  - folder dossier object
  - cassette artifact
  - Bebas Neue + Barlow Condensed pairing
- `inspirations/design_manifest.md`
  - deep-space note: thin / wide-spaced dark mood, voids, Morse code, fewer visible elements

## 3. Validation

- Ran **`npm run build`**
- Result: production build completed successfully with Vite

---

# Build Log — Snap Bug Fix + Route Poster Redesign

**Date:** 2026-04-07
**Output:** Interaction fix for routed snap panels, rebuilt orbit system, and stronger route-specific poster composition for `Work` and `Lab`

## 1. Problems addressed

- **Lab snap bug:** the `03C` panel could drift and feel like it was snapping toward the wrong panel state. The route now snaps by exact viewport increments instead of nearest-center guessing.
- **Overlapping / cramped layouts:** several panels were still built on the same equal-weight content pattern, which caused visual crowding and made the tabs feel too similar.
- **Orbit mismatch:** the animated bodies were not reading as truly locked to the drawn orbital paths.
- **Weak route distinction:** `Work` and `Lab` were still too close to the same generic card-wall system instead of behaving like different poster families.

## 2. Implementation changes

- **Snap behavior**
  - Updated the snap logic in `src/App.jsx` so the deck scrolls by exact panel height.
  - Reduced the scroll feel from glide-like motion to a firmer page-pull snap.
  - Locked each panel to **`height: 100%`** in `src/styles.css` so the route decks behave like discrete screens.

- **Orbit**
  - Rebuilt the orbit graphic in `src/App.jsx` around centered orbital planes with matching animated tracks.
  - Re-centered the sun/body and aligned the planets to the actual orbit paths in `src/styles.css`.

- **Work route redesign**
  - Replaced the old equal card treatment with:
    - a **gold mission-cover poster** inspired by the SHAT reference
    - a **blue asymmetrical project atlas** inspired by Galleria / Swiss spread logic
    - a **technical process blueprint** for the procedural panel
  - Added footer stripe / project stamp / striped-disc / large word treatment / black technical band cues drawn from the local poster references.

- **Lab route redesign**
  - Replaced the old beige-adjacent dark panels with:
    - a **dark target field** for the route hero
    - a **telemetry board** for motion + signal notes
    - a **source archive** sheet for repeated visual findings
  - Shifted the route toward deeper void space, wider spacing, and one luminous event per frame.

## 3. Research logged for this pass

### Primary / reference sources used
- NASA Graphics Standards Manual (1976 PDF): `https://www.nasa.gov/wp-content/uploads/2015/01/nasa_graphics_manual_nhb_1430-2_jan_1976.pdf`
- NASA Brand Guidelines: `https://www.nasa.gov/nasa-brand-center/brand-guidelines/`
- Apollo Mission Control Center reference: `https://www.nasa.gov/content/apollo-mission-control-center-0`
- Bauhaus commercial graphics / Gebrauchsgrafik: `https://www.bauhaus.de/en/bauhaus-archiv/209_gebrauchsgrafik/`
- Encyclopaedia Britannica, graphic design in the 20th century: `https://www.britannica.com/art/graphic-design/Graphic-design-in-the-20th-century`
- Encyclopaedia Britannica, Constructivism: `https://www.britannica.com/art/Constructivism-art`
- MoMA reference, *The New Typography*: `https://www.moma.org/docs/press_archives/5528/releases/MOMA_1977_0067_59B.pdf`

### Research takeaways applied directly
- **Swiss / International Typographic Style:** asymmetry, flush-left hierarchy, and negative space as structural control.
- **Constructivism / Bauhaus:** design assembled from geometry and rational relationships rather than decorative filler.
- **NASA / Apollo documentation:** maximum graphic impact, long technical bands, restrained accent color, procedural labels, and clear numbering.
- **Deep-space variant from the brief:** wide spacing, dark voids, and one isolated luminous event rather than dense ornament.

## 4. Local inspirations re-applied directly

- `inspirations/스크린샷 2026-04-07 오후 6.49.52.png`
  - Gold field, giant wordmark, central industrial object, black footer band, small chip, restrained footer spectrum.
- `inspirations/스크린샷 2026-04-07 오후 6.46.44.png`
  - Project stamp + striped disc + narrow multicolor footer stripe.
- `inspirations/스크린샷 2026-04-07 오후 6.45.04.png`
  - Lift-off / target / trajectory logic for telemetry composition.
- `inspirations/스크린샷 2026-04-07 오후 6.47.17.png`
  - Wide dominant field + sidecar metadata instead of equal card sizing.
- `inspirations/스크린샷 2026-04-07 오후 6.45.15.png`
  - Dark target / isolated event logic for the Lab route mood.

## 5. Validation

- Ran **`npm run build`**
- Result: production build completed successfully with Vite

---

# Research Log — Manifest Re-read + Course Correction

**Date:** 2026-04-07
**Purpose:** Re-check the design brief against the current routed build before the next redesign pass

## 1. Manifest points that need to be enforced more strictly

- `inspirations/design_manifest.md` explicitly calls for:
  - **asymmetrical alignment**
  - deliberate **negative space**
  - a **minimalistic, sleek, and clean appearance**
  - visuals assembled from **simple geometry**
  - primary colors used **sparingly**
- The brief’s **deep-space alternative** is also more specific than the current build:
  - use **dark, empty voids**
  - switch to **thin-stroke sans-serif**
  - use **extremely wide spacing**
  - keep graphic elements **small and isolated**
- This means the current version is still off in three ways:
  - too much equal-weight text across panels
  - too much symmetry in the route scaffolds
  - dark mode is too dense and not legible enough in `03 Lab`

## 2. Fresh research findings

### MoMA / New Typography
- Source: `https://www.moma.org/calendar/exhibitions/1013`
- Takeaway:
  - New Typography rejected **symmetrical columns**
  - the page or poster should behave like a **blank field**
  - type and image should sit in **strikingly asymmetrical compositions**
- Design implication for this site:
  - stop filling every route with balanced left/right blocks
  - allow one side of the page to dominate while the opposite side carries only sparse labels

### Poster House / Swiss Grid
- Source: `https://posterhouse.org/wp-content/uploads/2019/10/PH_Exh_Swiss_Archive_interactive_Final.pdf`
- Key takeaways used for correction:
  - the smallest field should map to the smallest element
  - **type and image should never touch**, to preserve clarity
  - 20 or 32 fields are useful because they allow placement options **without visual clutter**
  - Swiss posters often aim for **minimal means with maximum expression**
- Design implication for this site:
  - reduce the amount of copy per panel
  - prevent diagrams from touching or crowding large headlines
  - stop making every screen a dense composite of equally loud elements

### Poster House / Swiss Object Poster notes
- Source: `https://posterhouse.org/wp-content/uploads/2019/10/PH_Exh_Swiss_Archive_interactive_Final.pdf`
- Key takeaway:
  - the Sachplakat / Object Poster presents the product in a simple close-up with little additional material because **the product can sell itself**
  - in the cited `PKZ` example, the tag identifies the brand so there is **no need for additional promotional text**
- Design implication for this site:
  - `02 Work` should have a stronger dominant object / cover image and fewer explanatory paragraphs
  - one visual event should do more of the communication than the current text load

### NASA graphics direction
- Sources:
  - `https://www.nasa.gov/wp-content/uploads/2015/01/nasa_graphics_manual_nhb_1430-2_jan_1976.pdf`
  - `https://www.nasa.gov/nasa-brand-center/brand-guidelines/`
- Takeaway:
  - NASA identity systems emphasize **clarity, large-scale identification, and high impact without clutter**
  - supplemental graphics should support the wordmark or core message rather than compete with it
- Design implication for this site:
  - the `00 Index` orbit diagram cannot cover the name or compete with it
  - header graphics and diagrams need to become supporting infrastructure, not a second headline

### Dark-space mood
- Local brief + inspiration read together point to:
  - more void
  - fewer words
  - higher contrast
  - thinner, wider-spaced labeling
  - isolated bright targets or planets rather than busy card stacks
- Design implication for this site:
  - `03 Lab` should read more like a sparse signal deck than a normal content page in darker colors

## 3. Supporting visual references to use in the next pass

- `inspirations/스크린샷 2026-04-07 오후 6.49.52.png`
  - giant wordmark, one central object, large quiet field, small supporting data
- `inspirations/스크린샷 2026-04-07 오후 6.45.15.png`
  - isolated target in a dark field, wide spacing, low information count
- `inspirations/스크린샷 2026-04-07 오후 6.46.44.png`
  - striped-disc stamp + restrained footer spectrum
- `inspirations/스크린샷 2026-04-07 오후 6.42.03.png`
  - single circular event with long quiet surroundings

## 4. Correction rules for the next implementation pass

- Cut copy density, especially on `00 Index`, `02 Work`, and `03 Lab`
- Increase asymmetry and leave larger unoccupied fields
- Ensure orbit graphics support the title instead of colliding with it
- Improve dark-mode text contrast before adding new flourish
- Use real planet imagery selectively in dark mode only if it strengthens the main orbital statement instead of adding clutter

---

# Implementation Log — Manifest Course Correction

**Date:** 2026-04-07
**Output:** Reduced text density, rebuilt the orbit as a path-based SVG, improved `03 Lab` dark-mode legibility, and opened up the `02 Work` poster composition

## 1. What changed

- **`00 Index`**
  - Replaced the CSS-only orbit wrapper with a **path-based SVG orbit system** so the orbiting bodies follow the exact visible orbit lines.
  - Reduced the orbit footprint and shifted the hero balance so the diagram no longer collides with the name lockup.
  - Shortened the hero copy and reduced the metadata strip density.

- **Dark mode / `03 Lab`**
  - Switched the route typography closer to the brief’s deep-space direction:
    - lighter-weight sans serif
    - wider letterspacing
    - higher contrast against the dark field
  - Increased contrast for titles, labels, and signal text.
  - Kept the route sparser so the bright target and telemetry screen carry more of the atmosphere.

- **`02 Work`**
  - Opened up the poster cover composition by shrinking the mechanical assembly, reducing the wordmark pressure, and giving the main field more empty space.
  - Reduced the explanatory copy in the work route so the visual does more of the talking.
  - Relaxed the `Project Atlas` proportions so the dominant field reads first and the side entries feel more secondary.

## 2. NASA planet imagery added for dark mode

- **Jupiter image**
  - Source page: `https://svs.gsfc.nasa.gov/30906/`
  - Download used: `https://svs.gsfc.nasa.gov/vis/a030000/a030900/a030906/PIA21778_print.jpg`
  - Credit: NASA/JPL-Caltech/SwRI/MSSS/Gerald Eichstadt/Sean Doran

- **Saturn image**
  - Source page: `https://svs.gsfc.nasa.gov/30348/`
  - Download used: `https://svs.gsfc.nasa.gov/vis/a030000/a030300/a030348/saturn_full_disk_PIA06193_print.jpg`
  - Credit: NASA/JPL/Space Science Institute

- **Neptune image**
  - Source page: `https://svs.gsfc.nasa.gov/30343/`
  - Download used: `https://svs.gsfc.nasa.gov/vis/a030000/a030300/a030343/neptune-voyager2_print.jpg`
  - Credit: NASA/JPL

## 3. Validation

- Ran **`npm run build`**
- Result: production build completed successfully with Vite
