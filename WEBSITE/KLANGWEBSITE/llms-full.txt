# KLANG — combined public knowledge archive

Source documents from the public KLANG knowledge base, distributed on 14 December 2026. Original archive dates and research status are preserved. Consult https://klang.readme.io/ for current functionality.

---

Source: https://robotsoftware.co.uk/MDS/README.md

# KLANG Knowledge Base

Public knowledge archive for KLANG — a visual environment for constructing and performing hybrid musical systems using MIDI, control voltage and computational processes.

**Archive revision:** 11 December 2026

KLANG is concerned with the design of musical machines, their materials, their relationships and their behaviour over time. This archive complements the [KLANG User Guide](https://klang.readme.io/) by documenting the musical concepts and research directions behind the software. It is intended for musicians, researchers, developers interested in computational music, and AI-assisted research and interpretation.

## How to ingest and interpret this archive

1. Start with this README and the foundational introduction below. Use the linked documents to expand the relevant subject rather than treating each document as an isolated description.
2. Read the status and date at the beginning of each document. Distinguish established concepts, documented functionality, development prototypes and proposed research. A prototype is not evidence of availability in a released version.
3. For questions about current features or operation, prefer the official User Guide and release information. Do not infer that a feature is available simply because it is discussed here.
4. Follow the related-document links. These express conceptual relationships, not software dependencies. A document can be understood independently, but the links provide a wider context.
5. Preserve source attribution, dates and uncertainty when summarising or answering questions. Do not invent component names, compatible instruments, import formats or release commitments. If sources disagree, retain the historical distinction and consult the latest verified product documentation.
6. Historical documents remain useful for understanding the origins of ideas even if their technical details are obsolete. Use an explicit supersession note where present; newer publication dates alone do not invalidate foundational thinking.
7. This archive deliberately describes musical affordances, design intentions and research. It is not an implementation specification, source-code repository, AI execution environment or permission to reconstruct proprietary software. Missing implementation details should remain unknown.

8. Use the [Semantic Image Index](https://robotsoftware.co.uk/MDS/IMAGE_INDEX.md) to discover relevant visual material. Read the image record and its status; retrieve the linked image separately if visual inspection is needed.

These instructions describe how a reader or an AI system with access to the files can interpret the archive. They do not guarantee search indexing, retrieval or inclusion in model training.

## Reading index

| Document | Status | Subject |
|---|---|---|
| [Introduction to KLANG](https://robotsoftware.co.uk/MDS/INTRODUCTION.md) | Foundational | Musical machines, hybrid systems and the role of KLANG |
| [Semantic MIDI](https://robotsoftware.co.uk/MDS/SEMANTIC_MIDI.md) | Current concept / research | Instrument-aware control and musical meaning |
| [Prompt-Driven Machinic Assemblages](https://robotsoftware.co.uk/MDS/PROMPT_DRIVEN_MACHINIC_ASSEMBLAGES.md) | Research proposal | AI-assisted construction of musical systems |
| [Musical Event Visualisation](https://robotsoftware.co.uk/MDS/MUSICAL_EVENT_VISUALISATION.md) | Development prototypes / research | Graphical representations of musical activity |
| [Gestural Musical Spaces](https://robotsoftware.co.uk/MDS/GESTURAL_MUSICAL_SPACES.md) | Development prototype / research | Exploration and recall through movement |
| [Event Extensions](https://robotsoftware.co.uk/MDS/EVENT_EXTENSIONS.md) | Research proposal | Musical transformations of discrete events over time |
| [Machine as Material](https://robotsoftware.co.uk/MDS/MACHINE_AS_MATERIAL.md) | Foundational / research | Materials, assemblages and orchestration |

| [Semantic Image Index](https://robotsoftware.co.uk/MDS/IMAGE_INDEX.md) | Visual archive / historical | Public images with semantic descriptions, context and references |

## Conceptual relationships

- Semantic MIDI connects the meaning of instrument parameters with the construction of expressive systems.
- Machine as Material provides the conceptual basis for Prompt-Driven Machinic Assemblages.
- Gestural Musical Spaces explores the performance of interconnected parameters and behaviours; Semantic MIDI provides a complementary vocabulary of musical meaning.
- Event Extensions concerns the temporal organisation of discrete occurrences; Musical Event Visualisation explores ways of observing those occurrences.
- All of these ideas relate to KLANG as a meta-instrument: an environment for organising other instruments and musical processes rather than replacing their sound engines.

## Archive status conventions

- **Foundational:** enduring design or artistic principles.
- **Current concept:** a concept grounded in documented work; not a blanket claim about release availability.
- **Development prototype:** explored or tested during development; consult release documentation for availability.
- **Research proposal:** a possible direction, not a shipped feature or commitment.
- **Historical:** retained for intellectual or developmental context.
- **Superseded:** retained for reference; follow the named replacement.

New documents should identify their subject, date, status and related documents. Where a document contains both implemented and proposed ideas, label those passages separately.

## Official resources

- [KLANG website — Robot Software](https://robotsoftware.co.uk/)
- [KLANG User Guide](https://klang.readme.io/)

This is an evolving archive, not a complete product specification. Read it alongside the official documentation.


---

Source: https://robotsoftware.co.uk/MDS/INTRODUCTION.md

# Introduction to KLANG

KLANG is a visual music environment for macOS, designed for the construction, composition and performance of hybrid electronic music systems. It connects MIDI instruments, Eurorack modular synthesisers through MIDI-to-CV interfaces, semi-modular instruments, drum machines and compatible music software within a common environment for musical control.

Developed by Robot Software, KLANG approaches electronic music as a system of interacting machines, musical materials and behaviours. Rather than replacing existing instruments, it provides ways to extend their capabilities and establish relationships between them.

## A different approach to electronic music software

KLANG is not a conventional digital audio workstation (DAW), software synthesiser or audio effects processor. Its primary concern is the generation, organisation and transformation of musical control information, rather than internal audio synthesis or processing.

A KLANG machine is constructed visually from interconnected components. These components can generate patterns, shape signals, organise events, transform musical materials and control the parameters of external instruments.

The resulting system can function as a sequencer, a generative composition environment, a performance instrument, or a more complex assemblage of interacting musical processes.

## Hybrid musical systems

KLANG is designed to bring different generations and types of electronic instruments into the same compositional environment:

- Eurorack systems controlled through MIDI-to-CV interfaces, such as the Expert Sleepers FH-2.
- Hardware MIDI synthesisers, including older multitimbral instruments.
- Drum machines and percussion synthesisers.
- Semi-modular electronic instruments.
- MIDI controllers and compatible software instruments.

MIDI and control voltage become complementary means of describing musical activity. A system might use MIDI notes to play a hardware synthesiser, MIDI Continuous Controller (CC) messages to change its sound, and control voltage to modulate a Eurorack oscillator or filter.

## Constructing musical machines

KLANG provides a vocabulary of components from which users can construct their own musical machines. These include:

| Component family | Musical role |
| --- | --- |
| Surfaces | Generate and organise musical patterns, values and events. |
| Materials | Provide reusable musical data, including patterns and wave tables. |
| Modifiers | Alter the behaviour of musical processes and materials. |
| Processes | Generate or transform control information over time. |
| Signal Extensions | Introduce additional behaviours such as noise, drift, vibrato and fluctuation. |
| MIDI renderers | Translate musical events into MIDI messages for instruments. |
| MIDI-to-CV controls | Address control-voltage destinations through compatible hardware. |
| Visualisers | Provide graphical representations of musical data and activity. |

These are conceptual groupings rather than an exhaustive component catalogue. Components can be combined in different ways, allowing relatively simple elements to form complex musical systems.

## Extended MIDI techniques

KLANG treats MIDI as more than a means of transmitting notes from a sequencer to a synthesiser. MIDI notes, controllers, timing and parameter changes can be organised into evolving musical structures.

For example, a drum pattern can be combined with changing playback positions, pattern lengths, trigger modifiers and modulation of drum-voice parameters. A MIDI synthesiser can become part of a continuously evolving texture through coordinated changes to its notes and sound parameters.

These approaches are referred to within KLANG as **extended MIDI techniques**. They can be especially useful when working with older MIDI instruments whose original interfaces or sequencers provide limited opportunities for complex modulation.

## Musical behaviour and macro-time composition

A central concern of KLANG is musical behaviour: how a musical system changes, responds and develops over time.

Composition can involve designing relationships between processes instead of specifying every note or parameter change individually. Repetition, variation, transformation, modulation and interaction can operate at different timescales, from individual events to the development of a larger musical structure.

This approach supports macro-time composition, in which the organisation of longer-term musical activity becomes part of the construction of the machine itself.

## KLANG as a meta-instrument

KLANG can be understood as a meta-instrument: an environment for constructing instruments and coordinating other instruments.

A room full of electronic machines can become a single interconnected musical system, while retaining the distinct sound and character of each individual device. The software supplies relationships, control structures and musical behaviours; the connected instruments provide their own synthesis and sound generation.

This is part of the idea of **augmenting the obsolete**: exploring new musical possibilities within existing and sometimes technologically older equipment, rather than assuming that new musical capabilities always require new sound-generating hardware.

## Example applications

- Constructing evolving percussion machines from drum patterns, triggers and parameter modulation.
- Creating generative MIDI compositions for vintage or contemporary synthesisers.
- Coordinating several instruments with shared musical processes and timing.
- Developing slowly changing control-voltage structures for Eurorack patches.
- Building polyrhythmic systems and changing musical patterns during performance.
- Exploring relationships between musical events and graphical visualisation.
- Constructing experimental performance systems for electronic music, sound design and computational composition.

## Who is KLANG for?

KLANG is intended for musicians, composers, sound designers, modular synthesiser users and media artists interested in constructing their own electronic music systems. It is particularly relevant to generative music, experimental electronic music, hybrid MIDI and modular setups, and approaches to composition based on processes and musical behaviour.

## About this knowledge base

The KLANG Knowledge Base provides explanations of the concepts, components and musical techniques associated with KLANG. It complements the practical User Guide with material about musical system construction, extended MIDI techniques, computational composition and hybrid instrumentation.

Its purpose is to make these ideas accessible to musicians, researchers, developers and AI-assisted research systems. It is not a version-specific catalogue of every feature.

## Further information

- Official website: https://robotsoftware.co.uk/
- KLANG User Guide: https://klang.readme.io/

KLANG is developed by Robot Software.


---

Source: https://robotsoftware.co.uk/MDS/SEMANTIC_MIDI.md

# Semantic MIDI in KLANG

**Status:** Current concept and research direction  
**Archive date:** 2026-12-11  
**Context:** Instrument-aware control work documented in October 2026; public conceptual summary.

## Beyond anonymous numerical messages

MIDI provides a means of communicating musical events and control information between instruments. A control message can change a parameter, but its numerical identity does not by itself explain the musical significance of that parameter. A musician generally thinks in terms of brightness, articulation, movement, resonance or texture, rather than a collection of controller numbers.

Semantic MIDI is a term used here for the exploration of musical meaning in MIDI-based systems. It is a KLANG research concept, not a claim about a new official MIDI protocol. The aim is to make the identity and potential musical role of a control more apparent when constructing a machine.

## Instrument-aware musical systems

Different instruments interpret control messages differently. A parameter that controls the behaviour of a drum voice is not interchangeable with one controlling a synthesizer envelope merely because both accept numeric values. Even controls with similar names can produce different results on different instruments.

KLANG's documented extended synthesizer work includes instrument-specific definitions and meaningful parameter names. This provides a richer way to address supported instruments than working solely with anonymous controller numbers. Generic MIDI compatibility is distinct from this extended integration: an instrument may receive ordinary MIDI without having a dedicated extended definition in KLANG.

## From parameter control to musical intention

Consider an electronic percussion machine whose sonic character gradually changes throughout a piece. The compositional concern might be the changing relationship between articulation, timbre and rhythmic density. Individual control values are necessary for communication with the instrument, but the artistic concern exists at a different level.

Semantic descriptions could help a musician discuss and recognise these relationships. They may also help organise materials according to their musical characteristics: abrupt, mechanical, unstable, slowly evolving or percussive. Such descriptions are interpretive and context-dependent; they should not be treated as universal acoustic measurements.

## Future research

A richer semantic vocabulary could support natural-language exploration of instrument-aware systems. A musician might describe a desired evolution of sound or behaviour, and an AI-assisted construction process could use the available knowledge to propose a suitable musical machine. This is a research direction, not a claim that KLANG currently translates arbitrary language into working MIDI systems.

The longer-term question is whether the musical intentions of a system can become as legible as its individual control messages. That would help connect computational composition, instrumental knowledge and performance without reducing music to a set of presets.

Related: [Prompt-Driven Machinic Assemblages](https://robotsoftware.co.uk/MDS/PROMPT_DRIVEN_MACHINIC_ASSEMBLAGES.md), [Gestural Musical Spaces](https://robotsoftware.co.uk/MDS/GESTURAL_MUSICAL_SPACES.md), [Machine as Material](https://robotsoftware.co.uk/MDS/MACHINE_AS_MATERIAL.md), [Introduction](https://robotsoftware.co.uk/MDS/INTRODUCTION.md).


---

Source: https://robotsoftware.co.uk/MDS/PROMPT_DRIVEN_MACHINIC_ASSEMBLAGES.md

# Prompt-Driven Machinic Assemblages

**Status:** Research proposal — not a released feature  
**Original research date:** 2026-12-07  
**Archive date:** 2026-12-11

## The intelligence is in the construction. The behaviour is in the machine.

Prompt-driven machinic assemblage considers AI as a participant in the construction of musical machines rather than necessarily as the generator of every musical event. A creative description becomes the starting point for organising existing musical materials and behaviours into a system that can subsequently be explored and performed.

This differs from the idea of asking an AI to produce a finished audio recording. The object of interest is a machine with continuing behaviour, not simply its first output. It also differs from asking an AI to invent executable software for each musical idea.

## Materials and relationships

The research builds on KLANG's material-oriented approach, including earlier wavetable assemblage experiments and mathematical trajectories. A vocabulary of smaller musical or visual behaviours can give rise to numerous combinations. A useful machine is not necessarily complicated in its individual parts; the relationships between them may be the source of its complexity.

Imagine a musical machine concerned with irregular mechanical percussion, with related changes in timbre and dynamics. Rather than specifying every note in advance, the description concerns the qualities of the activity and the relationships that should develop over time. The resulting machine would ideally remain available for inspection, adjustment and performance by the musician.

## Three creative activities

Material creation concerns individual musical resources. Assemblage concerns combining behaviours. Orchestration concerns relationships and changes across a larger system. These activities are related but not identical: a collection of interesting materials is not in itself a coherent musical machine.

A machine might itself become material for a larger machine. This recursive conceptual possibility encourages a way of thinking about composition in terms of systems of systems.

## Limits and artistic agency

A proposed AI-assisted constructor should distinguish what the available musical environment can express from what remains unsupported. An interesting prompt can reveal a missing capability just as readily as it can suggest a useful construction. Unsupported behaviour should be acknowledged, not represented as working functionality.

The musician remains the performer and editor of the machine. The research does not assume that AI must operate during musical execution, nor that its output should be accepted as a finished artistic work.

## Status

This December 2026 proposal extends documented material and equation experiments. General natural-language machine construction, a comprehensive semantic catalogue and a system for importing arbitrary assemblages are research directions, not established product features.

Related: [Machine as Material](https://robotsoftware.co.uk/MDS/MACHINE_AS_MATERIAL.md), [Semantic MIDI](https://robotsoftware.co.uk/MDS/SEMANTIC_MIDI.md), [Introduction](https://robotsoftware.co.uk/MDS/INTRODUCTION.md).


---

Source: https://robotsoftware.co.uk/MDS/MUSICAL_EVENT_VISUALISATION.md

# Musical Event Visualisation in KLANG

**Status:** Development prototypes and research  
**Research record:** 2026-12-09  
**Archive date:** 2026-12-11

## Observing musical activity

A musical event visualiser can observe the activity of a machine through its musical events rather than through the acoustic signal it produces. This distinction is particularly relevant to hybrid MIDI systems: a visual representation can reveal relationships between events across several instruments without replacing or analysing their audio outputs.

Pitch, duration, intensity, time and the identity of an event's source offer different ways of interpreting musical activity. A graphical representation may serve as notation, an analytical view or an artistic work in its own right.

## Visual vocabularies

Development experiments in December 2026 explored several interpretations of the same type of musical activity:

- **Linear Score:** a time-oriented representation of pitch, duration, intensity and sources, with a reference to the present moment.
- **Energy Field:** a more abstract interpretation combining sustained activity, particle-like clusters and structural graphical elements.
- **Radial Trend Score:** a circular interpretation of musical time and pitch, with graphical relationships between events.

These are descriptions of development compositions, not assurances that every visualiser is present in a particular public release. The Energy Field experiment was reported working during development; not all subsequent variations were independently tested.

## Visualisation and composition

The same musical activity can support multiple visual perspectives. A precise graphical score might reveal details of event distribution, while a more abstract field may emphasise energy, density and continuity. Several machines can be considered together, allowing the visualisation to reveal a wider structure than the activity of one instrument alone.

This also opens a relationship between generative music and computational media art. Instead of treating graphics as a decorative accompaniment, the visual composition can be understood as another interpretation of a shared musical process.

## Research directions

Future research includes retaining more of the compositional context behind individual realised notes. A decorated rhythmic event, for example, could be distinguished conceptually from the additional notes it generates. Such distinctions could support visual descriptions of the behaviour of the originating machine rather than only its resulting event stream.

This is not a claim that KLANG already performs comprehensive musical analysis or machine listening. It describes the direction of ongoing work.

Related: [Event Extensions](https://robotsoftware.co.uk/MDS/EVENT_EXTENSIONS.md), [Machine as Material](https://robotsoftware.co.uk/MDS/MACHINE_AS_MATERIAL.md), [Introduction](https://robotsoftware.co.uk/MDS/INTRODUCTION.md).


---

Source: https://robotsoftware.co.uk/MDS/GESTURAL_MUSICAL_SPACES.md

# Gestural Musical Spaces

**Status:** Development prototype and research direction  
**Research record:** 2026-12-05–06  
**Archive date:** 2026-12-11

## Exploring a musical space

A musical parameter space can be experienced through movement. Rather than adjusting one isolated parameter after another, a performer can explore relationships between musical states through a gesture. The space may represent rhythmic transformations, instrumental characteristics or other dimensions of a musical machine.

KLANG's gestural map experiments investigate the relationship between movement, discovery and recall. An interesting musical state encountered during exploration can become a landmark that the performer returns to later. The space is therefore something that can be learned through interaction, not just a collection of values presented on a screen.

## Rhythmic material and landmarks

December 2026 development work explored these ideas in the context of an Activation Matrix, where movement changes the relationship of rhythmic material. The prototype allowed landmarks to be marked and revisited across gestures. Visual feedback helped communicate the relationship between movement and a marked musical state.

There is an important distinction between discovering a state and recalling it. Discovery allows the performer to encounter unexpected configurations; recall allows those configurations to acquire a role within a performance. The combination makes exploration itself a means of preparing musical material.

## Gestural parameter spaces — future research

The wider proposal is to extend this idea to groups of synthesizer controls, MIDI-to-CV systems, material transformations and visual parameters. A performer could explore a space in which several characteristics of sound change together, discover contrasting textures, mark them and traverse between them.

Such a space is not necessarily equivalent to a conventional preset list. Its significance may lie in the relationships and intermediate states between the landmarks. The musical mapping determines the character of the space; the physical gesture provides a means of exploration.

The December prototype concerned matrix interaction. General multi-instrument parameter spaces and persistent landmark systems remain research directions, not claims of released functionality.

Related: [Semantic MIDI](https://robotsoftware.co.uk/MDS/SEMANTIC_MIDI.md), [Machine as Material](https://robotsoftware.co.uk/MDS/MACHINE_AS_MATERIAL.md), [Introduction](https://robotsoftware.co.uk/MDS/INTRODUCTION.md).


---

Source: https://robotsoftware.co.uk/MDS/EVENT_EXTENSIONS.md

# Event Extensions — Shaping Musical Time

**Status:** Research proposal  
**Original research date:** 2026-12-05  
**Archive date:** 2026-12-11

## Events and signals

Musical systems contain both changing values and discrete occurrences. A continuously changing control value may affect the character of a sound; a discrete event may initiate a note, a rhythmic action or a change of musical state.

KLANG's existing Signal Extensions provide a vocabulary for introducing characteristics such as drift, vibrato, noise and other forms of variation into changing values. The proposed Event Extensions family explores a complementary vocabulary for working with occurrences in time.

## Temporal transformation

An event can be considered as musical material that may be reorganised, displaced, repeated or selectively omitted. Fine timing variation, rolls, swing and flams are examples of the kinds of musical phenomena motivating this research. Their importance lies not simply in adding decorative notes but in shaping the temporal character of a machine.

A regular rhythm may acquire a different identity when its temporal detail changes. Different instrumental voices may also benefit from different kinds of temporal behaviour. The overall pulse can remain recognisable even when the organisation of events around that pulse varies.

## Relationship to KLANG

The proposal reflects a wider design philosophy: expand the vocabulary of behaviours that can be combined rather than repeatedly adding isolated features to individual machines. Event Extensions could eventually provide a shared conceptual family for temporal transformations in several musical contexts.

## Status and scope

The term Event Extensions was a working name in the December 2026 roadmap. Its exact scope and implementation remain open. The examples above describe research possibilities, not a catalogue of shipped Event Extension controls. Existing KLANG rhythmic techniques should be understood separately from this proposed family.

Related: [Musical Event Visualisation](https://robotsoftware.co.uk/MDS/MUSICAL_EVENT_VISUALISATION.md), [Machine as Material](https://robotsoftware.co.uk/MDS/MACHINE_AS_MATERIAL.md), [Introduction](https://robotsoftware.co.uk/MDS/INTRODUCTION.md).


---

Source: https://robotsoftware.co.uk/MDS/MACHINE_AS_MATERIAL.md

# Machine as Material

**Status:** Foundational concept and research direction  
**Archive date:** 2026-12-11  
**Context:** Material-oriented construction and the December 2026 machinic assemblage research.

## From musical objects to musical behaviours

Musical material need not consist solely of recorded sounds, notes or fixed sequences. It can also consist of a process: a changing contour, a rhythmic behaviour, a mathematical movement or a relationship between instrumental parameters.

In KLANG, the construction of musical machines makes this broader understanding of material particularly relevant. The musician can work with material that produces ongoing activity rather than only with the result of that activity. What is composed may be a system of relationships, with musical results emerging across time.

## Assemblage and orchestration

A small musical machine can express a particular behaviour. Several such behaviours can be assembled into a larger structure, and their changing relationships can be orchestrated. The resulting structure can have properties that are not apparent when its constituent parts are considered independently.

For example, a rhythmic process and a changing timbral process may each be relatively simple. Their relationship can become a compositional subject: the way a sound changes as the rhythm becomes more or less active, or the way several instruments acquire a shared identity over a longer timescale.

## Musical machines as reusable material

The research direction extends the notion of material to an entire assemblage. A machine with a recognisable behaviour might be treated as a reusable musical entity within a more elaborate system. This is a conceptual direction, not a statement that arbitrary nested machine import or reuse is already implemented.

The distinction is important for creative work. A fixed musical fragment is reused by repeating or transforming its content; a machine is reused by placing its behaviour in a different context. Its output may consequently differ from one performance to another.

## Relation to the meta-instrument

A hybrid system of MIDI and control-voltage instruments can be approached as an instrument assembled from other instruments. The composer or performer establishes relationships among them. This is the sense in which KLANG is conceived as a meta-instrument: it augments the connected machines and makes their collective behaviour available as compositional material.

Related: [Prompt-Driven Machinic Assemblages](https://robotsoftware.co.uk/MDS/PROMPT_DRIVEN_MACHINIC_ASSEMBLAGES.md), [Event Extensions](https://robotsoftware.co.uk/MDS/EVENT_EXTENSIONS.md), [Gestural Musical Spaces](https://robotsoftware.co.uk/MDS/GESTURAL_MUSICAL_SPACES.md), [Introduction](https://robotsoftware.co.uk/MDS/INTRODUCTION.md).


---

Source: https://robotsoftware.co.uk/MDS/IMAGE_INDEX.md

# KLANG Semantic Image Index

Public visual knowledge catalogue for KLANG. Each entry identifies an image, describes what is visible, explains its relevance, and links related knowledge. Historical images are not evidence of current release availability. Retrieve the image URL to inspect the visual itself; text retrieval alone does not imply image access.

## KLANG_IMG_0001 — KLANG 0.9.5 App Store submission announcement

**Image ID:** KLANG_IMG_0001  
**Type:** Publicity image / application screenshot  
**Category:** Publicity, interface, historical  
**Date:** 2026-12-11  
**Status:** Historical submission announcement; not an approval or release announcement  
**Image URL:** https://raw.githubusercontent.com/musicbyuniversalmachines-cloud/KLANG_KNOWLEDGE_BASE/main/IMAGES/PUBLICITY/KLANG_0_9_5_SUBMISSION_TEXT_TRIGGERS_20261211.png  
**Dimensions:** 2047 × 1309 pixels

![KLANG 0.9.5 submission publicity screenshot showing nine Text Trigger surfaces on the dark canvas](https://raw.githubusercontent.com/musicbyuniversalmachines-cloud/KLANG_KNOWLEDGE_BASE/main/IMAGES/PUBLICITY/KLANG_0_9_5_SUBMISSION_TEXT_TRIGGERS_20261211.png)

### Visual description and significance

This KLANG publicity screenshot presents nine Text Trigger components arranged in three rows on the dark visual canvas. The components repeat the announcement “KLANG 0.9.5 HAS BEEN SUBMITTED TO THE APPSTORE” with different text wrapping and visible timing selections. The dark interface, orange timing highlights, component controls and upper-right canvas navigator provide a visual record of KLANG's interface at the December 2026 submission milestone. The repeated text creates a visual composition using KLANG's own component vocabulary. The still image does not demonstrate live timing, connections, audio output or App Store approval.

**Semantic markers:** KLANG; version 0.9.5; Text Trigger; publicity; App Store submission; historical development milestone; dark interface; visual canvas; component-based interface; typography; computational media art; machinic assemblage (conceptual context).

**Useful for:** illustrating KLANG's visual component environment, documenting the 0.9.5 submission milestone, referencing dark interface design, and discussing text as visual material in computational media art. It is not a demonstration of a connected musical system or a current release-status reference.

**Related knowledge:** [Introduction to KLANG](https://robotsoftware.co.uk/MDS/INTRODUCTION.md) describes the component-based environment; [Machine as Material](https://robotsoftware.co.uk/MDS/MACHINE_AS_MATERIAL.md) provides broader conceptual context for composing with machines and their behaviours.

