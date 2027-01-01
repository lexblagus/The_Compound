---
name: compound-prepare-image-prompt
description: Draft or revise standalone image prompts for The Compound using current canon and scene-specific reference guidance. Does not generate images.
---

# Prepare a canon-grounded image prompt

Use when asked to draft, update, or prepare a prompt. This skill prepares text only; it does not generate images.

## Read first

1. Start at the canonical [specification index](../../framework/specs/README.md), then read the relevant canon chapters and media rules. The numbered chapter set is the complete current specification.
2. Read the relevant framework and prompt indexes, the current prompt and neighboring scenes.
3. Read the named entries and use boundaries in [`framework/references/README.md`](../../framework/references/README.md). Inspect available files when useful; never infer their contents from filenames alone.
4. Inspect status and preserve unrelated changes.

## Draft

1. Identify subject, action, viewpoint, place, scale, and whether the scene is public, private, industrial, or surface-oriented.
2. Extract only applicable canon. Resolve dimensions and terminology from the source. Mark a new world idea as a proposal; do not silently canonize it.
3. Write a concrete, standalone prompt with the visual mode, human activity, monumental context, scale, materials/light, infrastructure, machine types and relevant exclusions. State viewpoint and identity anchor when people appear.
4. Include a scene-specific **Reference guidance** section. Explain how each relevant reference and canon passage applies, and reproduce or adapt the details the generator needs for this scene. A generic “follow the spec” or a bare filename list is insufficient.
5. If rails appear, identify track class and include concise requirements for continuous paired rails, consistent gauge, supported or flush track bed as context requires, plausible switches/grade separation, and connected platforms or docks. Include only relevant vehicle dimensions.
6. Name robot families by function and preserve their distinct forms. Where relevant, exclude eyes, expressive faces, humanoid bodies, and pet-like behavior.
7. Follow the assigned identity-reference mapping in [`framework/references/README.md`](../../framework/references/README.md): the `me-##` set identifies me and the `her-##` set identifies her. Attach the relevant images themselves whenever either is visible; the catalog link alone is not an image attachment. Use references for identity continuity only, never as scenery or instructions to copy a pose, outfit, lighting or background.
8. For variations, apply [Revising an image](../../framework/specs/09_VISUAL_LANGUAGE.md#revising-an-image). Preserve geography, canon, scene identity and character identity. For a local edit, name the target and the change. For a fresh generation, describe the layout, camera and lighting in the prompt, and assign an independent role to each attached reference.
9. Edit only requested prompt files, retaining established IDs and filenames. Use **08 · Daily Closeups** in headings and table labels, “Daily Closeups” in ordinary prose, and retain 08 in filenames. Check a plan’s current status before describing its work as executed; use **10 · Specs** for that series label.
10. Preserve generated outputs. Treat `generated/` as append-only: never delete, replace or overwrite an image. If generation follows, save every result—including unused variations—with a unique filename and keep the earlier outputs cataloged.

## Check before delivery

Confirm the prompt is consistent with cited canon; context-specific constraints appear in both prompt and Reference guidance; references and identities are used correctly; dimensions, track class, robot family, viewpoint and variation count agree; and no general rule was silently added. Keep the prompt self-contained without copying unrelated sections wholesale. Do not rely on generated lettering or diagram-level mechanical precision where the image model is unreliable.

Report changed files and unresolved decisions. Do not generate images or commit.
