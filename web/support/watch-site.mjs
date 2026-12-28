import { spawn } from 'node:child_process';
import { readdirSync, statSync, watch } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUTPUT = path.join(ROOT, 'web', 'public');
const BUILD_SCRIPT = path.join(ROOT, 'web', 'support', 'build-site.mjs');
const PREVIEW_SCRIPT = path.join(ROOT, 'web', 'support', 'serve-site.mjs');
const IGNORE_NAMES = new Set(['.git', 'node_modules']);
const watchers = new Map();

let buildProcess = null;
let previewProcess = null;
let buildTimer = null;
let buildAgain = false;
let stopping = false;

function ignoredDirectory(directory) {
  return directory === OUTPUT || directory.startsWith(`${OUTPUT}${path.sep}`);
}

function watchTree(directory) {
  if (watchers.has(directory) || ignoredDirectory(directory)) return;

  let entries;
  try {
    entries = readdirSync(directory, { withFileTypes: true });
  } catch {
    return;
  }

  const watcher = watch(directory, (eventType, filename) => {
    if (stopping) return;
    const name = filename?.toString();
    const changedPath = name ? path.resolve(directory, name) : null;
    if (changedPath && ignoredDirectory(changedPath)) return;
    if (name && IGNORE_NAMES.has(name)) return;

    if (eventType === 'rename' && changedPath) {
      try {
        if (statSync(changedPath).isDirectory()) watchTree(changedPath);
      } catch {
        // A removed file or directory needs no new watcher.
      }
    }
    scheduleBuild();
  });
  watcher.on('error', (error) => {
    console.error(`Stopped watching ${path.relative(ROOT, directory)}: ${error.message}`);
    watcher.close();
    watchers.delete(directory);
  });
  watchers.set(directory, watcher);

  for (const entry of entries) {
    if (!entry.isDirectory() || IGNORE_NAMES.has(entry.name)) continue;
    const child = path.join(directory, entry.name);
    if (!ignoredDirectory(child)) watchTree(child);
  }
}

function startPreview() {
  if (previewProcess || stopping) return;
  previewProcess = spawn(process.execPath, [PREVIEW_SCRIPT], {
    cwd: ROOT,
    env: process.env,
    stdio: 'inherit',
  });
  previewProcess.once('error', (error) => {
    console.error(`Could not start the preview server: ${error.message}`);
    previewProcess = null;
  });
  previewProcess.once('exit', (code, signal) => {
    previewProcess = null;
    if (!stopping && (code !== 0 || signal)) {
      console.error('The preview server stopped. Source watching will continue.');
    }
  });
}

function runBuild() {
  if (stopping) return;
  if (buildProcess) {
    buildAgain = true;
    return;
  }

  buildProcess = spawn(process.execPath, [BUILD_SCRIPT], {
    cwd: ROOT,
    env: { ...process.env, SITE_WATCH: '1' },
    stdio: 'inherit',
  });
  buildProcess.once('error', (error) => {
    console.error(`Could not start the site build: ${error.message}`);
    buildProcess = null;
  });
  buildProcess.once('exit', (code) => {
    buildProcess = null;
    if (code === 0) startPreview();
    else console.error('Build failed; watching for the next change.');

    if (buildAgain && !stopping) {
      buildAgain = false;
      scheduleBuild();
    }
  });
}

function scheduleBuild() {
  if (buildTimer) clearTimeout(buildTimer);
  buildTimer = setTimeout(() => {
    buildTimer = null;
    runBuild();
  }, 400);
}

function stop() {
  if (stopping) return;
  stopping = true;
  if (buildTimer) clearTimeout(buildTimer);
  for (const watcher of watchers.values()) watcher.close();
  buildProcess?.kill('SIGTERM');
  previewProcess?.kill('SIGTERM');
  console.log('\nStopped site watch.');
}

process.on('SIGINT', stop);
process.on('SIGTERM', stop);

watchTree(ROOT);
console.log('Watching project files. Building the site and starting the preview…');
runBuild();
