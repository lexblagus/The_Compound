# 04 — Static Reading Website

↖ [Home](../../README.md) ↖ [Framework](../README.md) ↖ [Framework plans](00_INDEX.md)

**Status:** Implemented and locally validated. External publication has not been performed.

## Purpose

Build a locally previewable, static reading website from all tracked project Markdown and static media.

Markdown remains the canonical source. The website is a generated reading and publishing format; it does not replace or silently rewrite the source documents.

## Recommended shape

- Keep the source documents and media in their current folders.
- Provide a root package script such as `npm run site:build`. Node is used only to build the files; the published site needs no Node process or server-side application.
- Generate the deployable site into `web/public/`. Keep the builder, preview server, stylesheet and lightbox helper in `web/support/`, outside the publishable document root.
- Keep the source hierarchy in the output. Map the root `README.md` and every folder's `README.md` to `index.html`; map other Markdown files to HTML beside their source-equivalent paths. For example, `framework/specs/03_PLANETARY_WORLD.md` becomes `web/public/framework/specs/03_PLANETARY_WORLD.html`.
- Rewrite local Markdown links to their generated HTML paths, preserving anchors and relative navigation. Resolve links to README pages and folders as `index.html`, and encode spaces in URLs without renaming source files.
- Copy all tracked image files and downloadable attachments, preserving their folder structure. Include catalog images at full size and retain links to all tracked downloadable files.
- Keep the authored navigation at the top of Markdown pages. Do not add a separate site header or breadcrumb row; wrap recognized authored navigation in a semantic nav element.

The output must contain the HTML, CSS, small client-side JavaScript, images, and any other explicitly approved static assets the browser needs. “Static” means no server-side runtime; it cannot literally mean HTML files alone because the theme, lightbox, and images are separate files.

## Publication boundary

The first release includes all tracked project documentation and referenced static media: root and nested README indexes, specifications, prompts, plans, archive, Spool, skills, agent/editor instructions, generated-image catalogs and images, and all personal and environmental references. There is no private-content exclusion list.

Preserve the source folder structure, including the .agents/ and .claude/ documentation paths. Exclude repository metadata, dependency caches and build tooling from the public output. The host must serve the included hidden-directory documentation while continuing to deny .git/ and other build internals.

The builder should enumerate tracked Markdown and static assets, report any file it cannot render or copy, and fail if an expected document or linked asset is missing.

## Sequential implementation plan

### 0. Publication scope is confirmed

The publication scope is confirmed: include all tracked project documents and static assets, including personal references, Spool, prompts, plans, archive material and agent/editor documentation. Preserve linked PDFs and other tracked downloadable files.

### 1. Inventory the source and define the URL map

- List every tracked Markdown file, linked image and other static asset in the repository.
- Record Markdown features the converter must preserve: authored navigation, heading anchors, tables, code, raw HTML, inline images, and links. The generated catalogs use HTML image links, `<br>`, `<small>`, and explicit anchors inside Markdown tables.
- Check all local links, filenames with spaces, and image sizes. Preserve the stable prompt and image identifiers.
- Specify the source-path-to-output-path rule, including `README.md` to `index.html` and `.md` link rewriting.

### 2. Add the build command and static-page converter

- Add a small, pinned build dependency and a root package script. Choose the exact Markdown parser after the inventory; it must support the repository's tables and preserve the raw HTML used by catalogs.
- Render every tracked Markdown file into a complete HTML page with a UTF-8 document shell, responsive viewport, page title, shared stylesheet and lightbox script where needed.
- Rewrite local Markdown links and folder/index links using the URL map. Preserve external links, anchors, image alt text, and source filenames.
- Make the build repeatable: rebuilding from the same sources produces the same site. Limit cleanup to the generated `web/public/` directory, and ignore that output in Git if the chosen deployment flow builds it on the host or packages it separately.

### 3. Inspect the generated HTML and build the stylesheet

