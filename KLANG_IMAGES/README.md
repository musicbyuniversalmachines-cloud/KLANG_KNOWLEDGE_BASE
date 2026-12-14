# KLANG Image Knowledge Base

Established: 14 December 2026  
Status: Working collection and audit convention

## Purpose

Build a reusable, authentic visual vocabulary of KLANG for user guides, illustrated PDFs, component comparisons, annotated explanations, wiring diagrams and higher-level musical knowledge. Collect the assets once and reuse them in many documents. Images should represent the actual KLANG interface, not AI-generated approximations.

## Folder and naming convention

Each component has a folder named after its exact Objective-C class:

```text
KLANG_IMAGES/
    README.md
    COMPONENT_CLASS_NAME/
        01.png
        02.png
        03.png
        ...
        FULL.png
        ANNOTATED.png
```

- Numbered PNGs: clean, individual component crops in different states, configurations, sizes or modes. Start at 01 and continue sequentially; do not encode screen position in the name. There is no fixed required number of variants.
- FULL.png: complete, unmodified source screenshot, providing context and showing the component instances on the KLANG canvas.
- ANNOTATED.png: authentic screenshot of the component with KLANG's own connector/property annotations visible. Include all relevant labels, including those outside the component border. Do not substitute AI-invented labels or controls. If more annotation states are useful, additional explicitly named images may be added.
- Legacy FULL_SCREEN.png is acceptable evidence of a full screenshot, but FULL.png is the canonical name for new collections. Flag legacy names for future tidy-up rather than treating their content as missing.

## Collection workflow

1. Paul supplies a full-resolution screenshot of one component family in several useful states, together with its exact class name. Include a separate annotated screenshot when available.
2. Identify each instance. Crop directly from the source pixels, up to and including the complete outer component border and rounded corners, without surrounding canvas padding. Preserve original resolution, colours and aspect ratio. Do not rescale, redraw, enhance or generate replacement UI.
3. Exception: when an open menu, popup or annotation extends beyond the border, include the entire relevant menu or annotation along with the component. Do not trim connector labels or menu options. For clean assets, exclude unrelated neighbouring components and wires.
4. Number the crops in a consistent order (normally top-to-bottom, left-to-right within each row). If adding to an existing collection, inspect its filenames first and continue numbering without overwriting existing assets unless requested.
5. Include the original full screenshot as FULL.png and the annotated capture as ANNOTATED.png when supplied. Never fabricate a missing annotated capture.
6. Visually inspect every crop for completeness, border alignment, clipping, unrelated content and legibility. Package the class-named folder in a single ZIP.
7. Paul downloads and reviews the ZIP, extracts the folder into the local KLANG_KNOWLEDGE_BASE/KLANG_IMAGES directory, then commits and pushes via GitHub Desktop.
8. Confirm the files are present on the remote main branch. Presence and non-zero size alone do not prove visual correctness; visual validation is a separate check.

## Knowledge enrichment

The images are the foundational visual layer, not a substitute for technical documentation. Later component MDs should connect image filenames and stable repository paths to user-facing names, functionality, controls, connector types, properties, ranges, defaults, musical examples and relevant relationships. Derive factual behaviour from the source model and view and verify interpretations with Paul. Record version or revision where available.

A future wiring knowledge collection should include real examples of trigger, value and property connections, plus rules verified against wire-up source code. Semantic JSON may record connector coordinates relative to a specific image, direction, type and compatibility. Programmatic composites can then use original PNGs and precisely drawn wires. Do not infer valid connections from visual proximity alone.

Keep proprietary implementation details and private architectural knowledge in a separate private repository. The public image database and public MDs should contain only approved public-facing material.

## Audit procedure

Run on demand against the current remote GitHub main branch. Record audit date and commit SHA. Enumerate component folders under KLANG_IMAGES; ignore README files, .DS_Store and other unrelated metadata. Do not assume the repository includes every KLANG component: report coverage against a verified component inventory only when one is available.

For each component:
- Count numbered PNGs; list their identifiers and flag gaps, duplicate numbering or unexpected names. Do not assume every component needs the same number of variants.
- Check for FULL.png, or legacy FULL_SCREEN.png; distinguish missing from legacy naming.
- Check for ANNOTATED.png; flag missing annotation as a request for Paul to capture it.
- Check file sizes and, where image bytes are accessible, PNG integrity, crop completeness, resolution, annotation legibility and whether the full screenshot is unmodified. Mark checks that cannot be performed as not verified, not passed.
- Where a verified component inventory, version metadata or related MD/semantic/wiring index exists, check coverage, stale references, version mismatches and missing knowledge. Do not infer these from filenames alone.
- Flag any generated or speculative annotations separately from authentic KLANG captures.

Report a compact table with component class, numbered image count, FULL status, ANNOTATED status, visual verification status and any known MD/semantic status. Use statuses Present, Missing, Legacy name, Needs review, or Not verified as appropriate.

Finish with actionable grouped requests:
- NEED ANNOTATED: exact component class names.
- NEED FULL: exact component class names.
- NEED MORE VARIANTS / REVIEW: specific gaps or capture problems, when established.
- NEED NAMING TIDY-UP: legacy filenames.
- NEED KNOWLEDGE: missing or stale related records, where their expected location is established.

Do not automatically rename, delete, replace or generate missing assets during an audit. The audit reports gaps; Paul supplies captures and approves changes. Re-run after additions have been pushed.

## Current collection baseline

At the initial repository inspection on 14 December 2026, the remote contained WXUMiniMultiTriggerPatternTriggerView (4 numbered images, no full or annotated file), WXUMiniUserPlotTriggerSurface (6 numbered images, FULL_SCREEN.png, no annotated file), and WXUMiniCalculatorSurfaceView (6 numbered images, FULL_SCREEN.png, no annotated file). This is a filename-level snapshot, not a permanent inventory or a visual validation. Future audits should read the current repository rather than rely on this snapshot.
