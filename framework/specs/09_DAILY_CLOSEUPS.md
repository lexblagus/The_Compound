# 09 · Daily Closeups

↖ [Specification index](00_INDEX.md) · ← [08 · Visual Language](08_VISUAL_LANGUAGE.md) · → [10 · Future Explorations](10_FUTURE_EXPLORATIONS.md)

**Status:** Media rules

**Purpose:** Series-specific viewpoint, identity references, cameos, scene framing, and prompt construction. Label it **08 · Daily Closeups** in headings and table rows; filenames retain the `08` prefix.

**Related:** [Transportation](05_TRANSPORTATION.md) · [Technology and Industry](06_TECHNOLOGY_AND_INDUSTRY.md) · [People and Daily Life](07_PEOPLE_AND_DAILY_LIFE.md) · [Visual Language](08_VISUAL_LANGUAGE.md)

## Daily Closeups: scope and visual register

![From an inhabitant’s eye level, a quiet bedroom opens into a vast engineered cave with a private railway platform.](../../generated/10-specs/10-07-01-bedroom-cave-pov.png)

*A familiar morning interior can coexist with monumental cave infrastructure while keeping the view private.*

Daily Closeups documents the owner's life as an inhabitant of this world. Its visual rule is **everyday extraordinary**: ordinary domestic, social and working activities are framed by monumental geology, infrastructure, railways, waterfalls, caves and autonomous industry. A room should not read as generic coziness when its intimate foreground can coexist with a giant fjord, jungle, cave, cascade, power plant, shipyard or active construction site.

### Everyday extraordinary and visual register

The Compound is recognizable through the collision of ordinary life with infrastructure that would be monumental anywhere else. Pair intimate human activity with an extraordinary context when appropriate: a bedroom opening onto a giant cave or tropical fjord, a workshop beside a waterfall and power plant, a person reading beside a rain-filled cliff while a construction spider works outside, or a small shop framing a city-scale structure.

The preferred register is believable documentary photography rather than a polished architectural render or generic science-fiction concept image. Use real materials, physical scale, motivated light, atmospheric depth, maintenance, wear and evidence of use. Monumental geology, brutalist or Roman-like infrastructure, jungle, water, railways, platforms, suspended passages, robots and domestic objects can coexist as mundane parts of life.

---

## Viewpoint, identity, and public cameos

Use one visual mode deliberately for each prompt:

- **Direct POV:** the camera is the owner's viewpoint; hands, arms, clothing, shoes, belongings or an object in use may appear. Do not reveal the face accidentally.
- **Protagonist observed externally:** a candid third-person view shows the owner in the world. Use personal appearance references only for broad identity continuity, never to copy a pose, outfit or background.
- **Shared moment:** the owner and another person, especially Yasmin, appear in a natural interaction. Favor relationship and activity over posed portraiture.

The camera should remain at human scale unless a wider industrial context is necessary. Even wide views need human routes, tools, doors, platforms or gestures to anchor scale.

![From a workbench, tools and a half-finished project share a view with a mountain waterfall feeding a turbine hall.](../../generated/10-specs/10-07-02-workshop-waterfall-pov.png)

*An ordinary task is framed by a functioning hydroelectric cascade and the mountain that contains it.*

### Identity pinning and reference use

The owner is red-haired. Do not substitute a generic male body, a recurring dark-haired Asian man or an unrelated face for him. When the owner is visible—even only through hands, forearms, hair, a reflection, shoes or a partial silhouette—use the designated personal appearance references as identity anchors and adapt clothing, pose and lighting to the scene. Direct POV normally belongs to the owner unless a prompt explicitly names another viewpoint; do not invent a different protagonist because the face is outside frame.

Yasmin is a pinned recurring person. When she appears, use her designated personal references for broad identity continuity and keep her a natural participant in the activity, not a repeated stock character or posed couple. The personal references guide identity only: never copy their original pose, outfit, background, lighting or composition. For an environment-only image, an anonymous crowd or a Direct POV with no visible body cue, references are not required. For any named or recurring person who is visible, they are strongly preferred and should be attached or otherwise made available in the generation session; a filename mentioned in a prompt is not itself an image reference.

In an open public space with several people, add a discreet recurring-character cameo when the composition allows it: the owner, Yasmin or both should appear naturally somewhere in the crowd, beside a wagon, crossing a concourse or absorbed in an ordinary task. They are hidden participants, not the focal subject, posed couple or identity portrait. In Direct POV, the owner remains the camera and must not be duplicated as a second body; use Yasmin as the discreet cameo or omit the cameo only when the scene is too intimate, private, remote or operational for it to make sense. In third-person public views, either person or both may be tucked into the background.

---

## Prompt construction and source boundaries

Daily Closeups prompts are derived artifacts. Each prompt must be independently usable and identify the visual mode, human activity, monumental context, key infrastructure, relevant robot types, scale cues, light and material logic, and anti-anthropomorphism constraints. When rails are visible, the prompt should include a compact scene-specific clause for continuous paired rails, consistent gauge, supported track bed, explicit turnouts or grade separation, and physically connected platforms or docking interfaces. The detailed reusable railway rules remain in [Railway](05_TRANSPORTATION.md#railway) rather than being copied wholesale into every prompt.

Each prompt is designed for three downstream variations or continuations: preserve the core geography, canon and recurring identity while changing a bounded element such as weather, light, task, route, object or construction phase. Avoid generic cyberpunk neon, sterile showrooms, fantasy megastructures without engineering logic, robots with faces or eyes, pet-like machines, tokenized multicultural crowds, readable fake signage, copied reference compositions and promotional poses.

Personal appearance references are identity guidance only. Environmental references are architectural, landscape, material, circulation or robotics guidance only. This chapter is the canonical source for Daily Closeups production rules. The [archived addendum](../archive/SPEC-v0.7-series-08-addendum.md) is retained for provenance, not as a second source of truth.

For generation, attach the personal references whenever the owner or Yasmin is visibly depicted; use no personal reference for a purely environmental frame or an anonymous crowd. Prompt files must state the intended viewpoint and identity anchor explicitly. Include one or two Daily Closeups scenes that establish the world beyond the gigantic cave: surface fjords, suspended rail over open valleys, a cave mouth looking toward ocean or distant horizon, or another external landscape consistent with the planetary and railway rules. These scenes must remain part of the same Compound world rather than becoming generic travel photography.

![From a sheltered ledge, a supported railway crosses a misty fjord while rain moves over open water and distant cliffs.](../../generated/10-specs/10-07-03-fjord-railway-rain-pov.png)

*Daily Closeups sometimes leave the gigantic cave and place an ordinary pause in the exposed planetary landscape.*
