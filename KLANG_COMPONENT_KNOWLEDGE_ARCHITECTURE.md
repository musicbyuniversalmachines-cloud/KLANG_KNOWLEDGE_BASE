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
