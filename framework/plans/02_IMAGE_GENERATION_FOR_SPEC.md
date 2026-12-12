# 02 — Image Generation for Spec

↖ [Home](../../README.md) ↖ [Framework](../README.md) ↖ [Framework plans](00_INDEX.md) ← [01 — Spec Reorganization](01_SPEC_REORGANIZATION.md) → [03 — Image Catalogs for Generated and Reference Assets](03_GENERATED_IMAGE_CATALOGS.md)

**Status:** Complete; first wave executed 2026-12-09 and expanded 2026-12-11. The catalog now contains 52 original illustrations: 1 world-atlas orientation, 8 for 02 · World and Society and linked subjects 01/03/04, 6 for 05 · Architecture and Sites, 6 for 06 · Transportation, 5 for 07 · Technology and Industry, 4 for 08 · People and Daily Life, 5 for 09 · Visual Language, 3 for 10 · Daily Closeups, and 14 exploratory illustrations for sections A–N of chapter 11.

## Purpose

Create the **10 · Specs** visual series, using `10` as its file and image namespace. It will produce original illustrations for the reorganized specification chapters and place selected results at chapter headers or beside the subsection they clarify. The intended destination is a digital planetary encyclopedia or world manual with graphic-novel storytelling: one coherent illustrated publication, not a gallery of unrelated concept images. Grant Morrison’s 18 Days is a user-named inspiration to revisit during art direction; translate the qualities the user identifies into The Compound’s own visual language.

Plan 02 depends on Plan 01, which established the chapter map and stable source chapters.

## Editorial direction

Treat each substantive chapter as a human-and-agent reading experience. Preserve precise, linkable text as the source of truth, then use a chapter-opening hero plus a varied sequence of supporting images to guide the reader through its major ideas. At the document level, combine encyclopedia clarity with graphic-novel pacing: orientation, establishing views, close details and visual transitions. Keep explanatory prose, labels and captions editable in Markdown; do not depend on generated lettering to communicate canon.

The proposed 3–7 images per chapter are a curated set, not 3–7 interchangeable heroes. One may serve as the chapter opener; the others should explain distinct places, systems or experiences, and should be placed near the relevant subsection.

## Locations and numbering

- Chapter prompts: framework/prompts/
- Generated illustrations: generated/10-specs/
- One prompt file per substantive numbered chapter group. A chapter group may have several linked canon pages without needing separate prompt sets. The existing 10-01 set illustrates 02 · World and Society, the overview of subjects detailed in chapters 01, 03 and 04. Stable image-set IDs 10-02 through 10-07 map to current chapters 05–10; they are not chapter numbers.
- Outputs for that chapter use a stable subject prefix, for example 10-01-01-planetary-setting.png, 10-01-02-civic-life.png, and so on.
- Keep subject IDs stable if chapter order or heading text changes. Do not rename or move existing 08-daily-closeups assets.

The number of prompts follows the final chapter map, not every heading or subsection. The index, status, open-questions, historical and unapproved proposal pages do not need generation prompts.

## Recommended illustration balance

Use **3–5 distinct images per substantive chapter as the default**, within the requested range of **3–7**. Reach 6–7 only when a chapter contains several visually distinct systems. Do not generate near-duplicates to fill a quota; if a chapter has fewer than three useful visual claims, record the exception rather than padding it.

| Planned chapter | Initial target | Possible visual coverage |
|---|---:|---|
| 02 · World and Society overview (image set 10-01) | 3–4 | Planetary setting, society, time or either Exodus |
| 05 · Architecture and Sites | 4–7 | Modular spaces, mountain/cave architecture, canopy systems, inhabited landscapes |
| 06 · Transportation | 3–5 | Railway scales, public tram-like track, private or remote railway context |
| 07 · Technology and Industry | 4–7 | Robot families, world-specific production, energy/water works, long-duration construction |
| 08 · People and Daily Life | 3–5 | Personal spaces, relationships, public commerce, varied everyday life |
| 09 · Visual Language | 3–4 | Materials, light, scale, color and photographic treatment in one coherent world |
| 10 · Daily Closeups | 3–4 | Direct POV, recurring-person continuity, discreet public cameos and scene framing |

The first-wave counts were four for 02 · World and Society and its linked subjects, four each for chapters 05–08, then three each for chapters 09–10. The second wave adds a separate orientation image, four subjects across chapters 03–04, two each for chapters 05–06, one for chapter 07, two for chapter 09, and one provisional image for each A–N section in chapter 11. Indexes, project-status pages, open questions and historical snapshots still receive no image set. Chapter 11 images remain illustrations of proposals, not canon.

## Chapter prompt design

Each chapter prompt should:

- Name and link its source chapter or chapter group, then identify the exact rules each proposed image is meant to clarify.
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

## Execution checklist

- [x] Finalize Plan 01 and the numbered chapter map.
- [x] Draft one 10-* prompt per eligible chapter and map each planned image to a specific chapter rule.
- [x] Review the prompt set against the canon and planned image count before generation.
- [x] Pilot Architecture and Sites with four images; inspect canon fit, usefulness, visual separation and repetition.
- [x] Adjust the prompt structure based on the pilot, then generate the remaining chapter sets.
- [x] Curate the results and embed the selected illustrations beside relevant sections.
- [x] Index selected outputs in generated/10-specs/README.md; Plan 03 links this catalog from the generated root index.
- [x] Check paths, numbering, captions, alt text and consistency with the written specification.
- [x] Expand the series through 10-08, covering all 14 Future Explorations sections as provisional visualizations.
- [x] Extract the flat 10-series prompts under framework/prompts/, move the coastal cliff reference into framework/references/, and extract the root full index to full-index.md.

## Completion criteria

- Every prompt has one clear chapter or chapter-group source and a defined set of distinct image subjects.
- Substantive, visually expressible chapters receive a useful image set, generally 3–5 images and never padded to meet a count.
- The 52 selected **10 · Specs** images use the `10` namespace consistently and do not collide with **08 · Daily Closeups** or existing assets.
- Embedded images are relevant to their exact context and remain subordinate to the written canon.
- Selected **10 · Specs** outputs are indexed in generated/10-specs/README.md and linked from the Plan 03 root catalog.
### Execution record

- The Architecture and Sites pilot used four distinct scenes: mountain-integrated architecture, modular transfer, the underground canopy, and technical poolrooms.
- The pilot established a shared documentary-photo direction, while each image retained scene-specific material, reference and anti-misinterpretation guidance.
- The first wave had 26 images across 10-01 through 10-07. The second wave added 10-00-01 for the Specification home and 01 · Concept; 10-01-05 through 10-01-08 for Planetary World and Society and Time; supporting images in 10-02, 10-03, 10-04 and 10-06; and 10-08-01 through 10-08-14, one for each Future Explorations section. The catalog now holds 52 images total.
- A mobile-home siding image was regenerated after review found an ambiguous track merge. A human-auxiliary image was regenerated after the first result looked too humanoid.
- Images are illustrations, not new canon. Rail-specific dimensions and topology remain in the Transportation chapter; chapter prompts specify simple, scene-appropriate geometry, and the generated image model may still render small mechanical details imperfectly.
- Plan 03 will incorporate the new 10-series catalog into the complete image-library index.
