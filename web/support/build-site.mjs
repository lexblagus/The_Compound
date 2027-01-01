import { execFileSync } from 'node:child_process';
import {
  copyFileSync,
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';
import { defaultTreeAdapter, parse, serialize, serializeOuter } from 'parse5';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUTPUT = path.join(ROOT, 'web', 'public');
const WATCH_MODE = process.env.SITE_WATCH === '1';
const BUILD_ID = `${Date.now()}-${process.pid}`;
const HTML_NS = 'http://www.w3.org/1999/xhtml';
const INTERNAL_ORIGIN = 'https://compound.invalid';
const MARKDOWN_EXT = '.md';
const SITE_FILES = [
  { source: 'web/support/site.css', output: 'assets/site.css' },
  { source: 'web/support/lightbox.js', output: 'assets/lightbox.js' },
];

const projectFiles = [...new Set(execFileSync(
  'git', ['ls-files', '--cached', '--others', '--exclude-standard', '-z'], { cwd: ROOT },
)
  .toString('utf8')
  .split('\0')
  .filter(Boolean))]
  .filter((file) => existsSync(path.join(ROOT, file)))
  .sort();

const canonicalPath = (file) => file.normalize('NFC');
const sourceMarkdown = projectFiles.filter((file) => file.toLowerCase().endsWith(MARKDOWN_EXT));
const markdownSet = new Set(sourceMarkdown.map(canonicalPath));
const buildSource = (file) => (
  file === '.gitignore'
  || file === 'package.json'
  || file === 'package-lock.json'
  || file.startsWith('web/support/')
  || file.startsWith('web/public/')
);
const assetFiles = projectFiles.filter((file) => !markdownSet.has(canonicalPath(file)) && !buildSource(file));
const assetLookup = new Map(assetFiles.map((file) => [canonicalPath(file), file]));
const assetSet = new Set(assetLookup.keys());
const outputMarkdown = new Map(sourceMarkdown.map((file) => [canonicalPath(file), outputPathForMarkdown(file)]));
const sourceDirectories = new Set();
const folderIndexes = new Map();
const errors = [];

for (const file of projectFiles) {
  let directory = path.posix.dirname(file);
  while (directory !== '.') {
    sourceDirectories.add(canonicalPath(directory));
    directory = path.posix.dirname(directory);
  }
}
for (const file of sourceMarkdown) {
  if (path.posix.basename(file).toLowerCase() === 'readme.md') {
    folderIndexes.set(canonicalPath(path.posix.dirname(file) === '.' ? '' : path.posix.dirname(file)), file);
  }
}

function outputPathForMarkdown(sourcePath) {
  if (path.posix.basename(sourcePath).toLowerCase() === 'readme.md') {
    const directory = path.posix.dirname(sourcePath);
    return directory === '.' ? 'index.html' : `${directory}/index.html`;
  }
  return sourcePath.slice(0, -MARKDOWN_EXT.length) + '.html';
}

function encodePath(sourcePath) {
  return sourcePath.split('/').map((segment) => encodeURIComponent(segment)).join('/');
}

function relativeOutputHref(fromOutputPath, toOutputPath) {
  const relative = path.posix.relative(path.posix.dirname(fromOutputPath), toOutputPath);
  return encodePath(relative || path.posix.basename(toOutputPath));
}

function plainInlineText(children = []) {
  return children.map((token) => {
    if (token.type === 'text' || token.type === 'code_inline') return token.content;
    if (token.type === 'image') return token.content;
    if (token.type === 'html_inline') return token.content.replace(/<[^>]*>/g, '');
    if (token.type === 'softbreak' || token.type === 'hardbreak') return ' ';
    return '';
  }).join('');
}

function slugBase(text) {
  return text
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLocaleLowerCase('en')
    .replace(/[^\p{L}\p{N}_ -]/gu, '')
    .trim()
    .replace(/\s+/gu, '-');
}

const markdown = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: false,
  breaks: false,
});
const defaultHeadingOpen = markdown.renderer.rules.heading_open
  || ((tokens, index, options, env, renderer) => renderer.renderToken(tokens, index, options));
