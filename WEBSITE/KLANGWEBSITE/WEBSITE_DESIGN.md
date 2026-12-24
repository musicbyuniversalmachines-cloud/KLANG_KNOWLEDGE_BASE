# KLANG WEBSITE DESIGN

Updated: 24 December 2026

## Purpose

The Robot Software website is an evolving editorial space for KLANG. It should introduce complex musical and technical possibilities progressively rather than overwhelm the visitor with one long page. Retain the established dark aesthetic, monumental editorial headings, cream/grey text and restrained orange accents. Preserve the individual composition styles of each page.

## Public naming and wordmark — 24 December 2026

**OBSOLETE // KLANG** is the full public-facing product and website identity. It expresses the existing philosophy of augmenting obsolete machines. **OBSOLETE** or **KLANG** may be used as contextual shorthand after establishing the full name. The earlier KLANG Studio brand and its two-scale wordmark study are superseded; they are historical design references, not current branding guidance.

### Website wordmark — OBSOLETE /<i>kLANG</i> (24 December 2026)

Use `OBSOLETE /<i>kLANG</i>` in HTML. In plain text, write `OBSOLETE /kLANG`. Set OBSOLETE upright in capitals, followed by a space and one upright slash. Set the whole of *kLANG* in italics, with a lowercase **k** and uppercase **LANG** snug against the slash.

**LANG as language.** Read *kLANG* as a whole and it still says *Klang*, the German word for sound. The change of case brings **LANG** into view as shorthand for *language*. In a KLANG patch, a musician can connect a trigger to a sequence and use a controller to change how that sequence behaves. Those connections give the musician a visual language for describing what the machines do together.

> A visual language for the machines we already own.

This is a way to read the wordmark. The line above is a working idea for copy. Keep KLANG as the internal system name.

- Stack the smaller /<i>kLANG</i> beneath OBSOLETE, right-aligned at approximately 45% of the main type size. Keep the existing Arial/Helvetica stack. HOME uses ‘OBSOLETE’ with the second line aligned to the E. The KLANG page uses unquoted OBSOLETE.
- The HOME opening slide holds for 10 seconds on each cycle. Its description reads “OBSOLETE /<i>kLANG</i> is a visual environment for building and performing hybrid music systems.”
- Use the inline form in the main menu, page and section footers, and the HOME 0.9.6 journal introduction. Retain the menu link to `klang.html`, active states and existing URLs. Preserve page metadata and historical release names.

### Internal identity and URL continuity

- **KLANG** remains the underlying system, architecture and knowledge-base identity. Preserve existing component/class names, repository and directory names, schema/data identifiers, documentation history and established user terminology such as **KLANG Folder** and “Set up your KLANG Folder”. Do not perform a wholesale search-and-replace of KLANG.
- Keep existing URLs, page filenames (including `index.html` and `klang.html`), fragment IDs, asset paths, navigation destinations and download links unchanged. Branding is a public naming change, not a change of routing, data model or application compatibility.
- Existing Robot Software website and KB repository remain authoritative at their current addresses. The branding in HOME and the about page source was verified in GitHub on 23 December 2026. A Git commit does not constitute live host deployment; verify deployed presentation and responsive behaviour separately when authorised.

## Reusable component: JOURNEY TABS

A tabbed section allows a visitor to choose several views of a subject without leaving the section or scrolling past all the alternatives. A group of tabs belongs to a particular section, never to the whole site by default.

### Where to use it

| Pattern | Examples in KLANG | Purpose |
| --- | --- | --- |
| Journey | HOME — OBSOLETE MACHINES: CONNECT / AUGMENT / PERFORM; BUILD WEIRD MACHINES: BUILD / CONNECT / MUTATE | Explain a process or way of working. |
| Exploration | KLANG — AUGMENTING THE OBSOLETE: WHAT / HOW / EXAMPLES | Move from an idea to its mechanisms and real examples. |
| Editorial topics | IDEAS — MACHINES AS MATERIAL: A / B / C | Present related but distinct ideas or archive pieces. |
| Tool selection | CREATE — DATA PACK / MODULE / IF CHATGPT DOESN'T OPEN | Keep independent working forms and help in one area. |
| Resource selection | RESOURCES — SYNTH CCS / DRUM MACHINES / MATERIALS + DATA / GENERAL; IMAGE SHADERS / XYZ MODELS / MAKE YOUR OWN | Let musicians jump directly to the resource they need. |

