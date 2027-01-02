# The Compound

![The Compound rises from a rainforest cliff, with a warm library above workshops, a railway entering the mountain, and a cascade beside the turbine house and technical pool.](generated/00-master-hero/the-compound-canonical-master-hero-02.png)

**An illustrated planetary encyclopedia and world manual for a habitable world shaped by one monumental, mountain-integrated Compound.**

The Compound is an ongoing speculative worldbuilding project. It follows daily life and large systems in the same continuous setting: intimate rooms, libraries, workshops, autonomous machines, railways, waterfalls, natural caves and the wider planet beyond the mountain. The long-term form is a digital world manual with the clarity of an encyclopedia and the visual storytelling of a graphic novel.

## Index

- [**Framework**](framework/README.md) — how the documentation, visual rules and production workflow fit together.
	- [**Specification**](framework/specs/README.md) — the source of truth for the world, its people, places and systems.
	- [**Narratives**](framework/stories/README.md) — lived journeys and personal narratives set in The Compound.
	- [Prompts](framework/prompts/README.md) — prompts derived from the canon.
	- [Visual references](framework/references/README.md) — personal identity references and separate environmental guidance.
- [**Pictures**](generated/README.md) — the folder index for the image collections and Specs illustrations.
- Development
	- [**Full repository index**](full-index.md) — Folder structure.
	- [Agent execution plans](framework/plans/00_INDEX.md) (for development) — the documentation and illustration work, with execution status.
	- [Project skills](skills/README.md) — agent-compatible procedures for reviewing canon, preparing prompts and maintaining image catalogs.
	- [Threads from the Spool](Spool.md) — ideas and work to return to.

Written canon takes precedence. Prompts and generated images help explore and communicate the world; they do not establish new rules by themselves.

## Development

Build and preview the static website from the repository root:

```sh
npm ci
npm run site:build
npm run site:preview
```

Then open [http://127.0.0.1:4173/](http://127.0.0.1:4173/). The build creates `web/public/` from all tracked Markdown documents and static assets; serve or publish that directory as the site root. The preview server listens on this computer only.
