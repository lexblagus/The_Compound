# Quick Start

## Normal image-generation workflow

1. Prepare the compiled, standalone `.md` prompt for the specific image.
2. Start a clean image-generation session and upload that prompt file.
   Do not provide the source specification files or the previous conversation.
3. Use exactly this instruction:

   > Generate this image using the attached document as the complete image-generation
   > prompt. Do not summarize, reinterpret, shorten, or modify the prompt.

## Source of truth

- `SPEC.md` is the canonical world and visual specification.
- Individual image prompts should be derived from the relevant parts of `SPEC.md`.
- Do not treat a generated image or an individual prompt as a replacement for the canonical specification.
- Keep image-specific choices separate from permanent world rules.
