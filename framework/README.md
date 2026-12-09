# The Compound — Framework

↖ [Project introduction](../README.md)

## Navigation

- **[Canonical specification index](specs/00_INDEX.md)** — navigation to the world canon and its derived media rules.
- **[Plans](plans/00_INDEX.md)** — the numbered specification reorganization, illustration and image-catalog plans.
- **[Image prompt index](prompts/README.md)** — derived prompt series, including **08 · Daily Closeups** and **10 · Specs**.
- **[Generated image catalogs](../generated/README.md)** — browse all generated and miscellaneous image folders.
- **[10 · Specs illustration catalog](../generated/10-specs/README.md)** — the chapter-linked visual set.
- **[08 · Daily Closeups prompts](prompts/08-README.md)** — the recurring daily-life image prompts.
- **[References](references/README.md)** — personal and environmental visual references.
- **[Archive](archive/README.md)** — historical specification snapshots retained for provenance.

## Documentation vision

The framework should serve agents and people from the same source. Keep canon explicit, structured and linkable for reliable retrieval; use clear prose and navigation so people can explore the world comfortably. The long-term reading experience is an original digital planetary encyclopedia or world manual with graphic-novel storytelling: chapter openers, visual sequences, explanatory images, captions, tables and diagrams where each adds value. Grant Morrison’s 18 Days is an inspiration reference named by the owner; its particular visual qualities can be discussed during art direction and adapted to The Compound’s own identity. Written canon remains authoritative; images support it and do not carry rules by themselves.

## Source of truth

The chapters labeled Canon in [specs/00_INDEX.md](specs/00_INDEX.md) are the authoritative source for The Compound's established world facts. Media specifications and individual artifacts derive from them and must not silently redefine canon. SPEC.md remains as a compatibility page.

Keep provisional values and unresolved questions explicitly marked. When an artifact introduces a promising new idea, treat it as a proposal until it is deliberately incorporated into the world canon.

## Still-image generation workflow

1. Identify the location, system or subject to depict.
2. Select the relevant world-canon rules and visual-specification guidance.
3. Prepare a compiled, standalone `.md` prompt for that specific image.
4. Start a clean image-generation session and upload the compiled prompt.
   Do not provide the model with unrelated source files or the previous conversation.
5. Use exactly this instruction:

   > Generate this image using the attached document as the complete image-generation
   > prompt. Do not summarize, reinterpret, shorten, or modify the prompt.

The compiled prompt is an artifact, not a replacement for the canonical specification.

## Revision discipline

- Preserve one authoritative world canon.
- Keep medium-specific production rules separate from world facts.
- Do not promote image-specific composition choices into universal rules.
- Resolve contradictions in the specification, not by accumulating incompatible prompts.
- Use version control and review changes with `git diff` before replacing local source files.
