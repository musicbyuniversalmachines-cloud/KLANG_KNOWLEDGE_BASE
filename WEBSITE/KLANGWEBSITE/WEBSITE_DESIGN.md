# KLANG WEBSITE DESIGN

Updated: 19 December 2026

## Purpose

The Robot Software website is an evolving editorial space for KLANG. It should introduce complex musical and technical possibilities progressively rather than overwhelm the visitor with one long page. Retain the established dark aesthetic, monumental editorial headings, cream/grey text and restrained orange accents. Preserve the individual composition styles of each page.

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

## Current status

The control logic and markup have been checked locally, including multi-section selection, keyboard switching and the FB-01 backlink. Live browser/layout review after host upload remains a separate check. Keep this document updated as the site design evolves.
