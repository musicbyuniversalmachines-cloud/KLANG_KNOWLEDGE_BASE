# KLANG component knowledge architecture — initial pass

The registry is the discovery mechanism, not the container of all knowledge. Each distinct registered Objective-C class has a stable `knowledgeRef` resolving relative to `KLANG_COMPONENTS/`. Menu registrations may share one component. `imageRef` resolves relative to existing `KLANG_IMAGES/`; shared images are distinguished from direct images. `familyRef` resolves relative to `KLANG_FAMILIES/`. Source family, menu group and inheritance are independent classifications.

## Sources and scope

- WXUMaterialsManager(1).m: active registrations from seven menu methods; commented entries and separators excluded.
- SURFACE WIDGETS(2).zip: header declarations and top-level implementation families; duplicate family membership retained.
- KLANG_KNOWLEDGE_BASE GitHub tree: existing image folder names; image contents not reviewed.

No Objective-C implementation bodies are copied. The local inheritance inventory includes header class names, including supporting classes, for review before publication. Earlier private construction MDs have not been reconciled in this pass.

## Population rules

Do not infer behaviour from class names. Pending fields are null, not empty verified lists. Family context is not component-specific evidence. Direct superclass is only asserted when a unique header declaration supports it; a missing header does not imply no superclass. `PLACEHOLDER` means detailed knowledge is still pending, even if registration and source classification are available. Preserve existing image files and website content when merging this package.

## Next pass

Review existing MDs, then extract interface, semantic and style specifications using a small set of representative components. Validate inheritance against the current application source; review shared imagery and image annotations. Do not publish private implementation knowledge without review.

## Registration expansion — 21 December 2026

The registry now includes static manager registrations across all declared types, keyed by registered Objective-C class. For timeline/synth/event processes, the declared processView identifies the separate visual class; the image archive is keyed by that visual class. A registered model's imageRef therefore resolves to its verified visual-class folder, not necessarily its own class name. VisualClassStatus distinguishes explicit source mapping, owner-confirmed binding, registered Surface class and pending. Shared visual references are not inferred. The registration snapshot contains the declared source method and group; new non-Surface menu index keys use source method identifiers, not claims about UI menu labels. Historical registration facts are preserved in previousRegistrations when changed. Header-derived visual superclass is separate from registered model inheritance. Static declarations may be conditional; runtime availability is not claimed.

- [Current registration snapshot pointer](KLANG_REGISTRATION_SNAPSHOTS/WXUMaterialsManager/LATEST.json)
- [Dated source registration snapshot](KLANG_REGISTRATION_SNAPSHOTS/WXUMaterialsManager/2026-12-21_01.json)

Image history is append-only in per-visual-class IMAGE_HISTORY.json; numbered authentic PNGs are retained. Unverified interface, property, behavioural, semantic, style and example fields remain pending.


## Dynamic synth CC templates and hardware profiles — 21 December 2026

The registry includes a verified dynamic CC submenu template `WXUMidiGuideGenericSynthCCBlock` → `WXUTimeLineGenericSynthCCBlockView`, marked registrationKind DYNAMIC_TEMPLATE and registrationKey __CLASS. It is not part of the 216 static declarations in the immutable registration snapshot. Hardware profiles are not distinct class registrations. See [SUPPORTED_SYNTHS.json](KLANG_FAMILIES/SYNTH_CC_BLOCKS/SUPPORTED_SYNTHS.json) for profile-specific capture references, style and MASTER pointers. Shared visual-class history distinguishes captures by hardwareProfileId; do not count a generic class-level capture as evidence for every supported synth. Report static registration and dynamic template coverage separately. Other renderer variants are not established by these CC captures.


## Drum Player hardware profiles — 21 December 2026

The supported synth collection also links independent module types, with existing CC fields retained and additional hardware players indexed under profile.modules.DRUM_PLAYER. General-purpose MIDI Beat Renderer is indexed separately under generalModules, not as a hardware-specific player. Generic player model `WXUMidiGuideGenericSynthPlayer` and visual class `WXUTimeLineKlangSynthDrumPlayerView` are owner-confirmed dynamic template bindings, distinct from the previous static snapshot and older dedicated player registrations; preserve those registrations. The Roland panel's TR80 label refers to the existing TR-08 profile by owner confirmation. Hardware may have a player without a captured CC Block; leave the CC fields unestablished. Per-module/profile/style captures and MASTER pointers are independent.

## User-facing knowledge first pass — 21 December 2026

16 registered Surface components with verified DARK_MODE MASTER images now have source-reviewed user-facing component pages and structured interface, semantic and style records. `PARTIAL` means meaningful first-pass evidence exists but coverage is incomplete; `EXTRACTED` in the semantic layer refers to the established user-facing purpose, not tested runtime behaviour or complete coverage. The existing `PENDING` example status is retained for unverified patch examples. Component and global knowledge statuses are synchronized. `INTERFACE.json` holds controls, observed/declared initial settings, inputs and outputs; `SEMANTIC.json` holds purpose, behaviour and validation limits; `STYLE.json` identifies the canonical MASTER and its observed layout. Shared applicable Surface controls are documented once in [SURFACE_COMMON_INTERFACE.md](KLANG_FAMILIES/SURFACE_COMMON_INTERFACE.md). No private source bodies, paths or links are published. Source-derived evidence is not runtime certification. Discrepancies are explicitly marked for validation; never infer missing details from initial-state images.

## Additional MASTER-backed component extraction — 21 December 2026

10 further registered components (four trigger Surfaces and six Timeline components) now have first-pass user-facing pages and structured interface, semantic and style records. The four Surface class implementations were reviewed; the six Timeline visual-class implementations and original captures were reviewed, but the registered model implementations were not available. Their semantic layer remains PARTIAL rather than claiming complete behaviour or model-level evidence. The new [TIMELINE_COMMON_INTERFACE.md](KLANG_FAMILIES/TIMELINE_COMMON_INTERFACE.md) links reusable view/interface facts without assuming Surface timing semantics. This completes first-pass knowledge coverage for all 26 currently confirmed DARK_MODE MASTER-backed class registrations. Examples and runtime validation remain pending; preserve registered model/visual-class distinctions and all image histories.
