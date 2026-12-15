# KLANG Knowledge Base — Shared Functional and Musical Knowledge Sprint

**Date:** 15 December 2026  
**Status:** PLANNED / WIP  
**Purpose:** Establish reusable knowledge about KLANG components, their shared functionality and their relationships within musical machines, sufficient to generate accurate illustrated user guides from a component class name alone.

## 1. Baseline

The initial component knowledge base is established in GitHub: 146 distinct registered components, 147 menu registrations, 19 implementation families and 319 indexed class relationships. Detailed knowledge remains incomplete. Component identity, menu classification, implementation family, inheritance and image references are discoverable using a class name as the key.

Entry points:
- [Component knowledge architecture](KLANG_COMPONENT_KNOWLEDGE_ARCHITECTURE.md)
- [Component registry](KLANG_COMPONENT_REGISTRY.json)
- [Component knowledge index](KLANG_COMPONENT_KNOWLEDGE_INDEX.json)
- [Document registry](KLANG_KNOWLEDGE_REGISTRY.json)
- [Retrospective audit](KLANG_KNOWLEDGE_AUDIT_2026-12-15.md)

The public document registry includes historical ReadMe.io references and GitHub Markdown paths; the private Google Drive audit is partial. Private construction knowledge and URLs must not be published without review.

## 2. First guide experiment

Pilot: [WXUMiniMultiTriggerPatternTriggerView — Multi Pattern Trigger](KLANG_COMPONENTS/WXUMiniMultiTriggerPatternTriggerView/).

A four-page first-generation PDF was produced using component knowledge and source code. It demonstrated that source-derived schematics, annotations, operational descriptions and musical examples can form a useful guide. It remains WIP, not authoritative documentation. The original screenshots were located but not retrieved as binary images in that session; the guide used functional schematics instead. The PDF is a conversation artifact, not currently hosted in this repository.

User review identified omissions:
- PPQ and Duration Stretch, common to most Surfaces, were missing.
- Multiple tracks may trigger the same MIDI Renderer.
- A track may trigger a Morpher or other compatible process, not merely a MIDI Renderer.
- The guide must explain how triggers are sent and how receiving components respond, rather than treating a Surface as a standalone instrument.

## 3. Shared Surface knowledge

Establish shared timing, properties and behaviour before duplicating descriptions in individual components. Record applicability and exceptions explicitly; do not assume every Surface supports every feature.

Proposed documents (names provisional):
- SURFACE_ARCHITECTURE.md
- SURFACE_TIMING.md and SURFACE_TIMING.json (PPQ, Duration Stretch, common timing behaviour)
- SURFACE_PROPERTIES.md
- SURFACE_MATERIALS.md

## 4. Shared Trigger knowledge

A trigger initiates an action within a KLANG machine. A receiver determines the resulting action. Track triggers may converge on one destination or address different compatible processes. Establish verified sending and receiving behaviour and message semantics, including Trigger Meta, without assuming universal compatibility.

Proposed documents:
- TRIGGER_ARCHITECTURE.md
- TRIGGER_SENDERS.md
- TRIGGER_RECEIVERS.md
- TRIGGER_MESSAGES.md
- TRIGGER_META.md
- TRIGGER_COMPATIBILITY.json
- TRIGGER_EXAMPLES.md

Distinguish trigger routing, event data and receiver-specific behaviour. Document which capabilities are verified, which are unsupported and which remain unknown.

## 5. Component integration

Design sharedKnowledgeRefs and relatedDocuments references so individual components can discover shared Surface and Trigger knowledge and older conceptual or functional documents. Keep component-specific differences in COMPONENT.md, INTERFACE.json, SEMANTIC.json, STYLE.json and EXAMPLES.md. Proposed schema additions are not yet implemented.

Reconcile the previous MDs before finalising schemas. Keep public functional and musical information separate from private construction details. Use stable knowledge references; do not duplicate shared explanations unnecessarily.

## 6. Visual knowledge

Retrieve and inspect existing component screenshots. Associate each with verified descriptions, annotation positions, UI state and version where available. Distinguish actual screenshots from source-derived schematics. Establish consistent visual annotation conventions. If an original image cannot be accessed, label the limitation instead of fabricating it.

## 7. Sprint workflow

- [ ] Audit relevant earlier MDs, ReadMe guides and source references.
- [ ] Establish shared Surface Timing knowledge, including PPQ and Duration Stretch.
- [ ] Establish Trigger Architecture, sender/receiver semantics and compatibility.
- [ ] Design and validate shared knowledge and document references.
- [ ] Populate the Multi Pattern Trigger pilot and verified image annotations.
- [ ] Regenerate its guide and compare against the first-generation PDF.
- [ ] Test a contrasting component and verify shared knowledge reuse.
- [ ] Update document/component registries and knowledge status as work is completed.

## 8. Acceptance criteria

In a completely new conversation, provide only an existing component class name. Retrieve its component, family, image and shared functional knowledge through the knowledge base, without supplying Objective-C source code. Generate an accurate illustrated user guide covering common timing controls where applicable, component-specific controls, connections, how it works, receiver behaviour and musical examples. Clearly distinguish verified information from unknowns. Review the guide against actual KLANG behaviour before marking the component knowledge complete.

The sprint is about improving the knowledge model, not merely polishing a single PDF. Generated guides are a repeatable test of missing or inaccurate knowledge.
