# The Compound

![The Compound’s canonical master hero: rainforest and domestic terraces lead through the mountain-integrated habitat to workshops, railways, waterfalls and deep caves.](generated/00-master-hero/the-compound-canonical-master-hero.png)

**An illustrated planetary encyclopedia and world manual for a habitable world shaped by one monumental, mountain-integrated Compound.**

The Compound is an ongoing speculative worldbuilding project. It follows daily life and large systems in the same continuous setting: intimate rooms, libraries, workshops, autonomous machines, railways, waterfalls, natural caves and the wider planet beyond the mountain. The long-term form is a digital world manual with the clarity of an encyclopedia and the visual storytelling of a graphic novel.

## Start with the world

- [**Framework overview**](framework/README.md) — how the documentation, visual rules and production workflow fit together.
- [Canonical specification](framework/specs/README.md) — the source of truth for the world, its people, places and systems.

## Browse images and prompts

- [**Generated images**](generated/README.md) — the folder index for the image collections and Specs illustrations.
- [Image prompt index](framework/prompts/README.md) — prompts derived from the canon.
- [Visual references](framework/references/README.md) — personal identity references and separate environmental guidance.

## Project navigation

- [**Plans**](framework/plans/00_INDEX.md) — the documentation and illustration work, with execution status.
- [**Project skills**](skills/README.md) — agent-compatible procedures for reviewing canon, preparing prompts and maintaining image catalogs.
- [Spool](Spool.md) — ideas and work to return to.

## Local reading site

Build and preview the static website from the repository root:

```sh
npm ci
npm run site:build
npm run site:preview
```

