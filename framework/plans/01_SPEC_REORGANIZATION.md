# 01 — Spec Reorganization

↖ [Plans](00_INDEX.md) · → [Plan 02 — Image Generation for Spec](02_IMAGE_GENERATION_FOR_SPEC.md)

**Status:** Complete — executed 2026-12-08. The chapter set and navigation are in [the canonical specification index](../specs/00_INDEX.md).

## Purpose

Replace the single long framework/SPEC.md with a navigable framework/specs/ chapter set, using Stepjam’s 00_INDEX.md and numbered chapter pattern in a simplified form. Keep world canon authoritative, media guidance distinct from world facts, and links intact during migration.

## Decisions and boundaries

- framework/specs/00_INDEX.md becomes the canonical specification index.
- framework/SPEC.md remains as a short compatibility page linking to the new index; it must not duplicate canon. Update existing links to point to the new chapter and heading anchors.
- framework/README.md remains the framework landing page for the canon/media/artifact boundary and prompt workflow. It should link to the new specification index.
- Start with a flat chapter set. Do not add nested chapter folders unless the split shows a real navigation or reading problem.
- Use a two-digit prefix for reading order and meaningful, stable filenames. References should link to files and headings, not rely on section numbers in prose.
- Use linked index entries and simple ← / ↖ / → navigation where it helps reading order. Add a local contents list only to chapters long enough to benefit from one. Do not copy Stepjam-specific scripts or tooling.
- Do not illustrate spec pages during this reorganization. Image generation and later placement are deferred to Plan 02.
- Keep Spool.md as the active work queue outside framework/. It links directly to this plan and the plans index; preserve its remaining tasks.
- Make chapters agent-first and human-readable: explicit canon/proposal status, precise rules, stable links and structured headings for reliable retrieval, with concise introductions, useful navigation and approachable prose for human readers.
- The future illustrated manual may add chapter heroes and supporting visuals under Plans 02–03. Do not make an image the only place where a world rule is stated.

## Implemented chapter map

- framework/specs/00_INDEX.md — index and navigation; label entries Canon, Media rules, Proposal, Status, or Open questions.
- framework/specs/01_WORLD_AND_SOCIETY.md — chapter index for 01A–01C.
- framework/specs/01A_CONCEPT.md — the Compound's concept.
- framework/specs/01B_PLANETARY_WORLD.md — planetary and regional natural systems.
- framework/specs/01C_SOCIETY_AND_TIME.md — society, temporal travel and the Exoduses.
- framework/specs/02_ARCHITECTURE_AND_SITES.md — modularity, landscapes, geology, caves and canopy.
- framework/specs/03_TRANSPORTATION.md — railways, vehicles, movement and railway life.
- framework/specs/04_TECHNOLOGY_AND_INDUSTRY.md — energy, industry, robotics and civic works.
- framework/specs/05_PEOPLE_AND_DAILY_LIFE.md — people, personal spaces, relationships and public life.
- framework/specs/06_VISUAL_LANGUAGE.md — general visual and still-image rules.
- framework/specs/07_DAILY_CLOSEUPS.md — Daily Closeups production rules; the existing file namespace remains 08.
- framework/specs/08_FUTURE_EXPLORATIONS.md — proposals and future concepts, explicitly non-canonical.
- framework/specs/09_STATUS.md — one current project-state page.
- framework/specs/10_OPEN_QUESTIONS.md — unresolved and provisional decisions.

## Content map

| New chapter | Existing material to classify and move |
|---|---|
| 01 chapter group: 01A_CONCEPT, 01B_PLANETARY_WORLD and 01C_SOCIETY_AND_TIME | §§1, 34 and 35 |
| 02_ARCHITECTURE_AND_SITES | §§2–3, 5–9, 18 and 29–30 |
| 03_TRANSPORTATION | §§4.1–4.3, 15 and 32; railway-related parts of §§29.5 and 38.3 |
| 04_TECHNOLOGY_AND_INDUSTRY | §4.4, §10, relevant facility subsections of §12, industrial parts of §31, and robotics/industry rules from §§29.6, 38.5 and 38.7 |
| 05_PEOPLE_AND_DAILY_LIFE | §§13–17, human-scale facility descriptions from §12, and settled personal/public-life rules from §§38.2, 38.4 and 38.6 |
| 06_VISUAL_LANGUAGE | §§19–27, visual/prompt guidance from §33, and media rules in §§36.2–36.3 |
| 07_DAILY_CLOSEUPS | Daily Closeups viewpoint, identity-reference, cameo, variation and prompt-construction rules from §38.8 and relevant parts of §38.4 |
| 08_FUTURE_EXPLORATIONS | §24, retaining its exploratory status |
| 09_STATUS | Combine §§28 and 37 |
| 10_OPEN_QUESTIONS | §36.5 and other explicitly unresolved items |
| 00_INDEX | Source-of-truth and media-scope rules from §§36.1 and 36.4; move the §38.9 prompt listing to the Daily Closeups prompt index |

Split mixed sections by meaning, not by arbitrary line ranges. For example, keep §29’s cave architecture together but move its spider-construction ecology into the robotics chapter. Distribute §§12 and 33 subsection by subsection where they cross domains. Move settled facts from §38 to their world-canon homes; keep production instructions in 07_DAILY_CLOSEUPS.md.

## Navigation and migration

1. Inventory headings, cross-references, image links and prompt references before moving content.
2. Create specs/00_INDEX.md and the numbered chapter documents. Preserve each rule’s meaning and status during the move.
3. Give every rule one canonical home. Replace repeated text with direct cross-links.
4. Update links in framework/README.md, existing prompts, the Daily Closeups prompt index, references and the compatibility SPEC.md page.
5. Keep the v0.7 addendum as historical provenance, not a competing source. Update only its status note to name the new canon locations.
6. Manually inspect navigation from the framework landing page through the index and chapter links.

## Completion criteria

- The new index distinguishes canon, media guidance, proposals, status and open questions.
- Every moved rule has one authoritative location and relevant links resolve.
- The old framework/SPEC.md path still leads readers to the new index.
- “Daily Closeups” is the prose name; 08 remains in existing directories, prompt IDs and filenames.
- No images are embedded, no 10-* prompts are created, and no generated images are made as part of Plan 01.


## Execution record

The initial migration placed the canon in the chapter set above. The former monolith is a compatibility page; section-number cross-references were replaced with file and heading links. A later refinement split the original 01 chapter into the linked 01A Concept, 01B Planetary World and 01C Society and Time pages while retaining the 01 group and all later chapter numbers. Mixed railway, robotics, facility, people, visual, and Daily Closeups material was routed by subject. The archived addendum remains historical provenance with links to its new canon homes. The prompt index, relevant prompts, reference guide, framework navigation, and project skills point to the split source. At the end of Plan 01, Plans 02 and 03 remained proposed; no images or 10 · Specs prompts had yet been created.
