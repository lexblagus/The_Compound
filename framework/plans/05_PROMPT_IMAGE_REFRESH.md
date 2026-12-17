# 05 — Prompt Image Refresh

↖ [Home](../../README.md) ↖ [Framework](../README.md) ↖ [Framework plans](00_INDEX.md) ← [04 — Static Reading Website](04_READING_WEBSITE.md)

**Status:** Planned. The requested image targets are documented; batch sizes, order and membership are intentionally unassigned. No images have been generated as part of this plan.

## Purpose

Prepare the requested new variations for existing prompts across earlier prompt sets and **08 · Daily Closeups**. This plan records the exact prompt IDs and requested image serials so generation can later proceed in batches chosen by the project owner.

The targets total **82 images across 43 prompts**. Rows are grouped by prompt for traceability only; they do not define batch boundaries. The prompt files were audited against current specifications in commit `1da5c42` before this plan was written. Recheck the relevant prompt and canon before each later generation session if either has changed.

## Generation and retention rules

- Use the linked prompt as the complete image prompt and follow the Still-image generation workflow in [Framework](../README.md).
- Preserve each requested image serial exactly. Use the existing catalog convention: `<prompt-id>-<two-digit-serial>-<descriptive-scene-slug>.<original-extension>`.
- Save outputs to the linked generated-image folder. Keep every result, including unused variations. The generated tree is append-only: never erase, replace or overwrite a generated image.
- Before each generation session, confirm that the target filename is still unused. If a collision appears, preserve the existing file and resolve a new unique filename before saving.
- The existing **01-05-50** and **01-05-51** Gemini generations are explicitly out of scope and must remain untouched.
- The 08-05 image should read clearly as a compact mini-train in both exterior and interior views, not as a conventional passenger train.
- Do not promote an image to canon by generation alone. Review it against the written specification before embedding or featuring it.

## Requested targets
### 01–03 · Earlier prompt sets

| Prompt | Requested image serials | Destination catalog |
|---|---|---|
| [01-04](../prompts/01-04-the-compound-prompt.md) | 15, 16 | [generated/01-04-the-compound-prompt/](../../generated/01-04-the-compound-prompt/README.md) |
| [01-05](../prompts/01-05-the-planetary-railway-system-prompt.md) | 06, 07 | [generated/01-05-the-planetary-railway-system-prompt/](../../generated/01-05-the-planetary-railway-system-prompt/README.md) |
| [02-01](../prompts/02-01-v01-modular-transfer-hall-prompt.md) | 07, 08, 09 | [generated/02-01-v01-modular-transfer-hall-prompt/](../../generated/02-01-v01-modular-transfer-hall-prompt/README.md) |
| [02-02](../prompts/02-02-v01-modular-transfer-terminal-prompt.md) | 10, 11, 12 | [generated/02-02-v01-modular-transfer-terminal-prompt/](../../generated/02-02-v01-modular-transfer-terminal-prompt/README.md) |
| [02-03](../prompts/02-03-v01-modular-transfer-hall-prompt.md) | 12 | [generated/02-03-v01-modular-transfer-hall-prompt/](../../generated/02-03-v01-modular-transfer-hall-prompt/README.md) |
| [02-04](../prompts/02-04-v01-underground-railway-stations-prompt.md) | 04, 05 | [generated/02-04-v01-underground-railway-stations-prompt/](../../generated/02-04-v01-underground-railway-stations-prompt/README.md) |
| [03-03](../prompts/03-03-v12-the-poolrooms-prompt.md) | 12, 13, 14 | [generated/03-03-v12-the-poolrooms-prompt/](../../generated/03-03-v12-the-poolrooms-prompt/README.md) |

### 04 · World overview, rail nomads and canopy

Destination catalog: [generated/04-world-overview-rail-nomads-and-canopy/](../../generated/04-world-overview-rail-nomads-and-canopy/README.md).

| Prompt | Requested image serials |
|---|---|
| [04-01](../prompts/04-01-world-overview-prompt.md) | 05 |
| [04-02](../prompts/04-02-rail-nomads-prompt.md) | 04, 05 |
| [04-03](../prompts/04-03-rail-auto-industries-ride-prompt.md) | 05, 06 |
| [04-04](../prompts/04-04-the-canopy-prompt.md) | 04, 05 |
| [04-05](../prompts/04-05-underground-canopy-prompt.md) | 04, 05 |

### 05 · Planet, underground world and coastal cliffs

Destination catalog: [generated/05-planet-underground-world-and-coastal-cliffs/](../../generated/05-planet-underground-world-and-coastal-cliffs/README.md).

| Prompt | Requested image serials |
|---|---|
| [05-02](../prompts/05-02-the-underground-world.md) | 03 |
| [05-03-01](../prompts/05-03-01-coastal-cliff.md) | 18 |
| [05-03-02](../prompts/05-03-02-coastal-cliff.md) | 16 |
| [05-03-03](../prompts/05-03-03-coastal-cliff.md) | 23 |