Then open [http://127.0.0.1:4173/](http://127.0.0.1:4173/). The build creates `web/public/` from all tracked Markdown documents and static assets; serve or publish that directory as the site root. The preview server listens on this computer only.

## Full index

Every repository document is linked below, nested to match its folder structure.

- .agents/
  - skills/
    - compound-image-catalog/
      - [SKILL](.agents/skills/compound-image-catalog/SKILL.md)
    - compound-prepare-image-prompt/
      - [SKILL](.agents/skills/compound-prepare-image-prompt/SKILL.md)
    - compound-review/
      - [SKILL](.agents/skills/compound-review/SKILL.md)
- .claude/
  - commands/
    - [Skill: /compound-image-catalog](.claude/commands/compound-image-catalog.md)
    - [Skill: /compound-prepare-image-prompt](.claude/commands/compound-prepare-image-prompt.md)
    - [Skill: /compound-review](.claude/commands/compound-review.md)
- framework/
  - archive/
    - [Framework archive](framework/archive/README.md)
    - [The Compound — SPEC v0.7 Series 08 addendum](framework/archive/SPEC-v0.7-series-08-addendum.md)
  - plans/
    - [Framework plans](framework/plans/00_INDEX.md)
    - [01 — Spec Reorganization](framework/plans/01_SPEC_REORGANIZATION.md)
    - [02 — Image Generation for Spec](framework/plans/02_IMAGE_GENERATION_FOR_SPEC.md)
    - [03 — Image Catalogs for Generated and Reference Assets](framework/plans/03_GENERATED_IMAGE_CATALOGS.md)
    - [04 — Static Reading Website](framework/plans/04_READING_WEBSITE.md)
  - prompts/
    - [01-01 — The Compound](framework/prompts/01-01-the-compound-prompt.md)
    - [01-02 — The Compound](framework/prompts/01-02-the-compound-prompt.md)
    - [01-03 — The Compound](framework/prompts/01-03-the-compound-prompt.md)
    - [01-04 — The Compound](framework/prompts/01-04-the-compound-prompt.md)
    - [01-05 — The Compound — Planetary Railway System](framework/prompts/01-05-the-planetary-railway-system-prompt.md)
    - [02-01 — V01 Modular Transfer Hall](framework/prompts/02-01-v01-modular-transfer-hall-prompt.md)
    - [02-02 — V01 Modular Transfer Terminal — Prompt 02](framework/prompts/02-02-v01-modular-transfer-terminal-prompt.md)
    - [02-03 — V01 Modular Transfer Hall — Prompt 03](framework/prompts/02-03-v01-modular-transfer-hall-prompt.md)
    - [02-04 — V01 Underground Railway Stations](framework/prompts/02-04-v01-underground-railway-stations-prompt.md)
    - [03-01 — V12 Poolrooms — Prompt 01](framework/prompts/03-01-v12-the-poolrooms-prompt.md)
    - [03-02 — V12 Poolrooms — Prompt 02](framework/prompts/03-02-v12-the-poolrooms-prompt.md)
    - [03-03 — V12 Poolrooms — Prompt 03](framework/prompts/03-03-v12-the-poolrooms-prompt.md)
    - [04-01 — World Overview](framework/prompts/04-01-world-overview-prompt.md)
    - [04-02 — Rail Nomads](framework/prompts/04-02-rail-nomads-prompt.md)
    - [04-03 — Rail and Autonomous Industries Ride](framework/prompts/04-03-rail-auto-industries-ride-prompt.md)
    - [04-04 — The Canopy](framework/prompts/04-04-the-canopy-prompt.md)
    - [04-05 — The Underground Canopy](framework/prompts/04-05-underground-canopy-prompt.md)
    - [05-01 — The Planet](framework/prompts/05-01-the-planet.md)
    - [05-02 — The Underground World](framework/prompts/05-02-the-underground-world.md)
    - [05-03-01 — Coastal Cliff — View 01](framework/prompts/05-03-01-coastal-cliff.md)
    - [05-03-02 — Coastal Cliff — View 02](framework/prompts/05-03-02-coastal-cliff.md)
    - [05-03-03 — Coastal Cliff — View 03](framework/prompts/05-03-03-coastal-cliff.md)
    - [06-01 — Atmospheric Architectural Study](framework/prompts/06-01-the-compound-prompt.md)
    - [07-01 — Railway Systems](framework/prompts/07-01-railway-systems.md)
    - [07-02 — Integrated Railway System](framework/prompts/07-02-railway-systems-integration.md)
    - [07-04 — Railway Integration: Four Scales and Five Transfers](framework/prompts/07-04-railway-systems-integration.md)
    - [07-05 — Railway Systems: Four Scales in Motion](framework/prompts/07-05-railway-systems-integration.md)
    - [07-06 — Micro-Freight Delivery Network](framework/prompts/07-06-micro-freight-delivery-network.md)
    - [07-07 — Mini-Trains in Daily Life](framework/prompts/07-07-mini-trains-in-daily-life.md)
    - [07-08 — A Mobile Home of Thematic Carriers](framework/prompts/07-08-large-carrier-mobile-home.md)
    - [08-01 — Personal style in the downtown atelier](framework/prompts/08-01-personal-style.md)
    - [08-02 — An ordinary evening at home](framework/prompts/08-02-home-and-relationship.md)
    - [08-03 — The engineering lab](framework/prompts/08-03-engineering-lab.md)
    - [08-04 — Downtown inside the great cave](framework/prompts/08-04-cave-city-downtown.md)
    - [08-05 — A long mini-train journey](framework/prompts/08-05-mini-train-journey.md)
    - [08-06 — The human café among the shops](framework/prompts/08-06-shops-and-human-cafe.md)
    - [08-07 — Watching people come and go](framework/prompts/08-07-people-watching.md)
    - [08-08 — A rented house in the cliffs](framework/prompts/08-08-cliffside-retreat.md)
    - [08-09-01 — Waking in the cave bedroom](framework/prompts/08-09-01-morning-cave-bedroom.md)
    - [08-09-02 — The morning trainset arrives](framework/prompts/08-09-02-morning-train-arrival.md)
    - [08-09-03 — Wardrobe and makeup wagons](framework/prompts/08-09-03-morning-wardrobe-makeup-trains.md)
    - [08-10-01 — Micro-freight robots](framework/prompts/08-10-01-robot-families-micro-freight.md)
    - [08-10-02 — Human-scale square auxiliaries](framework/prompts/08-10-02-robot-families-human-auxiliary.md)
    - [08-10-03 — Construction spiders and fixed machinery](framework/prompts/08-10-03-robot-families-construction-spiders.md)
    - [08-11-01 — Sliding shop wagons](framework/prompts/08-11-01-shopping-sliding-shop-wagons.md)
    - [08-11-02 — The labyrinthine cave market](framework/prompts/08-11-02-shopping-cave-labyrinth.md)
    - [08-11-03 — Browsing together](framework/prompts/08-11-03-shopping-social-closeup.md)
    - [08-12-01 — The multi-level automated transportation and utility industry](framework/prompts/08-12-01-auto-industry-multi-level.md)
    - [08-12-02 — The long dam work](framework/prompts/08-12-02-auto-industry-dam-construction.md)
    - [08-12-03 — The cavern shipyard assembly bay](framework/prompts/08-12-03-auto-industry-shipyard.md)
    - [08 · Daily Closeups — Life in the Compound](framework/prompts/08-README.md)
    - 10-specs/
      - [10-01 — Specs: World and Society](framework/prompts/10-specs/10-01-world-and-society.md)
      - [10-02 — Specs: Architecture and Sites](framework/prompts/10-specs/10-02-architecture-and-sites.md)
      - [10-03 — Specs: Transportation](framework/prompts/10-specs/10-03-transportation.md)
      - [10-04 — Specs: Technology and Industry](framework/prompts/10-specs/10-04-technology-and-industry.md)
      - [10-05 — Specs: People and Daily Life](framework/prompts/10-specs/10-05-people-and-daily-life.md)
      - [10-06 — Specs: Visual Language](framework/prompts/10-specs/10-06-visual-language.md)
      - [10-07 — Specs: Daily Closeups](framework/prompts/10-specs/10-07-daily-closeups.md)
      - [10 · Specs image prompts](framework/prompts/10-specs/README.md)
    - [Canonical Master Hero — The Compound](framework/prompts/canonical-master-hero.md)
    - [Framework prompts](framework/prompts/README.md)
  - [The Compound — Framework](framework/README.md)
  - references/
    - [Visual references](framework/references/README.md)
  - specs/
    - [The Compound Specification](framework/specs/README.md)
    - [01 · Concept](framework/specs/01_CONCEPT.md)
    - [02 · World and Society](framework/specs/02_WORLD_AND_SOCIETY.md)
    - [03 · Planetary World](framework/specs/03_PLANETARY_WORLD.md)
    - [04 · Society and Time](framework/specs/04_SOCIETY_AND_TIME.md)
    - [05 · Architecture and Sites](framework/specs/05_ARCHITECTURE_AND_SITES.md)
    - [06 · Transportation](framework/specs/06_TRANSPORTATION.md)
    - [07 · Technology and Industry](framework/specs/07_TECHNOLOGY_AND_INDUSTRY.md)
    - [08 · People and Daily Life](framework/specs/08_PEOPLE_AND_DAILY_LIFE.md)
    - [09 · Visual Language](framework/specs/09_VISUAL_LANGUAGE.md)
    - [10 · Daily Closeups](framework/specs/10_DAILY_CLOSEUPS.md)
    - [11 · Future Explorations](framework/specs/11_FUTURE_EXPLORATIONS.md)
    - [12 · Project Status](framework/specs/12_STATUS.md)
    - [13 · Open Questions](framework/specs/13_OPEN_QUESTIONS.md)
- generated/
  - 00-master-hero/
    - [Canonical master hero](generated/00-master-hero/README.md)
  - 01-01-the-compound-prompt/
    - [01-01-the-compound-prompt — image catalog](generated/01-01-the-compound-prompt/README.md)
  - 01-02-the-compound-prompt/
    - [01-02-the-compound-prompt — image catalog](generated/01-02-the-compound-prompt/README.md)
  - 01-03-the-compound-prompt/
    - [01-03-the-compound-prompt — image catalog](generated/01-03-the-compound-prompt/README.md)
  - 01-04-the-compound-prompt/
    - [01-04-the-compound-prompt — image catalog](generated/01-04-the-compound-prompt/README.md)
  - 01-05-the-planetary-railway-system-prompt/
    - [01-05-the-planetary-railway-system-prompt — image catalog](generated/01-05-the-planetary-railway-system-prompt/README.md)
  - 02-01-v01-modular-transfer-hall-prompt/
    - [02-01-v01-modular-transfer-hall-prompt — image catalog](generated/02-01-v01-modular-transfer-hall-prompt/README.md)
  - 02-02-v01-modular-transfer-terminal-prompt/
    - [02-02-v01-modular-transfer-terminal-prompt — image catalog](generated/02-02-v01-modular-transfer-terminal-prompt/README.md)
  - 02-03-v01-modular-transfer-hall-prompt/
    - [02-03-v01-modular-transfer-hall-prompt — image catalog](generated/02-03-v01-modular-transfer-hall-prompt/README.md)
  - 02-04-v01-underground-railway-stations-prompt/
    - [02-04-v01-underground-railway-stations-prompt — image catalog](generated/02-04-v01-underground-railway-stations-prompt/README.md)
  - 03-01-v12-the-poolrooms-prompt/
    - [03-01-v12-the-poolrooms-prompt — image catalog](generated/03-01-v12-the-poolrooms-prompt/README.md)
  - 03-02-v12-the-poolrooms-prompt/
    - [03-02-v12-the-poolrooms-prompt — image catalog](generated/03-02-v12-the-poolrooms-prompt/README.md)
  - 03-03-v12-the-poolrooms-prompt/
    - [03-03-v12-the-poolrooms-prompt — image catalog](generated/03-03-v12-the-poolrooms-prompt/README.md)
  - 04-world-overview-rail-nomads-and-canopy/
    - [04 · World Overview, Rail Nomads and Canopy](generated/04-world-overview-rail-nomads-and-canopy/README.md)
  - 05-planet-underground-world-and-coastal-cliffs/
    - [05 · Planet, Underground World and Coastal Cliffs](generated/05-planet-underground-world-and-coastal-cliffs/README.md)
  - 06-the-compound-prompt/
    - [06-the-compound-prompt — image catalog](generated/06-the-compound-prompt/README.md)
  - 07-railway-systems/
    - [07-railway-systems — image catalog](generated/07-railway-systems/README.md)
  - 08-daily-closeups/
    - [08 · Daily Closeups — image catalog](generated/08-daily-closeups/README.md)
  - 09-infographs/
    - [09-infographs — image catalog](generated/09-infographs/README.md)
  - 10-specs/
    - [10 · Specs illustrations](generated/10-specs/README.md)
  - 99-etc/
    - [99-etc — image catalog](generated/99-etc/README.md)
    - [TS 04054_0.00_RSU 200 Series - Minimum Operating Standards for Rolling Stock - Common Interface Requirements.pdf](<generated/99-etc/TS 04054_0.00_RSU 200 Series - Minimum Operating Standards for Rolling Stock - Common Interface Requirements.pdf>)
  - [Generated images](generated/README.md)
- [Project introduction — README.md](README.md)
- skills/
  - compound-image-catalog/
    - [Maintain image catalogs](skills/compound-image-catalog/SKILL.md)
  - compound-prepare-image-prompt/
    - [Prepare a canon-grounded image prompt](skills/compound-prepare-image-prompt/SKILL.md)
  - compound-review/
    - [Review The Compound's canon and visual artifacts](skills/compound-review/SKILL.md)
  - [Project skills](skills/README.md)
- [🧵 Threads from the Spool](Spool.md)

Written canon takes precedence. Prompts and generated images help explore and communicate the world; they do not establish new rules by themselves.