- Render representative pages first and inspect the converter's HTML structure, including a raw-HTML image catalog. Confirm the generated pages preserve authored navigation, tables, anchors and media.
- Treat the owner's Markdown Viewer stylesheet as an aesthetic reference only. Do not ship or import it as a second stylesheet.
- Maintain one self-contained project stylesheet with any adapted palette, typography, spacing, table and media rules. Keep changes outside installed dependency files so dependency updates remain straightforward.
- Make the stylesheet responsive for phones and desktops, support dark and light color schemes, and handle narrow tables and catalog images.

### 4. Preserve navigation and make image catalogs interactive

- Render README files as folder indexes and preserve their existing index links.
- Keep each document's authored top navigation and previous/next links working after conversion. Render authored navigation semantically without adding a competing breadcrumb row.
- Add a lightbox to linked catalog thumbnails. It should show the full image and caption, support previous/next buttons, left/right arrow keys and Escape, and retain a usable direct-image link when JavaScript is unavailable.
- Make thumbnail loading lazy and keep image alt text available. Group navigation by the current catalog page so the viewer does not jump unexpectedly between unrelated sections.

### 5. Build, preview and validate locally

- Build the output and serve `web/public/` locally over HTTP; opening pages as `file://` is not a reliable substitute for a hosted site.
- Inspect the root index, framework and specification indexes, a specification chapter, a prompt, a generated catalog, and the references catalog.
- Check internal pages, anchors, image links, URL-encoded spaces, browser back behavior, keyboard lightbox controls, narrow-screen layout, and light/dark themes.
- Verify every published local link and image resolves inside the web output, all tracked images and attachments are present, and only repository metadata and build internals are absent.

### 6. Document the publishing routine

- From the repository root, run `npm ci`, `npm run site:build`, then `npm run site:preview`; review the site at `http://127.0.0.1:4173/`. The build writes the complete static output to `web/public/`, which is ignored by Git.
- If the SSH host has Node for build-time use: pull the repository, install the locked build dependencies, run the builder, and configure the web server's document root to the generated `web/public/` directory. Node is not needed to serve the site.
- If the host does not have Node: build locally and upload only the finished `web/public/` directory.
- Never expose the repository root, Git metadata, dependency directories or builder sources as the web document root; serve the generated documentation paths, including approved hidden documentation folders, from the web output.
- Do not deploy or publish externally until the owner has reviewed the local build and given the go-ahead.

## Implementation record

- `npm run site:build` uses pinned `markdown-it` and `parse5` dependencies to convert tracked Markdown, preserve the repository's raw catalog HTML, rewrite local Markdown/media links and validate targets and fragments.
- The site uses one self-contained project stylesheet at `web/support/site.css`, with the visual palette, document styles, responsive layout, narrow-table scrolling, lightbox presentation and print rules in clearly separated sections.
- Typography uses Noto Sans for body text, Noto Sans at 62.5% width for extra-condensed document headings, and Noto Serif for serif passages. Code uses the system monospace stack. Google Fonts supplies the Noto families; system fallbacks remain available offline.
- The completed build contains 118 Markdown pages and 495 tracked assets (494 images plus one PDF), about 951 MiB of source assets. README files become `index.html`; the remaining documents retain their paths as `.html` files.
- Local browser review covered the root introduction, the Daily Closeups image catalog, the visual-reference catalog and a hidden `.agents/` document. At a 390-pixel viewport, the page has no horizontal overflow and image tables scroll internally. Catalog image navigation was checked with the on-page controls and arrow keys; Escape closes the viewer. Internal page links, heading fragments and copied local assets passed the build's validation.
- `web/public/` is the static publication package; `web/support/` holds build and preview sources. The local preview server binds to `127.0.0.1:4173`; no Node server is needed to host the built files. Publication remains pending owner review.

## Completion criteria

- One documented command builds the static site from all tracked project documents and referenced static assets.
- The output retains the repository folder paths and every included README becomes an index.html page.
- Internal links, anchors and required media work in the local preview; no page relies on a workstation-specific file path.
- Catalog thumbnails open in an accessible lightbox with mouse and keyboard navigation.
- The site is readable on desktop and mobile and follows the project theme in light and dark modes.
- The host can serve the output as static files with no Node process, and the repository root remains outside the public document root.
- The owner reviews the local preview before deployment.