### 06 · Compound atmospheric study

Destination catalog: [generated/06-the-compound-prompt/](../../generated/06-the-compound-prompt/README.md).

| Prompt | Requested image serials |
|---|---|
| [06-01](../prompts/06-01-the-compound-prompt.md) | 09 |

### 07 · Railway systems

Destination catalog: [generated/07-railway-systems/](../../generated/07-railway-systems/README.md).

| Prompt | Requested image serials |
|---|---|
| [07-01](../prompts/07-01-railway-systems.md) | 08, 09 |
| [07-02](../prompts/07-02-railway-systems-integration.md) | 04, 05 |
| [07-05](../prompts/07-05-railway-systems-integration.md) | 02, 03 |
| [07-06](../prompts/07-06-micro-freight-delivery-network.md) | 05, 06 |
| [07-07](../prompts/07-07-mini-trains-in-daily-life.md) | 05, 06 |
| [07-08](../prompts/07-08-large-carrier-mobile-home.md) | 05, 06 |

### 08 · Daily Closeups, scenes 01–08

Destination catalog: [generated/08-daily-closeups/](../../generated/08-daily-closeups/README.md).

| Prompt | Requested image serials |
|---|---|
| [08-01](../prompts/08-01-personal-style.md) | 07, 08 |
| [08-02](../prompts/08-02-home-and-relationship.md) | 07, 08 |
| [08-03](../prompts/08-03-engineering-lab.md) | 08, 09 |
| [08-04](../prompts/08-04-cave-city-downtown.md) | 07, 08 |
| [08-05](../prompts/08-05-mini-train-journey.md) | 07, 08 |
| [08-06](../prompts/08-06-shops-and-human-cafe.md) | 07, 08 |
| [08-07](../prompts/08-07-people-watching.md) | 07, 08 |
| [08-08](../prompts/08-08-cliffside-retreat.md) | 08, 09 |

### 08 · Daily Closeups, scenes 09–12

Destination catalog: [generated/08-daily-closeups/](../../generated/08-daily-closeups/README.md).

| Prompt | Requested image serials |
|---|---|
| [08-09-01](../prompts/08-09-01-morning-cave-bedroom.md) | 07, 08 |
| [08-09-02](../prompts/08-09-02-morning-train-arrival.md) | 07, 08 |
| [08-09-03](../prompts/08-09-03-morning-wardrobe-makeup-trains.md) | 07, 08 |
| [08-10-01](../prompts/08-10-01-robot-families-micro-freight.md) | 07, 08 |
| [08-10-02](../prompts/08-10-02-robot-families-human-auxiliary.md) | 07, 08 |
| [08-10-03](../prompts/08-10-03-robot-families-construction-spiders.md) | 07, 08 |
| [08-11-01](../prompts/08-11-01-shopping-sliding-shop-wagons.md) | 07, 08 |
| [08-11-02](../prompts/08-11-02-shopping-cave-labyrinth.md) | 07, 08 |
| [08-11-03](../prompts/08-11-03-shopping-social-closeup.md) | 07, 08 |
| [08-12-01](../prompts/08-12-01-auto-industry-multi-level.md) | 08, 09 |
| [08-12-02](../prompts/08-12-02-auto-industry-dam-construction.md) | 07, 08 |
| [08-12-03](../prompts/08-12-03-auto-industry-shipyard.md) | 07, 08 |

## Batch planning

**Batch assignment: open.** No batch labels, groupings, image counts per batch, dates or generation order have been assigned. Decide those when scheduling execution. Batch labels, if later added, must not change the requested image serials.

## Execution checklist

- [x] Audit all 43 listed prompts against the current canon; update conflicts, character references and casing where needed.
- [x] Check the generated-image tree for the requested target serials; none were present when this plan was prepared.
- [ ] Choose batch sizes, membership and order.
- [ ] Reconfirm prompt contents, current references and filename availability for each batch.
- [ ] Generate the 82 requested images, preserving every returned result under a unique name.
- [ ] Add each saved image to its existing folder catalog and refresh the counts and links in [Generated images](../../generated/README.md).
- [ ] Review the images against their prompts and canon; feature only suitable results, retaining all outputs.
- [ ] Confirm all 82 requested serials are accounted for and all catalog links resolve.

## Scope summary

| Prompt group | Prompts | Images |
|---|---:|---:|
| 01–03 · Earlier prompt sets | 7 | 16 |
| 04 · World overview, rail nomads and canopy | 5 | 9 |
| 05 · Planet, underground world and coastal cliffs | 4 | 4 |
| 06 · Compound atmospheric study | 1 | 1 |
| 07 · Railway systems | 6 | 12 |
| 08 · Daily Closeups, scenes 01–08 | 8 | 16 |
| 08 · Daily Closeups, scenes 09–12 | 12 | 24 |
| **Total** | **43** | **82** |
