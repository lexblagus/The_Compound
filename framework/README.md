# The Compound

## Source of truth

`SPEC.md` is the canonical world specification for The Compound. It defines the planetary setting, society, technology, environments, architecture, infrastructure and established visual language.

Individual media specifications and artifacts must be derived from this canon. They may interpret or emphasize different aspects of the world, but must not silently redefine canonical facts.

## Specification architecture

- **World canon — `SPEC.md`:** what exists and how the world works.
- **Media specifications:** production rules for still images, video, text narratives, comics and other media.
- **Individual artifacts:** image prompts, shot lists, scripts, stories, comic pages and other outputs derived from the canon.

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

The compiled prompt is an artifact, not a replacement for `SPEC.md`.

## Revision discipline

- Preserve one authoritative world canon.
- Keep medium-specific production rules separate from world facts.
- Do not promote image-specific composition choices into universal rules.
- Resolve contradictions in the specification, not by accumulating incompatible prompts.
- Use version control and review changes with `git diff` before replacing local source files.
