import fs from 'node:fs';
import path from 'node:path';
import { collectSources, SOURCE_ROOTS, SOURCE_ROUTE } from './sources.mjs';

/** Folders that are published as site sections, in top-nav order. Nothing else in the repo becomes a page. */
export const SECTIONS = [
  { dir: 'knowledges', text: 'Knowledge Base' },
  { dir: 'interview-questions', text: 'Interview Questions' },
  { dir: 'codespaces', text: 'Algorithms & DS' },
];

/**
 * Optional hand-ordering for a directory whose flat list is hard to scan.
 *
 * Keys are directories (repo-relative). A group lists files of that directory in the order they should
 * appear, each as `file` or `[file, sidebar label]`; a label given here replaces the page's own title.
 * Files not named in any group still follow after them in the usual order, so a new file is never hidden.
 */
const CURATED = {
  knowledges: [
    { text: 'Start here', items: [['0. web-developer-todo.md', 'Web Developer TODO List']] },
    {
      text: 'Web fundamentals',
      items: [
        '1. loading-a-website.md',
        '2. javascript-execution.md',
        ['nodejs-vs-browserjs.md', 'Node.js vs Browser JS'],
        '3. web-performance.md',
        '9. rendering-strategies.md',
      ],
    },
    {
      text: 'Frontend technologies',
      items: [
        ['4. module-systems.md', 'Module Systems'],
        ['5. react.md', 'React'],
        ['6. typescript.md', 'TypeScript'],
        ['7. bundler.md', 'Bundlers'],
        ['DOM-comparison.md', 'Real DOM vs Shadow DOM vs Virtual DOM'],
      ],
    },
    {
      text: 'Design systems',
      items: [['design-system.md', 'Design System Roadmap']],
    },
    {
      text: 'Architecture',
      items: [
        ['8. microfrontend-with-webcomponents.md', 'Micro-Frontends with Web Components'],
        ['microfrontend.md', 'Micro-Frontends'],
        ['webpack-vs-vite.md', 'Webpack vs Vite'],
      ],
    },
    {
      text: 'Security',
      items: ['Security Fundamentals.md', 'Authentication-vs-authorization.md'],
    },
  ],
  'interview-questions': [
    {
      text: 'By topic',
      items: [
        ['react.md', 'React'],
        ['javascript.md', 'JavaScript'],
        ['typescript.md', 'TypeScript'],
        ['nodejs.md', 'Node.js'],
        ['htmlcss.md', 'HTML & CSS'],
        ['network-and-security.md', 'Network & Security'],
        ['operation-system.md', 'Operating Systems'],
        ['design-patterns.md', 'Design Patterns'],
        ['ai.md', 'AI'],
        ['general.md', 'General'],
      ],
    },
    {
      text: 'Frontend practice',
      items: [
        ['fe-techniques.md', 'FE Techniques'],
        ['state-management.md', 'State Management'],
        ['behavioral-questions.md', 'Behavioral Questions'],
        ['microfrontend.md', 'Micro-Frontends'],
      ],
    },
  ],
};

/** Sidebar labels for pages outside a curated group, by repo-relative path. */
const PAGE_LABELS = {
  'interview-questions/resources/interview-questions.md': 'All questions (combined)',
  'interview-questions/resources/external-urls.md': 'External links',
  'interview-questions/frontend-scenarios/13-ab-testing.md': '13 A/B Testing',
  'interview-questions/frontend-scenarios/16-live-tracking-map.md': '16 Live Tracking Map',
  'interview-questions/frontend-scenarios/17-modal-dialog.md': '17 Modal Dialog',
  'interview-questions/frontend-scenarios/18-tabs.md': '18 Tabs',
  'interview-questions/frontend-scenarios/19-file-explorer.md': '19 File Explorer',
  'interview-questions/frontend-scenarios/20-image-carousel.md': '20 Image Carousel',
  'interview-questions/frontend-scenarios/21-transfer-list.md': '21 Transfer List',
  'interview-questions/frontend-scenarios/22-star-rating.md': '22 Star Rating',
  'interview-questions/frontend-scenarios/23-data-table.md': '23 Data Table',
  'interview-questions/frontend-scenarios/24-load-more-feed.md': '24 Load More Feed',
  'interview-questions/frontend-scenarios/25-crud-screen.md': '25 CRUD Screen',
  'interview-questions/frontend-scenarios/26-chart-from-fetch.md': '26 Chart From Fetch',
  'interview-questions/frontend-scenarios/27-like-button.md': '27 Like Button',
  'interview-questions/frontend-scenarios/28-auth-code-input.md': '28 Auth Code Input',
  'interview-questions/frontend-scenarios/29-form-validation.md': '29 Form Validation',
  'interview-questions/frontend-scenarios/30-dependent-form-fields.md':
    '30 Dependent Form Fields',
  'interview-questions/frontend-scenarios/31-drag-selection.md': '31 Drag Selection',
  'interview-questions/frontend-scenarios/32-nested-checkboxes.md': '32 Nested Checkboxes',
  'interview-questions/frontend-scenarios/33-stopwatch-and-clock.md': '33 Stopwatch and Clock',
  'interview-questions/frontend-scenarios/34-progress-bars.md': '34 Progress Bars',
  'interview-questions/frontend-scenarios/35-undo-redo-counter.md': '35 Undo Redo Counter',
  'interview-questions/frontend-scenarios/36-timed-state-machines.md':
    '36 Traffic Light and Grid Lights',
  'interview-questions/frontend-scenarios/37-tic-tac-toe.md': '37 Tic-Tac-Toe',
  'interview-questions/frontend-scenarios/38-connect-four.md': '38 Connect Four',
  'interview-questions/frontend-scenarios/39-memory-game.md': '39 Memory Game',
  'interview-questions/frontend-scenarios/40-wordle.md': '40 Wordle',
  'interview-questions/frontend-scenarios/41-whack-a-mole.md': '41 Whack-a-Mole',
  'interview-questions/frontend-scenarios/42-holy-grail-and-tweet-card.md':
    '42 Holy Grail and Tweet Card',
};

