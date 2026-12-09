# 03 — Image Catalogs for Generated and Reference Assets

↖ [Plans](00_INDEX.md) → [Framework home](../README.md) · [Plan 02 — Image Generation for Spec](02_IMAGE_GENERATION_FOR_SPEC.md)

**Status:** Proposed; not started. This plan covers catalog documentation only; it does not create, move, rename or generate images.

## Purpose

Give the existing visual library a human-friendly gallery, inspired by Global Megacity Panorama’s prompt-grouped thumbnail tables. A reader should be able to browse the generated folder by subject, see the images without opening files one by one, and understand what each image depicts. Give the reference library the same visual treatment while retaining its identity and usage boundaries. The catalogs are also the navigation layer for the future planetary encyclopedia/world manual: humans can browse the visual story, while agents can follow stable IDs, filenames, relative links and concise metadata.

This is a separate workstream from reorganizing the specification and generating its new image series. It can catalog current assets independently, then include series 10 when those images exist.

## Proposed catalog locations

- **generated/README.md** — one landing index for all image-bearing folders, grouped by existing series/topic and linked to their catalogs.
- **generated/[image-folder]/README.md** — one Markdown catalog in each image-bearing folder. For a parent that has both images and child folders, catalog only its direct images and link to each child catalog so nothing appears twice.
- **framework/references/README.md** — convert the current text inventory into a visual reference catalog while preserving the written use boundaries.

Use one root index, not parallel README and 00_INDEX files for generated/. README.md is the natural folder landing page. Each catalog uses relative links so the collection remains portable.

## Catalog layout

- Group entries by prompt, scene or subject ID, in natural numeric order. Do not flatten the whole library into one giant table. Use “Daily Closeups” in prose and retain 08 only as its file-series identifier.
- Use compact Markdown tables with a few thumbnail columns per row. Each thumbnail links to the full image and is accompanied by its stable filename and a short scene or purpose caption.
- Include raster images and vector infographics, including PNG, JPEG and SVG files; add other image formats found during inventory.
- Keep every existing variation. Mark an image as selected, alternate or reference only when the project record supports that label; otherwise show it neutrally.
- Where a Specs-series image is used in a chapter, record its role when known: chapter hero, subsection illustration or sequence image. Keep that role as metadata; do not infer it from filename position.
- Derive descriptions from the prompt, filename or known project notes. Do not invent scene facts to fill a caption.
- Keep catalogs scannable on a narrow window. Avoid the Panorama page’s very wide nine-column layout where it makes this library hard to read; prefer a compact three- or four-image grid, broken into prompt groups.

## Provenance and reference boundaries

Inventory file origins before writing captions. In particular, do not assume every item under generated/99-etc is generated: that area includes an incoming subfolder and may contain collected visual references. Label known generated outputs, personal references, external inspiration and infographics accurately; leave unclear provenance explicitly unclassified until it can be resolved.

In framework/references/README.md:

- Keep personal appearance references separate from environmental and robotics references.
- Show the personal files by neutral stable number until the owner/Yasmin mapping has been confirmed; do not assign identities from filenames alone.
- For each environmental reference, show a thumbnail, filename, intended guidance and the existing “do not copy” boundary.
- Preserve the distinction between identity guidance and architecture, landscape, circulation or robotics guidance.

Catalogs are navigation and discovery aids, not a new source of canon. They do not change which images are authoritative, selected or merely exploratory.

## Relationship to the Specs image series

Plan 02’s future outputs under generated/10-specs/ belong in the generated root index and their folder catalog after they exist. The spec chapters may link to those images, but the catalog remains the central browseable inventory. Do not duplicate large galleries in the specifications themselves.

## Future execution phases

- [ ] Inventory all image-bearing folders, nested folders and supported formats; classify provenance before labeling content.
- [ ] Settle the shared catalog row format, image width and caption fields using one representative folder.
- [ ] Create generated/README.md with links grouped by series and topic.
- [ ] Add a README.md catalog to every image-bearing directory, including nested directories; ensure parent catalogs do not duplicate child assets.
- [ ] Update framework/references/README.md with separate visual catalogs for personal and environmental references.
- [ ] Link the generated and reference catalogs from the framework navigation where useful.
- [ ] Add future Specs series outputs to the catalog as they are generated and selected.
- [ ] Review every thumbnail and local link, verify captions against the prompt or known source, and confirm no image was moved or renamed.

## Completion criteria

- Every image-bearing directory has a local Markdown catalog, and generated/README.md links to all of them.
- The root catalog makes the library navigable by existing series/topic and clearly distinguishes generated outputs from collected reference material.
- Each catalog groups images by prompt or subject, shows linked previews and stable filenames, and remains readable without scrolling through one unstructured list.
- framework/references/README.md displays its actual reference images while preserving privacy, identity uncertainty and use boundaries.
- Existing files and their paths are unchanged; catalogs add no new visual canon.