Do not force all content into tabs. Keep sequential installation instructions, essential guidance, and content that needs to be compared side by side visible together. Prefer tabs when a section has genuinely distinct alternatives or stages. Use short, informative labels; long functional labels are acceptable and must wrap on narrow screens.

## Architecture: HTML / CSS / JS

- **HTML:** each section owns its content, headings, labels, images, links, download buttons and forms. Preserve real links and useful existing copy when converting existing sections. Add `data-journey` to the container and the shared classes to its controls and panels.
- **CSS:** `CSS/website.css` contains the shared visual styling, including the selected orange underline, text and focus appearance, hidden panels, and responsive variations. Page-specific editorial layouts remain independent. Use the CSS variables `--journey-rule`, `--journey-muted`, `--journey-ink`, `--journey-accent` and `--journey-focus` for colour variations. Add narrowly scoped CSS variants when a new layout needs different spacing or wrapping; do not copy the complete tab styling into the page.
- **JavaScript:** `JS/journey-tabs.js` discovers each opted-in section independently. It handles panel selection, keyboard navigation, accessible selection/focus state, pausing video in a panel that has been hidden and fragment links. Do not add a second per-page tab controller. Existing form, player and visualisation logic stays separate.

For a root-level page that does not already include these files: add the existing shared stylesheet in the head (follow the site's current cache-busting version) and load the shared controller once near the end of the body.

~~~html
<link rel="stylesheet" href="CSS/website.css?v=11">
<!-- near the end of body -->
<script src="JS/journey-tabs.js?v=1"></script>
~~~

## Markup template

Use the relevant existing editorial class on the container in addition to `data-journey`. All IDs must be unique on the page. Each tab's `aria-controls` is its own panel ID; the panel's `aria-labelledby` references the corresponding tab. The initial active panel must be visible, with its tab selected and in the focus order. Other panels start hidden.

~~~html
<section class="my-editorial-section" data-journey>
  <h2>SECTION TITLE.</h2>
  <div class="journey-tabs" role="tablist" aria-label="Section topics">
    <button type="button" role="tab" id="section-tab-a"
            aria-controls="section-panel-a" aria-selected="true"
            tabindex="0">FIRST</button>
    <button type="button" role="tab" id="section-tab-b"
            aria-controls="section-panel-b" aria-selected="false"
            tabindex="-1">SECOND</button>
  </div>
  <div class="journey-panel" id="section-panel-a" role="tabpanel"
       aria-labelledby="section-tab-a" tabindex="0">
    <!-- existing text, media, form or download links -->
  </div>
  <div class="journey-panel" id="section-panel-b" role="tabpanel"
       aria-labelledby="section-tab-b" tabindex="0" hidden>
    <!-- the alternative view -->
  </div>
</section>
~~~

No fixed tab count is required. A fragment link to a panel or an element inside a panel opens that panel automatically, for example `klang.html#fb01` reveals the EXAMPLES tab when returning from the Yamaha FB-01 case study.

## Adding or updating a section

1. Inspect the current page and decide whether the content needs a journey, an exploration or a selection group.
2. Agree on the labels and identify content shared by all panels. Retain shared introductions and instructions outside the panels.
3. Move the existing content into its corresponding panels without rewriting it unnecessarily. Preserve forms, installation paths, media, buttons and destinations.
4. Where copy is genuinely unfinished, use clearly recognisable *Lorem ipsum* rather than invented product claims. Use an existing image deliberately as a temporary visual, or an explicit image/video placeholder; replace it later with verified content.
5. Reuse the shared CSS and JS. Adjust a named layout variation only when needed.
6. Check unique IDs, label-to-panel mappings, default selection, keyboard navigation (left/right, Home and End), independent groups, video pause, deep links, mobile wrapping, and existing form/download actions. Confirm every original piece of required content and destination remains present.
7. Commit changes to GitHub. If shared CSS changes, invalidate the appropriate stylesheet version. Upload the affected HTML and shared asset files to the GoDaddy host; verify those live pages after deployment.

## Reusable component: COMPONENT THUMBNAIL GALLERY

Established 21 December 2026 on `klang.html`: a static COMPONENTS. section below (not inside) the carousel, showing a selection of real KLANG components. The current gallery is experimental, not a complete component catalogue.

### Source-to-website thumbnail workflow

1. Resolve the component's exact registered class and image reference from the KLANG knowledge base (`KLANG_COMPONENTS/` and `KLANG_IMAGES/`). Inspect available image/style/history records and choose a clean, representative isolated component capture. Prefer a verified current-style MASTER when available; otherwise use a suitable archived capture (e.g. `01.png`) without claiming it represents the current release. Do not select Inspector-only, annotated, whole-machine or mixed-control captures for a component tile.
2. Download the authentic source PNG from GitHub. Keep the knowledge-base original untouched. Record the source path/identity (and blob SHA or revision when available) so future refreshes can target the same component.
3. Prepare a derivative thumbnail using aspect-ratio-preserving high-quality resampling (Lanczos). Fit the component within 304 × 204 pixels, without cropping, stretching or unnecessary upscaling, centred on a 320 × 220 pixel transparent PNG canvas. Optimise PNG output. Do not generate or redraw the UI.
4. Name the derivative `<RegisteredClass>THUMB.png` (e.g. `WXUMiniMultiTriggerPatternTriggerViewTHUMB.png`) and write it into `WEBSITE/KLANGWEBSITE/IMAGES_KLANG/`. The source remains in the knowledge base; the website uses its own optimised asset rather than a raw GitHub image URL. When a shared registered/visual class has instrument-specific variations, use `<VisualClass>_<HardwareProfileId>THUMB.png` to avoid filename collisions (e.g. `WXUTimeLineGenericSynthCCBlockView_DREADBOX_NYMPHESTHUMB.png`). Use the profile's matching image-history entry, not merely the newest image of the shared class. A specialist with a unique visual class, such as `WXUTimeLineYamahaFB01CCBlockView`, retains the normal class-only filename.
5. Inspect the thumbnail contact sheet at intended display size. Check component identity, recognisability, aspect ratio, alpha/padding, consistent dimensions and file size. Reject unsuitable source images and choose a better capture. Verify actual PNG bytes and exact paths after upload.
6. Update gallery markup with the local relative `IMAGES_KLANG/<RegisteredClass>THUMB.png` path, image dimensions, meaningful component name and a short factual functional description. Use visible captions as the accessible label for the thumbnail; avoid redundant alt text when the image merely illustrates that caption. Do not invent capabilities. If the corresponding guide exists, linking to it may be added later with approval.
7. Commit the website page and its prepared image assets together. Verify the committed references and files. Hosting deployment is separate; upload the changed HTML and new/updated thumbnails to GoDaddy and then check the live page. When source images change, regenerate only the affected thumbnail(s) using the same stable destination filename, and check/update cache references as needed.

### Gallery layout

- Four columns on desktop, three at medium widths, and two on narrow screens. Keep the gallery outside the carousel, so all components remain browsable.
- Use the established KLANG dark palette: borderless image tiles with subtly lighter charcoal (`#171717`), 12px rounded corners, internal padding and generous spacing. Keep images contained and centred; preserve each UI's proportions.
- Keep the component name and concise description below the image tile, with name in the site's foreground colour and description in muted grey.
- Mark the incomplete gallery with “Work in progress — not all components are shown.” Do not imply every component is represented or that an experimental guide exists for each image.

First test: 18 component thumbnails prepared and committed from the existing knowledge base on 21 December 2026, approximately 366 KB total. The contact sheet was visually inspected; unsuitable Inspector/whole-view captures were replaced with clean Slow Wave and Visualiser examples. All files and page references were verified in GitHub; live visual review after hosting upload remains separate.

## Current status

The control logic and markup have been checked locally, including multi-section selection, keyboard switching and the FB-01 backlink. Live browser/layout review after host upload remains a separate check. Keep this document updated as the site design evolves.

## Public component explorer and control-panel boundary (21 December 2026)

- `controlPanel.html` is the GitHub-only read-only knowledge inspection panel. It uses public component registry, image references, style index and image histories; it is intentionally unlinked, not access-controlled. No private Drive content, credentials, or application source belongs here.
- On `klang.html`, the COMPONENT EXPLORER uses the same public registry, image index and style index via `JS/component-explorer.js`. It displays registered musician-facing names, category/search filters and authentic capture previews; selecting a component opens a larger image view, with alternative current captures when history records them. It does not display class names, coverage gaps, technical knowledge extraction status or capture provenance.
- Only directly referenced non-hardware components with a current DARK_MODE capture or an existing reviewed gallery thumbnail are included in this experiment. MASTER is used to select images when multiple current captures exist, but that status is not presented to visitors. Shared family placeholders, development-only CLASSIC components, and speculative capabilities are excluded; instrument-specific CC and Drum Renderer sections and COMING SOON remain separate.
- The existing static component gallery remains the no-JavaScript/network-failure fallback. The explorer defers public fetches until the visitor approaches the section, uses the existing responsive image wells, and paginates the initial selection. Screenshots may vary by version. Keep previously approved captions and verified registry names; do not infer compatibility from images.
- Any future private CONTROL PANEL that accesses Drive must be a separate, genuinely authenticated environment with authorised data access; hiding an HTML page or adding noindex is not privacy protection. Do not add private Drive data or credentials to the public repository or hosted public pages.
- Current experiment verified against actual GitHub index fixtures and image-history records; live visual/responsive inspection after the GoDaddy upload remains pending. Upload `klang.html` and `JS/component-explorer.js` together, leaving the other sections untouched.

## Website component image hierarchy — THUMB / MEDIUM / FULL (21 December 2026)

The website's derived component assets live in `WEBSITE/KLANGWEBSITE/IMAGES_KLANG/`. This hierarchy supersedes the thumbnail-only generation workflow above for verified MASTER images. Original captures remain in `KLANG_IMAGES/`, untouched. The generated `IMAGES_KLANG/MASTER_IMAGE_INDEX.json` records each registered class, visual class, hardware identity when applicable, current source path and blob SHA, and each output filename, dimensions, bytes and blob SHA. It is a derived manifest, not an independent component catalogue or an authority for MASTER selection.

| Variant | Construction | Use |
| --- | --- | --- |
| THUMB | Fit within 304 × 204, centre on a transparent 320 × 220 PNG canvas | Explorer tiles, static galleries, guide indexes |
| MEDIUM | Fit proportionally within 960 × 660; no canvas/padding; use original bytes if already within bounds | Detail panels, inline guides |
| FULL | Byte-for-byte copy of original MASTER PNG; native dimensions, no processing | Full-resolution inspection and documentation |

### Refresh procedure

1. Read current image histories and style index at a consistent GitHub revision. Select only the owner-confirmed `DARK_MODE` entry in `mastersByComponentAndStyle` or `mastersByHardwareProfileAndStyle`. Confirm source path, SHA and capture identity against GitHub and the style index; never select merely the newest image or substitute GENERAL or legacy captures for MASTER. Retain existing non-MASTER website assets until a verified MASTER exists.
2. Resolve a stable filename stem. For a single component per visual class, use its established visual-class stem (preserving existing gallery links); for multiple registered components with a shared visual class, use unique registered-class stems and record both identities in the manifest. Preserve existing `WXUTimeLineProcessMorphBaseView` as the Sine Wave stem for the existing static gallery; distinct Cosine, Saw and Smooth Sine use their registered-class stems. Hardware-specific shared-class captures use `<VisualClass>_<HardwareProfileId>`. Never overwrite one profile with another.
3. Create `<stem>THUMB.png`, `<stem>MEDIUM.png` and `<stem>FULL.png` independently from the same original. For resizing, use Lanczos high-quality downsampling and PNG compression; never distort, crop, invent UI, or upscale. Preserve alpha. FULL must match the MASTER blob SHA; MEDIUM can share that same blob if within bounds. Use a transparent THUMB canvas centred on the source; small original images retain their native pixel detail. A reproducible ImageMagick command is `magick MASTER.png -filter Lanczos -resize '304x204>' -background none -gravity center -extent 320x220 -define png:compression-level=9 STEMTHUMB.png`; for an oversized MEDIUM use `magick MASTER.png -filter Lanczos -resize '960x660>' -define png:compression-level=9 STEMMEDIUM.png`; otherwise copy original; FULL is a direct copy.
4. Validate PNG decoding, dimensions, alpha on THUMB and exact source hashes on FULL. Visually review component contact sheets for distortions, clipping and identity. Update the manifest from verified output files. In later refreshes compare source SHA and variant recipe against the manifest and regenerate only changed or missing assets. Do not delete unrelated images, existing DETAIL aliases, or GENERAL/legacy gallery thumbnails. If a MASTER is replaced or withdrawn, reconcile its manifest entry rather than silently reclassifying another capture.
5. Commit the changed assets and manifest together with documentation updates; verify repository readback. For future UI integration, load THUMB in lists, MEDIUM on opening details, FULL only on explicit inspection; do not eagerly fetch all sizes. Existing Explorer/control panel source and live hosting are not modified by generation alone. Upload changed website assets to the host only as separately authorised and verify the live site afterward.

Initial batch: 96 current verified DARK_MODE MASTER records, 288 PNG paths, source revision `cea1ae02ed3aa81a3a028b99cc23eefcad5b0627`. Source hashes, dimensions, all THUMB contact sheets and generated Git blobs checked. Existing non-MASTER/profile thumbnails remain in place. The manifest is the exact inventory for this batch.

## Component Explorer progressive image viewer — 21 December 2026

- `JS/component-explorer.js` (v2 in `klang.html`) joins `MASTER_IMAGE_INDEX.json` to the public component registry and direct image-reference index using the registered class and matching visual class. Hardware/profile and development-only CLASSIC sections remain distinct. Static curated THUMB captions and fallback remain; components with neither indexed MASTER THUMB nor an exact existing curated thumbnail are omitted until a derivative exists. Shared view classes never select another registered component's MASTER.
- Load the hosted relative manifest first (`IMAGES_KLANG/MASTER_IMAGE_INDEX.json`), then fall back to public GitHub when unavailable. Local manifest assets prefer relative hosted files and fall back to GitHub paths; remote manifest assets use public GitHub. Use blob-SHA query suffixes for asset cache invalidation. Upload the current manifest and all generated assets together to maintain consistency on the host.
- Grid uses THUMB only, lazy images and 16 cards per page. Selecting a card opens a focused, native dialog with component name, category, reviewed description when available, FIT VIEW (MEDIUM), FULL RESOLUTION (FULL at native pixel size, scrolling when needed), and a dimension/status line. Explicitly choosing an alternate capture requests only that raw image; do not eager-fetch all variants. Current MAIN capture is resolved by manifest, not latest history. FIT can fall back to THUMB when MEDIUM is missing; FULL can fall back to the same original MASTER when explicitly selected. Closing clears the image and invalidates pending detail updates. Escape, close button and native dialog focus behavior preserved.
- Design uses existing dark palette, restrained orange active control and a single centred image stage. Browser visual review remains pending; the mock uses the genuine Multi Pattern Trigger capture and is a composed preview, not a live screenshot. Fixture test with current registry/index/manifest checked gallery THUMB-only requests, MEDIUM on open, FULL on request, alternate view selection, closing and search. Hosting upload and real browser QA remain separate.

## Host mirror for original component images — 21 December 2026

The source of truth remains GitHub root `KLANG_IMAGES/` and its JSON records. The website host serves an intact distribution mirror at `IMAGES_KLANG/KLANG_IMAGES/` (relative to root pages; live base `https://robotsoftware.co.uk/IMAGES_KLANG/KLANG_IMAGES/`). This is separate from derived THUMB/MEDIUM/FULL assets and `MASTER_IMAGE_INDEX.json` stored directly in `IMAGES_KLANG/`.

- COMPONENT EXPLORER (v3): retain lazy indexed THUMB and MEDIUM FIT VIEW. For explicit FULL RESOLUTION or a selected alternate original capture, resolve the exact original path from the manifest/history and try the host mirror first, then the same raw GitHub original; the indexed FULL asset is a final fallback for the primary MASTER. MEDIUM failure falls back to THUMB, not an eager original fetch. Preserve exact registered-class identity, especially shared visual classes.
- CONTROL PANEL: the common imageWell path serves original captures host-first for its component grid, image histories, recent captures and SEMANTICS preview. On image load failure switch once to the corresponding raw GitHub path, including the clickable original-image link; if both fail display an unavailable state. Registry, histories, semantic records, style index and source links stay on GitHub. Never point the host mirror at private data.
- Use source blob SHA query suffix where available to invalidate stale browser caches. A successful HTTP response does not prove the host copy matches GitHub; preserve manual mirror refresh and revision/readback checks. A previously verified ADSR image confirms the base path; a fresh live-image check could not be completed from the current web retrieval tool. Browser and live host QA remain separate after deployment.

## Supported Synths / Drum Renderers — shared detail viewer (21 December 2026)

The ten pictured synth CC blocks and five pictured drum renderers (including general-purpose MIDI Beat Renderer) now open the SAME native Component Explorer dialog. `klang.html` uses accessible button tiles with explicit profile ID, module role (CC_BLOCK / DRUM_PLAYER / GENERAL), registered class, visual class, reviewed capture filename and source blob SHA. These bindings were checked against public `KLANG_FAMILIES/SYNTH_CC_BLOCKS/SUPPORTED_SYNTHS.json` and the corresponding IMAGE_HISTORY.json records. Keep the shared dialog outside the hidden Explorer enhancement root so hardware viewing still works if the Explorer data fails. Preserve existing thumbnail, title, caption, drum intro/video and gallery layout. Text-only additional profiles remain non-interactive until their own image/metadata is available.

- Hardware profile identity and module role are independent of visual class: Volca Drum, TR-08 and LXR-02 have different CC versus Drum Player captures, and generic synth/player classes represent several devices. Never choose another profile's latest capture. Filter alternate history captures by exact registered class and hardwareProfileId; only exact verified MASTER promotions may replace a reviewed primary. General MIDI Beat Renderer has its own class and no hardware profile identity.
- All currently pictured hardware captures are GENERAL, not MASTER; do not imply they have MASTER derivatives. The existing curated THUMB remains the card image. FIT VIEW requests the actual reviewed original from the host mirror (GitHub raw fallback, then the same card THUMB if both originals fail). FULL RESOLUTION uses the same original at native size (host then GitHub); no THUMB substitution for FULL. The shared view selector exposes only additional matching captures. Future verified hardware MASTER derivatives may use the indexed MEDIUM/FULL hierarchy once they exist.
- `JS/component-explorer.js?v=4` reuses the same modal, source resolver, size controls, alternative capture handling and error logic. Source binding and logic checks cover all 15 cards; live browser visual/responsive review and host upload remain separate.


## Shared viewer — optional INSPECTOR pane and MU128 SysEx control (21 December 2026)

The hardware gallery is now ordered SUPPORTED SYNTHS — CC CONTROL, DRUM RENDERERS, SUPPORTED SYNTHS — SYSEX CONTROL, COMING SOON. The three Yamaha MU128 FX, EQ and Voice cards use their exact registered and visual classes with YAMAHA_MU128 and roles SYSEX_FX, SYSEX_EQ and SYSEX_VOICE. Their verified DARK_MODE MASTERs have THUMB / MEDIUM / FULL derivatives (incremental addition to MASTER_IMAGE_INDEX.json, 99 records). Existing hardware cards retain their reviewed GENERAL capture policy above. MU128 FIT uses MEDIUM first; FULL uses the exact original host-first.

The native shared viewer (component-explorer.js?v=5) checks GitHub's KLANG_IMAGES/<visualClass>/INSPECTOR/INSPECTOR_HISTORY.json independently of the normal IMAGE_HISTORY on opening each component or hardware card. Show COMPONENT / INSPECTOR only when the schema/category, registered class, visual class and appropriate hardware identity match a valid capture. No manual HTML edit or image-index refresh is needed when Task 2 registers additional Inspector captures for a card already in the Explorer. Inspector metadata is fetched fresh; missing, malformed or mismatched metadata leaves the ordinary component viewer unchanged.

Inspector captures remain separate from blank canvas captures and MASTER derivatives. No Inspector pixel data is requested until its pane is selected. When multiple partial scroll viewports exist, show independent Upper view / Lower view choices ordered by scrollOrder, not a stitched or implicitly complete Inspector. FIT and FULL display the selected cropped original; FULL preserves native resolution and partial captures are labelled. Use IMAGES_KLANG/KLANG_IMAGES/<visualClass>/INSPECTOR/<filename> on the HOST MIRROR first, then the corresponding raw GitHub original, with blob SHA cache suffix; no substitute component thumbnail if both fail. Task 2 owns crop/redaction and public metadata; never infer unregistered captures from directory listings. The initial five approved Inspector captures are FX (upper/lower), EQ (upper/lower) and Voice (one partial viewport).

Interaction checks cover old Explorer behavior, all 15 earlier hardware cards, three new MU128 cards, optional pane, lazy image requests, ordering, fit/native size selection, fallback, identity rejection and reset across cards. Live browser and deployed host checks remain separate.