/** Folder names whose display name is better stated than derived. */
const FOLDER_LABELS = { 'codespaces/algorithms/Backtracking/n-queens': 'N-Queens' };

const OVERVIEW_FILE = /^(index|readme)\.md$/i;
const MAX_TITLE_LENGTH = 60;
/** Groups longer than this start collapsed; the group holding the current page opens by itself. */
const COLLAPSE_ABOVE = 10;
const MINOR_WORDS = new Set([
  'and',
  'or',
  'of',
  'the',
  'vs',
  'a',
  'an',
  'in',
  'on',
  'to',
  'for',
  'with',
]);
const ACRONYMS = new Set([
  'spa',
  'ui',
  'api',
  'css',
  'html',
  'http',
  'https',
  'sql',
  'json',
  'dom',
]);
const EMOJI = /[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu;

const natural = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
const isOverview = (name) => OVERVIEW_FILE.test(name);
const isSkippedDir = (name) =>
  name.startsWith('.') || name === 'node_modules' || name.startsWith('[');

/** `jump-game-2`, `DynamicProgram` and `Graphs and matrices` -> readable names. */
export function label(name) {
  return name
    .replace(/\.md$/i, '')
    .replace(/[-_]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .trim()
    .split(/\s+/)
    .map((word, index) => {
      if (ACRONYMS.has(word)) return word.toUpperCase();
      return /^[a-z]/.test(word) && (index === 0 || !MINOR_WORDS.has(word))
        ? word[0].toUpperCase() + word.slice(1)
        : word;
    })
    .join(' ');
}

function cleanTitle(title) {
  return title.replace(/[`*_]/g, '').replace(EMOJI, '').replace(/\s+/g, ' ').trim();
}

function describePage(file, name, relativePath) {
  const source = fs.readFileSync(file, 'utf8');
  const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---/.exec(source)?.[1] ?? '';
  const declared = /^title:\s*(.+)$/m
    .exec(frontmatter)?.[1]
    ?.trim()
    .replace(/^["']|["']$/g, '');
  const heading = /^#\s+(.+)$/m.exec(source)?.[1];
  // A long heading (a whole interview question) reads badly in a sidebar; fall back to the file name.
  const title =
    PAGE_LABELS[relativePath] ?? (cleanTitle(declared ?? '') || cleanTitle(heading ?? ''));
  return {
    text: title.length > MAX_TITLE_LENGTH || !title ? label(name) : title,
    // The standard VitePress opt-out: a page with `sidebar: false` stays reachable but unlisted.
    listed: !/^sidebar:\s*false/m.test(frontmatter),
  };
}

/** Same URL VitePress derives from a file: `a/b.md` -> `/a/b`, `a/index.md` and `a/README.md` -> `/a/`. */
export function routeOf(relativePath) {
  const parts = relativePath.split('/');
  const file = parts.pop().replace(/\.md$/i, '');
  const directory = parts.map(encodeURIComponent).join('/');
  if (OVERVIEW_FILE.test(`${file}.md`)) return `/${directory ? `${directory}/` : ''}`;
  return `/${[directory, encodeURIComponent(file)].filter(Boolean).join('/')}`;
}

function collect(root, relativeDir, sourcesByDir) {
  const directory = path.join(root, relativeDir);
  const entries = fs.readdirSync(directory, { withFileTypes: true });
  const pages = entries
    .filter((entry) => entry.isFile() && /\.md$/i.test(entry.name) && !entry.name.startsWith('['))
    .map((entry) => entry.name);
  const sourceFiles = sourcesByDir.get(relativeDir) ?? [];
  const pagePath = (name) => `${relativeDir}/${name}`;
  const describe = (relativePath) =>
    sourceFiles.find((source) => source.relativePath === relativePath) ??
    describePage(path.join(root, relativePath), path.basename(relativePath), relativePath);
  const item = (relativePath, text) => {
    const found = describe(relativePath);
    return { text: text ?? found.text, link: found.link ?? routeOf(relativePath) };
  };
  const group = (text, items, link) => ({
    text,
    ...(link ? { link } : {}),
    collapsed: items.length > COLLAPSE_ABOVE,
    items,
  });

  const items = [];
  const shown = new Set();
  const add = (entry) => {
    shown.add(entry.link);
    items.push(entry);
  };
  const addable = (relativePath) => {
    const found = describe(relativePath);
    return !shown.has(found.link ?? routeOf(relativePath)) && found.listed !== false;
  };

  for (const name of pages.filter(isOverview).sort(natural)) {
    if (describe(pagePath(name)).listed) add(item(pagePath(name)));
  }
  for (const curated of CURATED[relativeDir] ?? []) {
    const members = curated.items
      .map((entry) => (Array.isArray(entry) ? entry : [entry]))
      .filter(([name]) => pages.includes(name))
      .map(([name, text]) => item(pagePath(name), text));
    if (!members.length) continue;
    members.forEach((member) => shown.add(member.link));
    items.push(group(curated.text, members));
  }
  const folders = [];
  const subfolders = entries
    .filter((entry) => entry.isDirectory() && !isSkippedDir(entry.name))
    .sort((a, b) => natural(a.name, b.name));
  for (const entry of subfolders) {
    const childDir = pagePath(entry.name);
    const children = collect(root, childDir, sourcesByDir);
    if (!children.length) continue;
    // `foo.md` beside `foo/` is one topic: its page becomes the heading link of the folder's group.
    const sibling = pages.find((name) => name.replace(/\.md$/i, '') === entry.name);
    const relativeSibling = sibling ? pagePath(sibling) : null;
    if (relativeSibling) shown.add(routeOf(relativeSibling));
    folders.push(
      group(
        FOLDER_LABELS[childDir] ??
          (relativeSibling ? describe(relativeSibling).text : label(entry.name)),
        children,
        relativeSibling ? routeOf(relativeSibling) : undefined
      )
    );
  }
  for (const name of pages.filter((name) => !isOverview(name)).sort(natural)) {
    if (addable(pagePath(name))) add(item(pagePath(name)));
  }
  for (const source of sourceFiles) {
    if (addable(source.relativePath)) add(item(source.relativePath));
  }
  return [...items, ...folders];
}

/**
 * Markdown and code outside the published sections (README, CONTRIBUTING, docs/, scripts/, ...) is not
 * part of the site. `srcExclude` is a deny list, so derive it from whatever else sits at the repo root.
 */
export function buildSrcExclude(root) {
  const published = new Set([
    ...SECTIONS.map((section) => section.dir),
    SOURCE_ROUTE.slice(1),
    'index.md',
  ]);
  return fs
    .readdirSync(root)
    .filter((name) => !name.startsWith('.') && !published.has(name))
    .filter((name) => fs.statSync(path.join(root, name)).isDirectory() || /\.md$/i.test(name))
    .map((name) => (/\.md$/i.test(name) ? name : `${name}/**`));
}

export function createNavigation(root) {
  const sourcesByDir = new Map();
  for (const source of collectSources(root)) {
    const directory = path.posix.dirname(source.relativePath);
    sourcesByDir.set(directory, [...(sourcesByDir.get(directory) ?? []), source]);
  }
  const sidebar = Object.fromEntries(
    SECTIONS.map((section) => [`/${section.dir}/`, collect(root, section.dir, sourcesByDir)])
  );
  // Solution pages live under /source/ but are browsed with the sidebar of the section holding the code.
  sidebar[SOURCE_ROUTE + '/'] = sidebar[`/${SOURCE_ROOTS[0]}/`];
  const nav = [{ text: 'Home', link: '/' }].concat(
    SECTIONS.map((section) => ({
      text: section.text,
      link: `/${section.dir}/`,
      // VitePress highlights a nav link only on its exact page by default: keep it lit on every page
      // of the section (for the code's section, that includes its solution pages under /source/).
      activeMatch: SOURCE_ROOTS.includes(section.dir)
        ? `^(${SOURCE_ROUTE})?/${section.dir}/`
        : `^/${section.dir}/`,
    }))
  );
  return { nav, sidebar };
}