markdown.renderer.rules.heading_open = (tokens, index, options, env, renderer) => {
  const inline = tokens[index + 1]?.type === 'inline' ? tokens[index + 1] : null;
  const base = slugBase(plainInlineText(inline?.children));
  const slug = base || 'section';
  const count = env.headingSlugs?.get(slug) ?? 0;
  env.headingSlugs ??= new Map();
  env.headingSlugs.set(slug, count + 1);
  tokens[index].attrSet('id', count === 0 ? slug : `${slug}-${count}`);
  return defaultHeadingOpen(tokens, index, options, env, renderer);
};

function getAttribute(node, name) {
  return node.attrs?.find((attribute) => attribute.name === name)?.value;
}

function setAttribute(node, name, value) {
  if (!node.attrs) node.attrs = [];
  const existing = node.attrs.find((attribute) => attribute.name === name);
  if (existing) existing.value = String(value);
  else node.attrs.push({ name, value: String(value) });
}

function removeAttribute(node, name) {
  if (node.attrs) node.attrs = node.attrs.filter((attribute) => attribute.name !== name);
}

function walk(node, callback) {
  if (!node) return;
  callback(node);
  for (const child of node.childNodes ?? []) walk(child, callback);
  if (node.content) walk(node.content, callback);
}

function findElement(root, tagName) {
  if (!root) return null;
  if (root.tagName === tagName) return root;
  for (const child of root.childNodes ?? []) {
    const found = findElement(child, tagName);
    if (found) return found;
  }
  return null;
}

function nodeText(node) {
  if (node.nodeName === '#text') return node.value;
  return (node.childNodes ?? []).map(nodeText).join('');
}

function hasExternalScheme(value) {
  return /^[a-z][a-z\d+.-]*:/i.test(value);
}

