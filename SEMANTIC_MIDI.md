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

Related: [Prompt-Driven Machinic Assemblages](PROMPT_DRIVEN_MACHINIC_ASSEMBLAGES.md), [Gestural Musical Spaces](GESTURAL_MUSICAL_SPACES.md), [Machine as Material](MACHINE_AS_MATERIAL.md), [Introduction](INTRODUCTION.md).
