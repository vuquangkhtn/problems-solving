import fs from 'node:fs';
import path from 'node:path';

/**
 * Source files that are rendered as readable pages on the site. See writeSourcePages().
 */
export const SOURCE_ROOTS = ['codespaces'];
export const SOURCE_ROUTE = '/source';

const SOURCE_EXTENSION = /\.(ts|js|mjs|cjs)$/;
const NOT_A_SOURCE = /\.(test|spec|d)\.[cm]?[jt]s$/;
const GENERIC_NAME = /^(index|code|solution|main)$/;
const LANGUAGE = { '.ts': 'ts', '.mts': 'ts', '.js': 'js', '.mjs': 'js', '.cjs': 'js' };

const natural = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });

/** A file counts as a solution only when it holds code; TODO stubs (empty or link-only) stay off the site. */
function hasCode(source) {
  return (
    source
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/^\s*\/\/.*$/gm, '')
      .replace(/^\s*export\s*\{\s*\};?\s*$/gm, '')
      .trim() !== ''
  );
}

/** First link in the leading comment, which is where solutions cite their problem statement. */
function findReference(source) {
  for (const line of source.split('\n').slice(0, 5)) {
    if (!/^\s*(\/\/|\/\*|\*)/.test(line)) break;
    const url = line.match(/https?:\/\/[^\s'")]+/);
    if (url) return url[0];
  }
  return null;
}

function describe(relativePath, source) {
  const extension = path.extname(relativePath);
  const segments = relativePath.slice(0, -extension.length).split('/');
  const file = segments.at(-1) + extension;
  // `index.ts` and `code.ts` are too generic to be told apart in a sidebar.
  const text = GENERIC_NAME.test(segments.at(-1)) ? `${segments.at(-2)}/${file}` : file;
  const isIndex = segments.at(-1) === 'index';
  const route = (isIndex ? segments.slice(0, -1) : segments).map(encodeURIComponent).join('/');
  return {
    relativePath,
    source,
    extension,
    language: LANGUAGE[extension] ?? 'txt',
    text,
    reference: findReference(source),
    slug: segments.join('/'),
    link: `${SOURCE_ROUTE}/${route}${isIndex ? '/' : ''}`,
  };
}

/** Every publishable source file under SOURCE_ROOTS, in natural path order. */
export function collectSources(root) {
  const sources = [];
  const walk = (relativeDir) => {
    const entries = fs.readdirSync(path.join(root, relativeDir), { withFileTypes: true });
    for (const entry of [...entries].sort((a, b) => natural(a.name, b.name))) {
      const relativePath = `${relativeDir}/${entry.name}`;
      if (entry.isDirectory()) {
        if (!entry.name.startsWith('.') && entry.name !== 'node_modules') walk(relativePath);
      } else if (SOURCE_EXTENSION.test(entry.name) && !NOT_A_SOURCE.test(entry.name)) {
        const source = fs.readFileSync(path.join(root, relativePath), 'utf8');
        if (hasCode(source)) sources.push(describe(relativePath, source));
      }
    }
  };
  for (const dir of SOURCE_ROOTS) {
    if (fs.existsSync(path.join(root, dir))) walk(dir);
  }
  return sources;
}

/** Page file for a source, e.g. `source/codespaces/algorithms/Heap/MaxHeap.ts` -> `…/MaxHeap.md`. */
function pageFile(source) {
  return `${SOURCE_ROUTE.slice(1)}/${source.slug}${source.slug.endsWith('/index') ? '/index' : ''}.md`;
}

/**
 * Writes one page per source file into `source/`. That folder is git-ignored and rebuilt on every config
 * load, so a solution file shows up on the site as soon as it is saved:
 *
 *   codespaces/algorithms/Greedy/jump-game-2.ts  ->  /source/codespaces/algorithms/Greedy/jump-game-2
 *
 * The `/source/` prefix keeps these URLs clear of the real file paths. Without it the dev server answers
 * an extensionless URL such as `/…/Greedy/jump-game-2` with the raw `jump-game-2.ts` module.
 */
export function writeSourcePages(root, site) {
  const pages = new Map(
    collectSources(root).map((source) => [pageFile(source), renderSourcePage(source, site)])
  );
  for (const [file, content] of pages) {
    const target = path.join(root, file);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    // Unchanged pages are left alone so the dev server's watcher sees no events.
    if (fs.existsSync(target) && fs.readFileSync(target, 'utf8') === content) continue;
    fs.writeFileSync(target, content);
  }
  const prune = (relativeDir) => {
    for (const entry of fs.readdirSync(path.join(root, relativeDir), { withFileTypes: true })) {
      const relativePath = `${relativeDir}/${entry.name}`;
      if (entry.isDirectory()) prune(relativePath);
      else if (/\.md$/.test(entry.name) && !pages.has(relativePath))
        fs.unlinkSync(path.join(root, relativePath));
    }
    if (!fs.readdirSync(path.join(root, relativeDir)).length)
      fs.rmdirSync(path.join(root, relativeDir));
  };
  const generated = SOURCE_ROUTE.slice(1);
  if (fs.existsSync(path.join(root, generated))) prune(generated);
}

function renderSourcePage(source, site) {
  const fileUrl = `${site.repo}/blob/${site.branch}/${source.relativePath
    .split('/')
    .map(encodeURIComponent)
    .join('/')}`;
  // `<<<` is VitePress's snippet import (`@/` is the repo root): the code is read from disk each time the
  // page renders, so the page never goes stale. The `v-pre` container keeps Vue from evaluating `{{ }}`
  // inside the solution.
  return [
    '---',
    `title: ${JSON.stringify(source.text)}`,
    `description: ${JSON.stringify(`Source of ${source.relativePath}`)}`,
    '---',
    '',
    `# ${source.text}`,
    '',
    `- [View source on GitHub](${fileUrl})`,
    ...(source.reference
      ? [`- [${describeReference(source.reference)}](${source.reference})`]
      : []),
    '',
    '::: v-pre',
    `<<< @/${source.relativePath}`,
    ':::',
    '',
  ].join('\n');
}

function describeReference(url) {
  if (/leetcode\.com/.test(url)) return 'Problem on LeetCode';
  if (/hackerrank\.com/.test(url)) return 'Problem on HackerRank';
  return 'Reference';
}

/**
 * Resolves a markdown link that points at a solution file (e.g. `./word-ladder.ts`) to the page that
 * shows it. Returns null for anything else. `fromDir` is the directory of the page containing the link.
 */
export function createSourceLinkResolver(root) {
  const routes = new Map(
    collectSources(root).map((source) => [
      source.relativePath.slice(0, -source.extension.length),
      source.link,
    ])
  );
  return (href, fromDir) => {
    const match = /^(\.\.?\/[^#?]*|\/[^#?]*)\.(?:ts|js|mjs|cjs)([?#].*)?$/.exec(href ?? '');
    if (!match) return null;
    const target = match[1].startsWith('/')
      ? match[1].slice(1)
      : path.posix.normalize(path.posix.join(fromDir, decodeURIComponent(match[1])));
    const link = routes.get(target);
    return link ? link + (match[2] ?? '') : null;
  };
}
