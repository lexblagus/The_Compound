# 02 — Image Generation for Spec

↖ [Plans](00_INDEX.md) → [Framework home](../README.md) · [Plan 01 — Spec Reorganization](01_SPEC_REORGANIZATION.md)

**Status:** Proposed; not started. This plan defines a future prompt and image workflow only.

## Purpose

Create a new visual series named **Specs**, with 10 as its file and image namespace. It will produce original illustrations for the reorganized specification chapters and place selected results at chapter headers or beside the subsection they clarify. The intended destination is a digital planetary encyclopedia or world manual with graphic-novel storytelling: one coherent illustrated publication, not a gallery of unrelated concept images. Grant Morrison’s 18 Days is a user-named inspiration to revisit during art direction; translate the qualities the user identifies into The Compound’s own visual language.

Plan 02 depends on Plan 01: settle the chapter map first so each prompt has one stable chapter source.

## Editorial direction

Treat each substantive chapter as a human-and-agent reading experience. Preserve precise, linkable text as the source of truth, then use a chapter-opening hero plus a varied sequence of supporting images to guide the reader through its major ideas. At the document level, combine encyclopedia clarity with graphic-novel pacing: orientation, establishing views, close details and visual transitions. Keep explanatory prose, labels and captions editable in Markdown; do not depend on generated lettering to communicate canon.

The proposed 3–7 images per chapter are a curated set, not 3–7 interchangeable heroes. One may serve as the chapter opener; the others should explain distinct places, systems or experiences, and should be placed near the relevant subsection.

## Proposed locations and numbering

- Chapter prompts: framework/prompts/10-specs/
- Generated illustrations: generated/10-specs/
- One prompt file per substantive spec chapter, for example 10-01-world-and-society.md for specs/01_WORLD_AND_SOCIETY.md.
- Outputs for that chapter use a stable subject prefix, for example 10-01-01-planetary-setting.png, 10-01-02-civic-life.png, and so on.
- Keep subject IDs stable if chapter order or heading text changes. Do not rename or move existing 08-daily-closeups assets.

The number of prompts follows the final chapter map, not every heading or subsection. The index, status, open-questions, historical and unapproved proposal pages do not need generation prompts.

## Recommended illustration balance

Use **3–5 distinct images per substantive chapter as the default**, within the requested range of **3–7**. Reach 6–7 only when a chapter contains several visually distinct systems. Do not generate near-duplicates to fill a quota; if a chapter has fewer than three useful visual claims, record the exception rather than padding it.

| Planned chapter | Initial target | Possible visual coverage |
|---|---:|---|
| 01_WORLD_AND_SOCIETY | 3–4 | Planetary setting, settled/nomadic society, time or planetary Exodus |
| 02_ARCHITECTURE_AND_SITES | 4–7 | Modular spaces, mountain/cave architecture, canopy systems, inhabited landscapes |
| 03_TRANSPORTATION | 3–5 | Railway scales, public tram-like track, private or remote railway context |
| 04_TECHNOLOGY_AND_INDUSTRY | 4–7 | Robot families, world-specific production, energy/water works, long-duration construction |
| 05_PEOPLE_AND_DAILY_LIFE | 3–5 | Personal spaces, relationships, public commerce, varied everyday life |
| 06_VISUAL_LANGUAGE | 3–4 | Materials, light, scale, color and photographic treatment in one coherent world |
| 07_DAILY_CLOSEUPS | 3–4 | Direct POV, recurring-person continuity, discreet public cameos and scene framing |

These are planning estimates, not a locked asset count. Rebalance them after Plan 01 settles the chapter boundaries. No image set is planned for indexes, project-status pages, open questions, historical snapshots or speculative material that has not been promoted to canon.

## Chapter prompt design

Each chapter prompt should:

- Name and link its one source chapter, then identify the exact rules each proposed image is meant to clarify.
- Describe a small, varied image set. Each image makes a different visual point and is generated as its own image, not as a contact sheet or accidental collage.
- State the relevant scale, environment, human presence, materials, machine design and exclusions from canon; avoid copying unrelated rules into the prompt.
- Treat the written chapter as authoritative. An image may illustrate a rule but must not silently add a new fact.
- Use concrete composition guidance and avoid tiny readable labels or diagram-like precision where the image model is unlikely to render it reliably.
- Name the target chapter subsection for later placement, with concise alt text and a caption prepared when the result is selected.

An existing generated image may help assess visual continuity, but it is not a substitute for the chapter’s text and does not become canon by appearing as a reference.

## Placement principles

- Put a chapter image beneath its heading when it gives a useful visual overview.
- Place additional images beside the subsection they specifically clarify; do not add one under every heading.
- Keep each image near the rule it illustrates, with descriptive alt text and a short caption.
- If an image contradicts the text or depends on ambiguous model artifacts, do not embed it. Revise the prompt or choose another result.
- Keep selected images in generated/10-specs/; chapter documents link to them. Filenames identify the image subject, not the document’s current location.

## Future execution phases

- [ ] Finalize Plan 01 and the numbered chapter map.
- [ ] Draft one 10-* prompt per eligible chapter and map each planned image to a specific chapter rule.
- [ ] Review the prompt set against the canon and planned image count before generation.
- [ ] Pilot one visually rich chapter with 3–4 images; inspect the results for canon fit, usefulness and repetition.
- [ ] Adjust the prompt structure based on the pilot, then generate the remaining chapter sets.
- [ ] Curate the results and embed only images that clarify their chapter or subsection.
- [ ] Add selected outputs to the generated-image catalogs described in Plan 03.
- [ ] Check paths, numbering, captions, alt text and consistency with the written specification.

## Completion criteria

- Every prompt has one clear chapter source and a defined set of distinct image subjects.
- Substantive, visually expressible chapters receive a useful image set, generally 3–5 images and never padded to meet a count.
- The generated series uses 10 consistently and does not collide with Daily Closeups 08 or existing generated assets.
- Embedded images are relevant to their exact context and remain subordinate to the written canon.
- Selected series-10 outputs are listed in the generated-image catalog under Plan 03.
- No prompts or images are produced until this plan is separately taken up for execution.