function rewriteLocalReference(rawValue, sourceMarkdownPath, outputPagePath, attributeName) {
  const value = rawValue.trim();
  if (!value || value.startsWith('#') || value.startsWith('//') || hasExternalScheme(value)) {
    if (/^javascript:/i.test(value)) {
      errors.push(`Unsafe JavaScript URL in ${sourceMarkdownPath}: ${value}`);
      return '#';
    }
    if (/^file:/i.test(value)) {
      errors.push(`Workstation file URL in ${sourceMarkdownPath}: ${value}`);
      return '#';
    }
    return rawValue;
  }

  const splitAt = value.search(/[?#]/);
  const rawPath = splitAt === -1 ? value : value.slice(0, splitAt);
  const suffix = splitAt === -1 ? '' : value.slice(splitAt);
  if (!rawPath) return rawValue;

  let decodedPath;
  try {
    decodedPath = decodeURIComponent(rawPath);
  } catch {
    errors.push(`Invalid URL encoding in ${sourceMarkdownPath} (${attributeName}): ${value}`);
    return rawValue;
  }

  const isRootRelative = decodedPath.startsWith('/');
  const joined = isRootRelative
    ? decodedPath.replace(/^\/+/, '')
    : path.posix.join(path.posix.dirname(sourceMarkdownPath), decodedPath);
  const normalized = path.posix.normalize(joined).replace(/^\.\//, '');
  if (normalized === '..' || normalized.startsWith('../')) {
    errors.push(`Local URL escapes the project in ${sourceMarkdownPath}: ${value}`);
    return rawValue;
  }
  const normalizedKey = canonicalPath(normalized);

  let targetOutputPath;
  const refersToDirectory = rawPath.endsWith('/') || (sourceDirectories.has(normalizedKey) && !markdownSet.has(normalizedKey));
  if (refersToDirectory) {
    const indexSource = folderIndexes.get(normalizedKey.replace(/\/$/, ''));
    if (indexSource) targetOutputPath = outputMarkdown.get(canonicalPath(indexSource));
  } else if (outputMarkdown.has(normalizedKey)) {
    targetOutputPath = outputMarkdown.get(normalizedKey);
  } else if (assetSet.has(normalizedKey)) {
    targetOutputPath = assetLookup.get(normalizedKey);
  }

  if (!targetOutputPath) {
    errors.push(`Missing local target from ${sourceMarkdownPath}: ${value}`);
    return rawValue;
  }

  const mappedPath = isRootRelative
    ? `/${encodePath(targetOutputPath)}`
    : relativeOutputHref(outputPagePath, targetOutputPath);
  return mappedPath + suffix;
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function extractPageTitle(tokens, sourcePath) {
  for (let index = 0; index < tokens.length; index += 1) {
    if (tokens[index].type === 'heading_open' && tokens[index].tag === 'h1') {
      const inline = tokens[index + 1]?.type === 'inline' ? tokens[index + 1] : null;
      const title = plainInlineText(inline?.children).trim();
      if (title) return title;
    }
  }
  return path.posix.basename(sourcePath, MARKDOWN_EXT).replace(/[-_]/g, ' ');
}

function wrapAuthoredNavigation(root) {
  const leadingElements = (root.childNodes ?? []).filter((node) => node.tagName).slice(0, 4);
  for (const candidate of leadingElements) {
    if (candidate.tagName !== 'p') continue;
    let linkCount = 0;
    walk(candidate, (node) => {
      if (node.tagName === 'a') linkCount += 1;
    });
    const text = nodeText(candidate);
    if (linkCount === 0 || !/^\s*[↖←→]/u.test(text)) continue;

    const navigation = defaultTreeAdapter.createElement('nav', HTML_NS, [
      { name: 'class', value: 'document-navigation' },
      { name: 'aria-label', value: 'Document navigation' },
    ]);
    const parent = candidate.parentNode;
    defaultTreeAdapter.insertBefore(parent, navigation, candidate);
    while (candidate.childNodes?.length) {
      const child = candidate.childNodes[0];
      defaultTreeAdapter.detachNode(child);
      defaultTreeAdapter.appendChild(navigation, child);
    }
    defaultTreeAdapter.detachNode(candidate);
    return;
  }
}

function wrapTables(root) {
  const tables = [];
  walk(root, (node) => {
    if (node.tagName === 'table') tables.push(node);
  });

  for (const table of tables) {
    const parent = table.parentNode;
    if (!parent || parent.tagName === 'div' && getAttribute(parent, 'class')?.split(/\s+/).includes('table-scroll')) continue;
    let containsImage = false;
    walk(table, (node) => {
      if (node.tagName === 'img') containsImage = true;
    });
    const previewRow = getAttribute(table, 'class')?.split(/\s+/).includes('image-preview-row');
    const caption = table.childNodes?.find((child) => child.tagName === 'caption');
    const label = caption ? nodeText(caption).trim() : 'Scrollable table';
    const wrapper = defaultTreeAdapter.createElement('div', HTML_NS, [
      { name: 'class', value: previewRow ? 'table-scroll image-preview-scroll' : containsImage ? 'table-scroll image-catalog-table' : 'table-scroll' },
      { name: 'role', value: 'region' },
      { name: 'aria-label', value: label || 'Scrollable table' },
      { name: 'tabindex', value: '0' },
    ]);
    if (previewRow) setAttribute(wrapper, 'dir', 'rtl');
    defaultTreeAdapter.insertBefore(parent, wrapper, table);
    defaultTreeAdapter.detachNode(table);
    defaultTreeAdapter.appendChild(wrapper, table);
  }
}

function sanitizeAndRewrite(sourceDocument, sourcePath, outputPagePath) {
  const document = parse(sourceDocument);
  const body = findElement(document, 'body');
  if (!body) throw new Error(`HTML parser did not create a body for ${sourcePath}`);
  const removeNodes = [];

  walk(body, (node) => {
    if (!node.tagName) return;
    if (['script', 'iframe', 'object', 'embed'].includes(node.tagName)) {
      removeNodes.push(node);
      return;
    }

    for (const attribute of [...(node.attrs ?? [])]) {
      if (/^on/i.test(attribute.name)) {
        removeAttribute(node, attribute.name);
        continue;
      }
      if (['href', 'src', 'poster', 'data'].includes(attribute.name)) {
        attribute.value = rewriteLocalReference(attribute.value, sourcePath, outputPagePath, attribute.name);
      }
      if (attribute.name === 'srcset') {
        attribute.value = attribute.value.split(',').map((candidate) => {
          const [url, ...descriptor] = candidate.trim().split(/\s+/);
          return [rewriteLocalReference(url, sourcePath, outputPagePath, 'srcset'), ...descriptor].join(' ');
        }).join(', ');
      }
    }

    if (node.tagName === 'a' && getAttribute(node, 'target') === '_blank') {
      const rel = new Set((getAttribute(node, 'rel') ?? '').split(/\s+/).filter(Boolean));
      rel.add('noopener');
      rel.add('noreferrer');
      setAttribute(node, 'rel', [...rel].join(' '));
    }
  });

  for (const node of removeNodes) {
    if (node.parentNode) defaultTreeAdapter.detachNode(node);
  }

  wrapAuthoredNavigation(body);
  wrapTables(body);
  walk(body, (node) => {
    if (node.tagName !== 'img') return;
    setAttribute(node, 'loading', 'lazy');
    setAttribute(node, 'decoding', 'async');
    if (getAttribute(node, 'alt') === undefined) {
      const source = getAttribute(node, 'src') ?? 'image';
      setAttribute(node, 'alt', decodeURIComponent(path.posix.basename(source.split(/[?#]/)[0])));
    }
  });
  configureLightboxLinks(body, outputPagePath);

  return {
    body: body.childNodes.map(serializeOuter).join(''),
    document,
  };
}

function configureLightboxLinks(root, outputPagePath) {
  const previewGroups = new Map();
  walk(root, (node) => {
    if (node.tagName !== 'a') return;
    const image = node.childNodes?.find((child) => child.tagName === 'img');
    const href = getAttribute(node, 'href');
    if (!image || !href || !/\.(?:png|jpe?g|svg|webp|gif|avif)(?:[?#]|$)/i.test(href)) return;

    const caption = getAttribute(image, 'alt') || getAttribute(node, 'title') || 'Full-size image';
    let table = node.parentNode;
    while (table && table.tagName !== 'table') table = table.parentNode;
    let group = outputPagePath;
    if (getAttribute(table ?? {}, 'class')?.split(/\s+/).includes('image-preview-row')) {
      if (!previewGroups.has(table)) previewGroups.set(table, previewGroups.size + 1);
      group += '#preview-' + previewGroups.get(table);
      if (getAttribute(table, 'dir') === 'rtl') setAttribute(node, 'data-lightbox-direction', 'rtl');
    }
    setAttribute(node, 'data-lightbox', group);
    setAttribute(node, 'data-lightbox-caption', caption);
    setAttribute(node, 'aria-haspopup', 'dialog');
    setAttribute(node, 'aria-label', `Open full-size image: ${caption}`);
  });
}

function pageShell(outputPagePath, title, body) {
  const homeHref = relativeOutputHref(outputPagePath, 'index.html');
  const projectThemeHref = relativeOutputHref(outputPagePath, SITE_FILES[0].output);
  const lightboxHref = relativeOutputHref(outputPagePath, SITE_FILES[1].output);
  const escapedTitle = escapeHtml(title);
  const documentTitle = /^the compound$/i.test(title.trim()) ? escapedTitle : `${escapedTitle} · The Compound`;
  const watchMetadata = WATCH_MODE ? `  <meta name="site-build-id" content="${BUILD_ID}">` : '';
  const watchScript = WATCH_MODE ? `  <script>
    (() => {
      const markerUrl = new URL('/.site-build.json', window.location.href);
      const currentBuild = '${BUILD_ID}';
      window.setInterval(async () => {
        try {
          markerUrl.searchParams.set('check', String(Date.now()));
          const response = await fetch(markerUrl, { cache: 'no-store' });
          if (!response.ok) return;
          const marker = await response.json();
          if (marker.id && marker.id !== currentBuild) window.location.reload();
        } catch { /* The next poll retries while a rebuild is in progress. */ }
      }, 1000);
    })();
  </script>` : '';
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#d9d9d9">
${watchMetadata}
  <title>${documentTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Sans:wdth,wght@62.5..100,100..900&amp;family=Noto+Serif:ital,wght@0,400;0,500;1,400;1,500&amp;display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${projectThemeHref}">
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to content</a>
  <main class="site-content" id="main-content">
    <article class="markdown-content">${body}</article>
  </main>
  <footer class="site-footer"><a href="${homeHref}">The Compound</a> · A planetary world manual</footer>
  <dialog class="lightbox" aria-label="Image viewer" aria-modal="true">
    <div class="lightbox-toolbar">
      <button class="lightbox-previous" type="button" aria-label="Previous image">←</button>
      <span class="lightbox-count" aria-live="polite"></span>
      <button class="lightbox-next" type="button" aria-label="Next image">→</button>
      <button class="lightbox-close" type="button" aria-label="Close image viewer">Close</button>
    </div>
    <figure class="lightbox-figure">
      <img class="lightbox-image" alt="">
      <figcaption class="lightbox-caption"></figcaption>
    </figure>
    <a class="lightbox-direct-link" href="#">Open image directly</a>
  </dialog>
  <script src="${lightboxHref}" defer></script>
${watchScript}
</body>
</html>`;
}

function collectIds(document) {
  const ids = new Set();
  const duplicates = new Set();
  walk(findElement(document, 'body'), (node) => {
    if (!node.tagName) return;
    for (const name of [getAttribute(node, 'id'), getAttribute(node, 'name')]) {
      if (!name) continue;
      if (ids.has(name)) duplicates.add(name);
      ids.add(name);
    }
  });
  return { ids, duplicates };
}

function decodeUrlPathname(pathname) {
  return decodeURIComponent(pathname.replace(/^\/+/, ''));
}

function validateRenderedPages(pageRecords) {
  const idMap = new Map(pageRecords.map((record) => [record.outputPath, collectIds(record.document).ids]));

  for (const record of pageRecords) {
    const currentUrl = new URL(`/${encodePath(record.outputPath)}`, INTERNAL_ORIGIN);
    const { duplicates } = collectIds(record.document);
    if (duplicates.size) {
      errors.push(`Duplicate HTML id(s) in ${record.sourcePath}: ${[...duplicates].join(', ')}`);
    }

    walk(findElement(record.document, 'body'), (node) => {
      if (!node.tagName) return;
      for (const attributeName of ['href', 'src', 'poster', 'data']) {
        const value = getAttribute(node, attributeName);
        if (!value || value.startsWith('//') || hasExternalScheme(value)) continue;

        let url;
        try {
          url = new URL(value, currentUrl);
        } catch {
          errors.push(`Invalid ${attributeName} in ${record.outputPath}: ${value}`);
          continue;
        }
        if (url.origin !== INTERNAL_ORIGIN) continue;

        let destination;
        try {
          destination = decodeUrlPathname(url.pathname);
        } catch {
          errors.push(`Invalid URL encoding in ${record.outputPath}: ${value}`);
          continue;
        }
        if (!destination) destination = 'index.html';
        if (url.pathname.endsWith('/')) destination = path.posix.join(destination, 'index.html');

        const absoluteDestination = path.resolve(OUTPUT, ...destination.split('/'));
        const outputRoot = `${OUTPUT}${path.sep}`;
        if (absoluteDestination !== OUTPUT && !absoluteDestination.startsWith(outputRoot)) {
          errors.push(`Output URL escapes web/public/ in ${record.outputPath}: ${value}`);
          continue;
        }
        if (!existsSync(absoluteDestination) || !statSync(absoluteDestination).isFile()) {
          errors.push(`Missing generated target from ${record.outputPath}: ${value}`);
          continue;
        }

        if (url.hash && destination.toLowerCase().endsWith('.html')) {
          let fragment;
          try {
            fragment = decodeURIComponent(url.hash.slice(1));
          } catch {
            errors.push(`Invalid fragment in ${record.outputPath}: ${value}`);
            continue;
          }
          const destinationIds = idMap.get(destination);
          if (destinationIds && !destinationIds.has(fragment)) {
            errors.push(`Missing fragment #${fragment} from ${record.outputPath} in ${destination}`);
          }
        }
      }
    });
  }
}

function safeResetOutput() {
  if (existsSync(OUTPUT) && lstatSync(OUTPUT).isSymbolicLink()) {
    throw new Error('Refusing to replace web/public/: it is a symbolic link.');
  }
  rmSync(OUTPUT, { recursive: true, force: true });
  mkdirSync(OUTPUT, { recursive: true });
}

const preparedPages = sourceMarkdown.map((sourcePath) => {
  const content = readFileSync(path.join(ROOT, sourcePath), 'utf8');
  const tokens = markdown.parse(content, {});
  const title = extractPageTitle(tokens, sourcePath);
  return { sourcePath, outputPath: outputMarkdown.get(canonicalPath(sourcePath)), content, tokens, title };
});

if (preparedPages.length !== sourceMarkdown.length || sourceMarkdown.length === 0) {
  throw new Error('No tracked Markdown files were found, or the page map is incomplete.');
}

safeResetOutput();

for (const assetPath of assetFiles) {
  const target = path.join(OUTPUT, ...assetPath.split('/'));
  mkdirSync(path.dirname(target), { recursive: true });
  copyFileSync(path.join(ROOT, assetPath), target);
}

for (const { source: sourcePath, output: outputPath } of SITE_FILES) {
  const target = path.join(OUTPUT, ...outputPath.split('/'));
  mkdirSync(path.dirname(target), { recursive: true });
  copyFileSync(path.join(ROOT, sourcePath), target);
}

const pageRecords = [];
for (const page of preparedPages) {
  const env = {};
  const rendered = markdown.renderer.render(page.tokens, markdown.options, env);
  const rewritten = sanitizeAndRewrite(rendered, page.sourcePath, page.outputPath);
  const html = pageShell(page.outputPath, page.title, rewritten.body);
  const target = path.join(OUTPUT, ...page.outputPath.split('/'));
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, html, 'utf8');
  pageRecords.push({ ...page, document: parse(html) });
}

validateRenderedPages(pageRecords);

for (const page of preparedPages) {
  if (!existsSync(path.join(OUTPUT, ...page.outputPath.split('/')))) {
    errors.push(`Markdown page was not generated: ${page.sourcePath}`);
  }
}
for (const assetPath of assetFiles) {
  const outputAsset = path.join(OUTPUT, ...assetPath.split('/'));
  if (!existsSync(outputAsset) || statSync(outputAsset).size !== statSync(path.join(ROOT, assetPath)).size) {
    errors.push(`Local asset was not copied completely: ${assetPath}`);
  }
}

if (errors.length) {
  console.error(`Site build found ${errors.length} issue(s):`);
  for (const error of [...new Set(errors)]) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  if (WATCH_MODE) {
    writeFileSync(path.join(OUTPUT, '.site-build.json'), JSON.stringify({ id: BUILD_ID }), 'utf8');
  }
  const totalBytes = assetFiles.reduce((size, file) => size + statSync(path.join(ROOT, file)).size, 0);
  console.log(`Built ${preparedPages.length} Markdown pages and copied ${assetFiles.length} local assets.`);
  console.log(`Copied asset size: ${(totalBytes / 1024 / 1024).toFixed(1)} MiB.`);
  console.log(`Output: ${path.relative(ROOT, OUTPUT)}/`);
  console.log('Internal pages, anchors, and local assets validated.');
}
