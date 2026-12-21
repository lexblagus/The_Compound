# Framework

↖ [Home](../README.md)

## Navigation

- **[Specification](specs/README.md)** — enter the numbered world canon and its derived media rules.
- **[Framework plans](plans/00_INDEX.md)** — the numbered specification reorganization, illustration and image-catalog plans.
- **[Framework prompts](prompts/README.md)** — derived prompts grouped by series and source chapter.
- **[Stories and travel diaries](stories/README.md)** — canonical narratives and drafts that connect world rules into lived journeys.
- **[Generated images](../generated/README.md)** — browse the image folders; this index separates Specs illustrations from other image collections.
- **[Visual references](references/README.md)** — personal and environmental visual references.

<figure class="workflow-diagram" aria-label="Interactive authoring workflow. Select a box to open its index.">
  <img src="authoring-workflow.svg" alt="Workflow from canonical specs through derived prompts and attached references to generated images; written canon remains the source of truth.">
  <a class="workflow-diagram__link workflow-diagram__link--specs" href="specs/README.md" aria-label="Open the Specification index"></a>
  <a class="workflow-diagram__link workflow-diagram__link--prompts" href="prompts/README.md" aria-label="Open the Framework prompts index"></a>
  <a class="workflow-diagram__link workflow-diagram__link--images" href="../generated/README.md" aria-label="Open the Generated images index"></a>
  <a class="workflow-diagram__link workflow-diagram__link--references" href="references/README.md" aria-label="Open the Visual references index"></a>
</figure>

## Documentation vision

The framework should serve agents and people from the same source. Keep canon explicit, structured and linkable for reliable retrieval; use clear prose and navigation so people can explore the world comfortably. The long-term reading experience is an original digital planetary encyclopedia or world manual with graphic-novel storytelling: chapter openers, visual sequences, explanatory images, captions, tables and diagrams where each adds value. Grant Morrison’s 18 Days is an inspiration reference named by the owner; its particular visual qualities can be discussed during art direction and adapted to The Compound’s own identity. Written canon remains authoritative; images support it and do not carry rules by themselves.

## Source of truth

The chapters labeled Canon in [specs/README.md](specs/README.md) define established world rules. The approved [Expedition](stories/02-the-expedition.md) records the events of one journey within those rules. Media specifications and individual artifacts derive from them and must not silently redefine canon.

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
