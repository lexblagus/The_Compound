# 04 — Static Reading Website

↖ [Framework plans](00_INDEX.md) · [Project introduction](../../README.md)

**Status:** Proposed; implementation awaits the owner's go-ahead.

## Purpose

Build a locally previewable, static reading website from all tracked project Markdown and static media.

Markdown remains the canonical source. The website is a generated reading and publishing format; it does not replace or silently rewrite the source documents.

## Recommended shape

- Keep the source documents and media in their current folders.
- Provide a root package script such as `npm run site:build`. Node is used only to build the files; the published site needs no Node process or server-side application.
- Generate the deployable site into a top-level `web/` directory. Treat this as disposable build output, with the builder and maintained theme source stored outside it.
- Keep the source hierarchy in the output. Map the root `README.md` and every folder's `README.md` to `index.html`; map other Markdown files to HTML beside their source-equivalent paths. For example, `framework/specs/03_PLANETARY_WORLD.md` becomes `web/framework/specs/03_PLANETARY_WORLD.html`.
- Rewrite local Markdown links to their generated HTML paths, preserving anchors and relative navigation. Resolve links to README pages and folders as `index.html`, and encode spaces in URLs without renaming source files.
- Copy all tracked image files and downloadable attachments, preserving their folder structure. Include catalog images at full size and retain links to all tracked downloadable files.
- Keep the authored navigation at the top of Markdown pages. Add a small shared site header and folder breadcrumb if useful, without duplicating the links already authored on each page.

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
- Make the build repeatable: rebuilding from the same sources produces the same site. Limit cleanup to the generated `web/` directory, and ignore that output in Git if the chosen deployment flow builds it on the host or packages it separately.

### 3. Inspect the generated HTML and adapt the theme

- Render representative pages first and inspect the converter's HTML structure, including a raw-HTML image catalog. Compare its elements and classes with the structure targeted by the Markdown Viewer theme.
- Keep the owner's stylesheet as the visual reference. Reuse or adapt it directly only if its selectors fit the generated markup cleanly.
- If the converter emits a materially different structure, start from its base stylesheet or the generated HTML and adapt a project-owned stylesheet to match the Markdown Viewer theme's typography, colors, spacing, tables and other visual choices. Keep changes outside installed dependency files so dependency updates remain straightforward.
- Whichever base is used, make the result responsive for phones and desktops, support dark and light color schemes, and handle narrow tables and catalog images.

### 4. Preserve navigation and make image catalogs interactive

- Render README files as folder indexes and preserve their existing index links.
- Keep each document's authored top navigation and previous/next links working after conversion. Add consistent breadcrumbs only where they help readers locate a page in the folder hierarchy.
- Add a lightbox to linked catalog thumbnails. It should show the full image and caption, support previous/next buttons, left/right arrow keys and Escape, and retain a usable direct-image link when JavaScript is unavailable.
- Make thumbnail loading lazy and keep image alt text available. Group navigation by the current catalog page so the viewer does not jump unexpectedly between unrelated sections.

### 5. Build, preview and validate locally

- Build the output and serve `web/` locally over HTTP; opening pages as `file://` is not a reliable substitute for a hosted site.
- Inspect the root index, framework and specification indexes, a specification chapter, a prompt, a generated catalog, and the references catalog.
- Check internal pages, anchors, image links, URL-encoded spaces, browser back behavior, keyboard lightbox controls, narrow-screen layout, and light/dark themes.
- Verify every published local link and image resolves inside the web output, all tracked images and attachments are present, and only repository metadata and build internals are absent.

### 6. Document the publishing routine

- Explain the local build and preview commands and how to inspect the finished `web/` output before release.
- If the SSH host has Node for build-time use: pull the repository, install the locked build dependencies, run the builder, and configure the web server's document root to the generated `web/` directory. Node is not needed to serve the site.
- If the host does not have Node: build locally and upload only the finished `web/` directory.
- Never expose the repository root, Git metadata, dependency directories or builder sources as the web document root; serve the generated documentation paths, including approved hidden documentation folders, from the web output.
- Do not deploy or publish externally until the owner has reviewed the local build and given the go-ahead.

## Completion criteria

- One documented command builds the static site from all tracked project documents and referenced static assets.
- The output retains the repository folder paths and every included README becomes an index.html page.
- Internal links, anchors and required media work in the local preview; no page relies on a workstation-specific file path.
- Catalog thumbnails open in an accessible lightbox with mouse and keyboard navigation.
- The site is readable on desktop and mobile and follows the project theme in light and dark modes.
- The host can serve the output as static files with no Node process, and the repository root remains outside the public document root.
- The owner reviews the local preview before deployment.
