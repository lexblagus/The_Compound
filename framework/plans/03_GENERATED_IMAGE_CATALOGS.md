# 03 — Image Catalogs for Generated and Reference Assets

↖ [Home](../../README.md) ↖ [Framework](../README.md) ↖ [Framework plans](00_INDEX.md) ← [02 — Image Generation for Spec](02_IMAGE_GENERATION_FOR_SPEC.md)

**Status:** Complete; catalog work executed 2026-12-08 and extended through 2026-12-14. The current library contains 531 generated images across 23 image-bearing folders and 19 visual references (18 personal identity/body sheets and 1 coastal-cliff environment reference).

## Purpose

Give the existing visual library a human-friendly gallery, inspired by Global Megacity Panorama’s prompt-grouped thumbnail tables. A reader should be able to browse the generated folder by subject, see the images without opening files one by one, and understand what each image depicts. Give the reference library the same visual treatment while retaining its identity and usage boundaries. The catalogs are also the navigation layer for the future planetary encyclopedia/world manual: humans can browse the visual story, while agents can follow stable IDs, filenames, relative links and concise metadata.

This workstream catalogs the current visual library separately from specification reorganization and image generation. The Specs series is now included in the same root index and its local folder catalog.

## Catalog locations

- **generated/README.md** — one landing index for all image-bearing folders, grouped by existing series/topic and linked to their catalogs.
- **generated/[image-folder]/README.md** — one Markdown catalog in each image-bearing folder. For a parent that has both images and child folders, catalog only its direct images and link to each child catalog so nothing appears twice.
- **framework/references/README.md** — convert the current text inventory into a visual reference catalog while preserving the written use boundaries.

Use one root index, not parallel README and 00_INDEX files for generated/. README.md is the natural folder landing page. Each catalog uses relative links so the collection remains portable.

## Catalog layout

[Plan 10](10_SPECS_IMAGE_VARIATIONS.md#project-wide-image-previews) supersedes the thumbnail grid convention below.

- Group entries by prompt, scene or subject ID, in natural numeric order. Do not flatten the whole library into one giant table. In headings and table rows, write series labels with the number first: **08 · Daily Closeups** and **10 · Specs**. Use “Daily Closeups” in ordinary prose; retain 08 in filenames.
- Use compact Markdown tables with a few thumbnail columns per row. Each thumbnail links to the full image and is accompanied by its stable filename and a short scene or purpose caption.
- Include raster images and vector infographics, including PNG, JPEG and SVG files; add other image formats found during inventory.
- Keep every existing variation. Mark an image as selected, alternate or reference only when the project record supports that label; otherwise show it neutrally.
- Where a Specs-series image is used in a chapter, record its role when known: chapter hero, subsection illustration or sequence image. Keep that role as metadata; do not infer it from filename position.
- Derive descriptions from the prompt, filename or known project notes. Do not invent scene facts to fill a caption.
- Keep catalogs scannable on a narrow window. Avoid the Panorama page’s very wide nine-column layout where it makes this library hard to read; prefer a compact three- or four-image grid, broken into prompt groups.

## Provenance and reference boundaries

Inventory file origins before writing captions. The mixed, numbered and descriptively named images under generated/99-etc have no reliable provenance in available project records, so the catalog leaves them explicitly unclassified. The nested incoming directory currently contains no image files. Label known generated outputs, personal references, external inspiration and infographics accurately; leave unclear provenance unclassified until it can be resolved.

In framework/references/README.md:

- Keep personal appearance references separate from environmental and robotics references.
- Show the personal files by neutral stable number until the identities represented by the personal references have been confirmed; do not assign identities from filenames alone.
- For each environmental reference, show a thumbnail, filename, intended guidance and the existing “do not copy” boundary.
- Preserve the distinction between identity guidance and architecture, landscape, circulation or robotics guidance.

Catalogs are navigation and discovery aids, not a new source of canon. They do not change which images are authoritative, selected or merely exploratory.

## Relationship to 10 · Specs

The 52 Plan 02 illustrations under generated/10-specs/ are included in both the generated root index and their folder catalog, and the relevant chapters link to the selected images. The catalog remains the central browseable inventory; the chapter pages use only contextual illustrations rather than duplicating the full gallery.

## Execution checklist

- [x] Inventory image-bearing folders, nested folders and file formats; label known provenance and leave unclear items explicitly unclassified.
- [x] Settle the shared catalog grid, preview width, filename and caption pattern using representative folders.
- [x] Create generated/README.md with links grouped by series and topic.
- [x] Add a README.md catalog to all 23 image-bearing directories, listing direct files only; the nested incoming folder has no images and needs no catalog.
- [x] Update framework/references/README.md with separate personal and environmental reference galleries and their use boundaries.
- [x] Link generated, reference and prompt navigation from the framework indexes.
- [x] Include all 52 illustrations from 10 · Specs in the generated root and local catalog.
- [x] Check all 529 previews and local links against the files on disk; confirm existing images were not moved or renamed.

## Execution record

- Created one root index and 20 per-folder catalogs at initial completion, covering 481 images in PNG, JPEG/JPG and SVG formats.
- Extended the index with a 21st folder catalog and the canonical master hero image, bringing the library total to 482 images.
- The current visual-reference catalog contains eighteen personal identity/body sheets and one coastal-cliff environmental reference with a scene-specific do-not-copy boundary. No separate robotics-reference set is maintained.
- Kept all 179 images in generated/99-etc explicitly unclassified because project records do not establish their origin; its `incoming/` subfolder currently contains no images. Listed the supplementary PDF separately.
- Checked that each image-bearing folder has one preview per direct image, all root catalog links resolve, and all checked local links exist.
- The catalog update did not edit, move or rename existing image files.
- Added the 11 · Rail Nomad Gatherings and 12 · Spider-Suspended Canopy collections, each with three new generated images, prompt-linked catalogs, prompt index entries, and Future Explorations links. The six generation originals remain in the local generated-image archive.
- Added four variations to 11 · Rail Nomad Gatherings (two side-by-side mini-train arrivals and two wider dress-led saloon views) and two cantilever-like railway variations to 12 · Spider-Suspended Canopy; updated prompts, section galleries, catalogs and counts.
- Added two fjord-side rendezvous variations and four cave-canopy variations (two platform-network views and two spider-maintenance scenes); updated prompt outputs, lightbox galleries, catalogs and counts.

## Completion criteria

- Every image-bearing directory has a local Markdown catalog, and generated/README.md links to all of them.
- The root catalog makes the library navigable by existing series/topic and clearly distinguishes generated outputs from collected reference material.
- Each catalog groups images by prompt or subject, shows linked previews and stable filenames, and remains readable without scrolling through one unstructured list.
- framework/references/README.md displays its actual reference images while preserving privacy, identity uncertainty and use boundaries.
- Existing files and their paths are unchanged; catalogs add no new visual canon.
