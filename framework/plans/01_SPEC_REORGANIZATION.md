# 01 — Spec Reorganization

↖ [Home](../../README.md) ↖ [Framework](../README.md) ↖ [Framework plans](00_INDEX.md) → [02 — Image Generation for Spec](02_IMAGE_GENERATION_FOR_SPEC.md)

**Status:** Complete — executed 2026-12-08. The chapter set and navigation are in [the canonical specification index](../specs/README.md).

## Purpose

Replace the former monolithic specification with a navigable framework/specs/ chapter set, using Stepjam’s 00_INDEX.md and numbered chapter pattern in a simplified form. Keep world canon authoritative, media guidance distinct from world facts, and links intact during migration.

## Decisions and boundaries

- framework/specs/README.md is the canonical specification index and folder entry point.
- The former framework/SPEC.md compatibility page has been retired. The numbered chapter set is current, with README.md as its canonical entry point.
- framework/README.md remains the framework landing page for the canon/media/artifact boundary and prompt workflow. It should link to the new specification index.
- Start with a flat chapter set. Do not add nested chapter folders unless the split shows a real navigation or reading problem.
- Use a two-digit prefix for reading order and meaningful, stable filenames. References should link to files and headings, not rely on section numbers in prose.
- Use linked index entries and simple ← / ↖ / → navigation where it helps reading order. Add a local contents list only to chapters long enough to benefit from one. Do not copy Stepjam-specific scripts or tooling.
- Do not illustrate spec pages during this reorganization. Image generation and later placement are deferred to Plan 02.
- Keep Spool.md as the active work queue outside framework/. It links directly to this plan and the plans index; preserve its remaining tasks.
- Make chapters agent-first and human-readable: explicit canon/proposal status, precise rules, stable links and structured headings for reliable retrieval, with concise introductions, useful navigation and approachable prose for human readers.
- The future illustrated manual may add chapter heroes and supporting visuals under Plans 02–03. Do not make an image the only place where a world rule is stated.

## Implemented chapter map

- framework/specs/README.md — canonical index and navigation.
- framework/specs/01_CONCEPT.md — The Compound's concept.
- framework/specs/02_WORLD_AND_SOCIETY.md — cross-cutting canonical overview and chapter guide, linking chapters 01, 03 and 04.
- framework/specs/03_PLANETARY_WORLD.md — planetary and regional natural systems.
- framework/specs/04_SOCIETY_AND_TIME.md — society, temporal travel and the Exoduses.
- framework/specs/05_ARCHITECTURE_AND_SITES.md — modularity, landscapes, geology, caves and canopy.
- framework/specs/06_TRANSPORTATION.md — railways, vehicles, movement and railway life.
- framework/specs/07_TECHNOLOGY_AND_INDUSTRY.md — energy, industry, robotics and civic works.
- framework/specs/08_PEOPLE_AND_DAILY_LIFE.md — people, personal spaces, relationships and public life.
- framework/specs/09_VISUAL_LANGUAGE.md — general visual and media guidance.
- framework/specs/10_DAILY_CLOSEUPS.md — Daily Closeups production rules; the image namespace remains 08.
- framework/specs/11_FUTURE_EXPLORATIONS.md — proposals and future concepts, explicitly non-canonical.
- framework/specs/12_STATUS.md — current project state.
- framework/specs/13_OPEN_QUESTIONS.md — unresolved and provisional decisions.
## Content map

| New chapter or group | Existing material to classify and move |
|---|---|
| 01 · Concept; 03 · Planetary World; 04 · Society and Time (navigated through group index 02) | §§1, 34 and 35 |
| 05 · Architecture and Sites | §§2–3, 5–9, 18 and 29–30 |
| 06 · Transportation | §§4.1–4.3, 15 and 32; railway-related parts of §§29.5 and 38.3 |
| 07 · Technology and Industry | §4.4, §10, relevant facility subsections of §12, industrial parts of §31, and robotics/industry rules from §§29.6, 38.5 and 38.7 |
| 08 · People and Daily Life | §§13–17, human-scale facility descriptions from §12, and settled personal/public-life rules from §§38.2, 38.4 and 38.6 |
| 09 · Visual Language | §§19–27, visual/prompt guidance from §33, and media rules in §§36.2–36.3 |
| 10 · Daily Closeups | Daily Closeups viewpoint, identity-reference, cameo, variation and prompt-construction rules from §38.8 and relevant parts of §38.4 |
| 11 · Future Explorations | §24, retaining its exploratory status |
| 12 · Project Status | Combine §§28 and 37 |
| 13 · Open Questions | §36.5 and other explicitly unresolved items |
| 00 · Specification index | Source-of-truth and media-scope rules from §§36.1 and 36.4; move the §38.9 prompt listing to the Daily Closeups prompt index |

Split mixed sections by meaning, not by arbitrary line ranges. For example, keep §29’s cave architecture together but move its spider-construction ecology into the robotics chapter. Distribute §§12 and 33 subsection by subsection where they cross domains. Move settled facts from §38 to their world-canon homes; keep production instructions in 10_DAILY_CLOSEUPS.md.

## Navigation and migration

1. Inventory headings, cross-references, image links and prompt references before moving content.
2. Create specs/00_INDEX.md and the numbered chapter documents. Preserve each rule’s meaning and status during the move.
3. Give every rule one canonical home. Replace repeated text with direct cross-links.
4. Update links in framework/README.md, prompts, references, skills and the root document index.
5. Keep the v0.7 addendum as historical provenance, not a competing source. Update only its status note to name the new canon locations.
6. Manually inspect navigation from the framework landing page through the index and chapter links.

## Completion criteria

- The new index distinguishes canon, media guidance, proposals, status and open questions.
- Every moved rule has one authoritative location and relevant links resolve.
- framework/specs/README.md is both the folder entry point and canonical index; no separate 00_INDEX.md or monolithic specification remains.
- “Daily Closeups” is the prose name; 08 remains in existing directories, prompt IDs and filenames.
- No images are embedded, no 10-* prompts are created, and no generated images are made as part of Plan 01.


## Execution record

The chapter set uses 01 · Concept, 02 · World and Society as the cross-cutting canonical overview, 03 · Planetary World and 04 · Society and Time. Chapter 02 links its related canon chapters; the substantive sequence then continues with Architecture and Sites at 05 through Open Questions at 13. Stable prompt and image namespaces such as 08 · Daily Closeups and 10 · Specs remain unchanged; their indexes link to the current chapter files. The archived addendum records provenance and points to the current canon homes. Plans 02 and 03, prompts, references, framework navigation and project skills connect to the current source.
