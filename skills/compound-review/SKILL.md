---
name: compound-review
description: Review The Compound's world canon, narrative continuity, image prompts, visual references, plans, and generated assets. Read-only.
---

# Review The Compound's canon and visual artifacts

Review the requested scope without editing files or generating images.

## Source order

1. Start at the canonical [specification index](../../framework/specs/README.md). Follow its labels to the relevant canon chapter or derived media rules.
2. Prompts and media rules derive from canon; they may emphasize it but must not silently add world facts.
3. Plans are proposals until their status changes and the user starts them. See [the plan index](../../framework/plans/00_INDEX.md).
4. The [archived Series 08 addendum](../../framework/archive/SPEC-v0.7-series-08-addendum.md) is provenance, not a second source of truth.
5. Generated images are artifacts, not canon. Follow [reference boundaries](../../framework/references/README.md).

Identify conflicts with a new user instruction rather than silently deciding canon.

## Review procedure

1. Inspect working-tree status and diffs; preserve unrelated work.
2. Read the requested files, relevant canon sections, prompt index and siblings, and named references.
3. Classify each issue as a canon conflict, omission, ambiguity, visual-model artifact, or optional refinement. Verify suspected conflicts against their source passages; do not infer rules from an image or unapproved proposal.
4. Report in severity order with exact file/section or prompt ID, evidence, impact, and recommended fix. State when there are no material findings and list unresolved decisions.
5. Make no changes unless the user separately requests edits.

## Scene checks

Use only checks relevant to the scene.

- **Viewpoint and identity:** Direct POV ordinarily shows the world from my perspective; I am red-haired. Personal references guide identity; environmental references guide architecture, landscape, materials, circulation, or robotics. Use the assigned mapping in `framework/references/README.md`: the `me-##` set depicts me and the `her-##` set depicts her. Attach the relevant images whenever either is visible; references guide identity only. In a public, open scene with several people, a discreet cameo of me, her, or both may fit when viewpoint and composition allow.
- **Robots:** No androids, people-shaped robots, expressive faces, or eyes; use sensors. Animal-like morphology needs a utilitarian purpose. Distinguish micro-freight service robots from the 0.5 m rail pod, square human auxiliaries, construction spiders, and fixed machinery.
- **Railways:** Check vehicle class and context. Require continuous paired rails and consistent gauge. Conventional track needs sleepers or a clear supported bed; public populated areas usually use flush, walkable tram-like track. Same-level merges need plausible turnouts; grade-separated lines need visible separation and support. Platforms, docks, and grade transitions must physically connect. Treat imperfect image rendering separately from contradictory written directions.
- **People and industry:** Clothing should suit activity and range from practical to elegant when context supports it. “Auto industry” means autonomous production of useful transport and machines, not default conventional cars.
- **08 · Daily Closeups:** Use “Daily Closeups” in ordinary prose; use the number-first label in headings and table rows, and retain 08 in filenames. The personal Compound can be contiguous, distributed, or both. Private bathing/wardrobe wagons stay inside the closed bedroom platform. The long mini-train journey and cliffside retreat are surface-oriented.

Report only what the reviewed material supports. Recommend shared-spec edits for missing general rules and scene-specific prompt guidance for details needed by one standalone prompt.
