---
name: compound-image-catalog
description: Maintain browseable Markdown catalogs for The Compound's generated images and references while preserving filenames, provenance, and source boundaries.
---

# Maintain image catalogs

Use for cataloging existing generated or reference images. This skill changes documentation only: do not generate, edit, move, rename, or delete image assets.

## Read and inventory

1. Read [Plan 03 — Image Catalogs](../../framework/plans/03_GENERATED_IMAGE_CATALOGS.md) and its status. It is proposed until started; follow the user's requested scope.
2. Inspect working-tree status and inventory actual image-bearing folders, nested folders, and supported formats.
3. Read relevant prompts, metadata, project notes and [reference boundaries](../../framework/references/README.md). A filename alone does not prove content, provenance, selection, or identity.

## Catalog rules

- Use `generated/README.md` as the landing index and a local `README.md` in each image-bearing folder, following Plan 03. Use portable relative links.
- Group by stable prompt/subject ID in natural numeric order. In headings and table rows, write **08 · Daily Closeups** and **10 · Specs** with the number first. Use “Daily Closeups” in ordinary prose; retain 08 in filenames.
- Use one scrollable preview row per subject, scene or reference family. Author a single-row HTML table with `class="image-preview-row"` and `dir="rtl"`, and set `dir="ltr"` on each cell. Write numbered variations in descending order so the first, highest variation opens at the right edge. Keep editorial order for mixed and unnumbered sets. Link each scaled preview to the original and retain useful alt text, the filename, a short factual caption and the recorded status.
- Include all in-scope variations and relevant raster/vector formats, including PNG, JPEG and SVG when present.
- Ground captions and provenance labels in prompts, metadata or reliable project notes. Mark selected/alternate/generated/reference only when supported; otherwise leave neutral or unknown.
- Separate personal appearance references from environmental, architecture, landscape, circulation and robotics references. The current identity mapping is documented in `framework/references/README.md`; retain stable filenames and preserve each reference’s intended guidance and “do not copy” boundary.
- Keep `generated/` append-only. Never delete, replace or overwrite a generated image; include unused generated variations in the relevant catalog under unique filenames.
- Treat catalogs as navigation, not canon; do not infer world facts or authority from an image.
- Check `generated/99-etc/incoming` individually for provenance.

## Procedure

1. Compare file inventory against existing catalogs. Separate direct images from child folders to avoid duplicates.
2. Classify provenance from evidence and leave uncertain origin unclassified.
3. Update only requested catalog files; keep asset paths and names unchanged.
4. Verify every changed link, caption, and in-scope image against the source. Ensure each image appears once.

For partial work, state its scope. Preserve unresolved identity or provenance when it is not needed; ask only when the requested labels depend on it. Do not generate images or commit unless separately requested.
