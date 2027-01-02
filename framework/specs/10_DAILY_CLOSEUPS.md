# 10 · Daily Closeups

↖ [Home](../../README.md) ↖ [Framework](../README.md) ↖ [Specification](README.md) ← [09 · Visual Language](09_VISUAL_LANGUAGE.md) → [11 · Future Explorations](11_FUTURE_EXPLORATIONS.md)

**Status:** Media rules

**Purpose:** Series-specific viewpoint, identity references, cameos, scene framing, and prompt construction. Label it **08 · Daily Closeups** in headings and table rows; filenames retain the `08` prefix.

**Related:** [Transportation](06_TRANSPORTATION.md), [Technology and Industry](07_TECHNOLOGY_AND_INDUSTRY.md), [People and Daily Life](08_PEOPLE_AND_DAILY_LIFE.md), [Visual Language](09_VISUAL_LANGUAGE.md), [People visual references](../references/people.md)

## Daily Closeups: scope and visual register

![From the bed, a warm bedside light frames a private cave platform and track.](../../generated/10-specs/10-07-01-03-bedroom-cave-pov.png)

*From my pillow, I see the empty platform and the rails leading into the cave.*

Daily Closeups documents my life as an inhabitant of this world. Its visual rule is **everyday extraordinary**: ordinary domestic, social and working activities are framed by monumental geology, infrastructure, railways, waterfalls, caves and autonomous industry. A room should not read as generic coziness when its intimate foreground can coexist with a giant fjord, jungle, cave, cascade, power plant, shipyard or active construction site.

### Everyday extraordinary and visual register

The Compound is recognizable through the collision of ordinary life with infrastructure that would be monumental anywhere else. Pair intimate human activity with an extraordinary context when appropriate: a bedroom opening onto a giant cave or tropical fjord, a workshop beside a waterfall and power plant, a person reading beside a rain-filled cliff while a construction spider works outside, or a small shop framing a city-scale structure.

The preferred register is believable documentary photography rather than a polished architectural render or generic science-fiction concept image. Use real materials, physical scale, motivated light, atmospheric depth, maintenance, wear and evidence of use. Monumental geology, brutalist or Roman-like infrastructure, jungle, water, railways, platforms, suspended passages, robots and domestic objects can coexist as mundane parts of life.

---

## Viewpoint, identity, and public cameos

Use one visual mode deliberately for each prompt:

- **Direct POV:** the camera is my viewpoint; hands, arms, clothing, shoes, belongings or an object in use may appear. Do not reveal my face accidentally.
- **Protagonist observed externally:** a candid third-person view shows me in the world. Use personal appearance references only for broad identity continuity, never to copy a pose, outfit or background.
- **Shared moment:** I share a natural interaction with another person, especially her. Favor relationship and activity over posed portraiture.

The camera should remain at human scale unless a wider industrial context is necessary. Even wide views need human routes, tools, doors, platforms or gestures to anchor scale.

![A red-haired woman adjusts a brass test instrument at a workbench overlooking a waterfall, intake and turbine hall.](../../generated/10-specs/10-07-02-02-workshop-waterfall-pov.png)

*At the workbench, I turn the instrument toward the light while water runs through the plant beyond.*

![A workbench with a notebook and tools looks onto a mountain waterfall and pressure pipes.](../../generated/10-specs/10-07-02-03-workshop-waterfall-pov.png)

*From the bench, a direct viewpoint puts the open notebook and tools in the foreground.*

### Identity pinning and reference use

I have deep dark-brown eyes and cherry-red hair with deep burgundy shadows and rose-red highlights, matching my current personal face reference. Do not substitute an unrelated generic body, a recurring dark-haired Asian man or an unrelated face for me. Whenever I am visible—even through hands, forearms, hair, a reflection, shoes or a partial silhouette—use my designated personal appearance references from the [visual-reference catalog](../references/people.md#personal-appearance-references) as identity anchors and adapt clothing, pose and lighting to the scene. Direct POV normally uses my perspective unless a prompt explicitly names another viewpoint; do not invent a different protagonist because my face is outside the frame.

She is my pinned recurring partner. When she appears, attach her designated personal references from the [visual-reference catalog](../references/people.md#her) for broad identity continuity and keep her a natural participant in the activity, not a repeated stock character or posed couple. Personal references guide identity only: never copy original poses, outfits, backgrounds, lighting or compositions. For an environment-only image, anonymous crowd or Direct POV with no visible body cue, references are not required. For any recurring person who is visible, references are strongly preferred and should be attached or otherwise available in the generation session; mentioning a filename in a prompt is not the same as supplying the image. Refer to me in first person and to her with pronouns; never use our personal names.

In an open public space with several people, include a discreet cameo of me, her, or both of us when composition allows. We should be incidental participants in the crowd, beside a wagon, crossing a concourse or absorbed in an ordinary task—not the focal subject, posed couple or identity portrait. In Direct POV, I remain behind the camera and must not be duplicated as a second body; use her for the discreet cameo or omit it only when the scene is too intimate, private, remote or operational for a cameo to make sense. In third-person public views, either of us may appear in the background.

---

## Prompt construction and source boundaries

Daily Closeups prompts are derived artifacts. Each prompt must be independently usable and identify the visual mode, human activity, monumental context, key infrastructure, relevant robot types, scale cues, light and material logic, and anti-anthropomorphism constraints. When rails are visible, the prompt should include a compact scene-specific clause for continuous paired rails, consistent gauge, supported track bed, explicit turnouts or grade separation, and physically connected platforms or docking interfaces. The detailed reusable railway rules remain in [Railway](06_TRANSPORTATION.md#railway) rather than being copied wholesale into every prompt.

Each prompt is designed for three downstream variations or continuations: preserve the core geography, canon and recurring identity while changing a bounded element such as weather, light, task, route, object or construction phase. Avoid generic cyberpunk neon, sterile showrooms, fantasy megastructures without engineering logic, robots with faces or eyes, pet-like machines, tokenized multicultural crowds, readable fake signage, copied reference compositions and promotional poses.

Personal appearance references are identity guidance only. Environmental references are architectural, landscape, material, circulation or robotics guidance only. This chapter is the canonical source for Daily Closeups production rules.

For generation, attach my appearance references from the [visual-reference catalog](../references/people.md#personal-appearance-references) whenever I am visibly depicted, and her references from the [her section](../references/people.md#her) whenever she is visible; use no personal reference for a purely environmental frame or an anonymous crowd. Prompt files must state the intended viewpoint and identity anchor explicitly. Include one or two Daily Closeups scenes that establish the world beyond the gigantic cave: surface fjords, suspended rail over open valleys, a cave mouth looking toward ocean or distant horizon, or another external landscape consistent with the planetary and railway rules. These scenes must remain part of the same Compound world rather than becoming generic travel photography.

Retain every generated result, including unused variations, under a unique filename. Never delete, replace or overwrite an existing image in `generated/`; see the [generated-image retention rule](../../generated/README.md).

![Two women in rain gear keep a map and two mugs steady under a shelter overlooking a railway bridge across a rain-swept fjord.](../../generated/10-specs/10-07-03-02-fjord-railway-rain-pov.png)

*We steady a map and two mugs under the shelter. The fjord railway carries on across the rain.*

![A bench beneath a rain shelter overlooks a supported railway bridge crossing a misty fjord.](../../generated/10-specs/10-07-03-03-fjord-railway-rain-pov.png)

*From under the shelter, a direct viewpoint follows the rail bridge into the rain.*
