import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitepress';
import { buildSrcExclude, createNavigation, SECTIONS } from './navigation.js';
import { createSourceLinkResolver, writeSourcePages } from './sources.mjs';
import { SITE } from './site.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const configPath = fileURLToPath(import.meta.url);
// Regenerated here, on every config load, so the pages exist before VitePress looks for markdown.
writeSourcePages(root, SITE);
const { nav, sidebar } = createNavigation(root);
const toSourcePage = createSourceLinkResolver(root);

const isSolutionFile = (file) => /[cm]?[jt]s$/.test(file);
const within = (directory, file) => {
  const relative = path.relative(root, file);
  return (
    !relative.startsWith('..') &&
    !path.isAbsolute(relative) &&
    relative.startsWith(`${directory}${path.sep}`) &&
    !relative
      .split(path.sep)
      .some((part) => part.startsWith('.') || part === 'node_modules' || part === 'dist')
  );
};
const isPublished = (file) => SECTIONS.some((section) => within(section.dir, file));

export default defineConfig({
  title: SITE.title,
  description: SITE.description,
  base: SITE.base,

  // Only the published sections are part of the site; see SECTIONS in navigation.js.
  srcExclude: buildSrcExclude(root),
  // A folder's README.md is its landing page: serve it at the folder URL, where the sidebar points.
  rewrites: (id) => id.replace(/(^|\/)README\.md$/, '$1index.md'),
  sitemap: { hostname: SITE.hostname },
  lastUpdated: true,
  // A dead link fails the build instead of shipping a 404.
  ignoreDeadLinks: false,

  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: `${SITE.base}favicon.svg` }]],

  vite: {
    // Do not reload the dev page for files written by a production build.
    server: { watch: { ignored: ['**/.vitepress/dist/**'] } },
    plugins: [
      {
        name: 'refresh-site-navigation',
        configureServer(server) {
          // Adding or removing a page or solution changes the navigation and the list of source
          // pages. Touching the config file makes VitePress reload both.
          const refresh = (file) => {
            if (isPublished(file) && /\.(md|[cm]?[jt]s)$/i.test(file))
              server.watcher.emit('change', configPath);
          };
          server.watcher.on('add', refresh);
          server.watcher.on('unlink', refresh);

          // A source page shows its file through a snippet import, so only that page needs a re-render.
          server.watcher.on('change', (file) => {
            if (!isSolutionFile(file) || !isPublished(file)) return;
            const page = server.moduleGraph.getModuleById(
              path.join(root, 'source', path.relative(root, file).replace(/[cm]?[jt]s$/, '.md'))
            );
            if (!page) return;
            server.moduleGraph.invalidateModule(page);
            server.ws.send({ type: 'full-reload' });
          });
        },
      },
    ],
  },

  themeConfig: {
    nav,
    sidebar,
    socialLinks: [{ icon: 'github', link: SITE.repo }],
    search: { provider: 'local', options: { detailedView: true } },
    editLink: {
      pattern: `${SITE.repo}/edit/${SITE.branch}/:path`,
      text: 'Edit this page on GitHub',
    },
    lastUpdated: { text: 'Last updated' },
    outline: { level: [2, 3], label: 'On this page' },
    footer: {
      message: `Released under the <a href="${SITE.repo}/blob/${SITE.branch}/LICENSE">MIT License</a>`,
      copyright: `Copyright © ${new Date().getFullYear()} ${SITE.author}`,
    },
  },

  markdown: {
    toc: { level: [2, 3] },
    html: false,
    lineNumbers: true,
    // The `.cjs` HackerRank solutions are plain JavaScript to the highlighter.
    languageAlias: { cjs: 'javascript' },
    theme: {
      light: 'github-light',
      dark: 'github-dark',
    },
    config(md) {
      md.core.ruler.push('strip_html_comments', (state) => {
        const tokens = state.tokens;
        for (let i = 0; i < tokens.length; i++) {
          const token = tokens[i];
          if (token.type === 'inline' && token.children) {
            token.children = token.children.filter((child) => {
              if (child.type === 'text') {
                const c = child.content.trim();
                if (c.startsWith('<!--') && c.endsWith('-->')) return false;
              }
              return true;
            });
          }
        }
      });

      // The raw solution files are not published, so a link such as `./word-ladder.ts` is pointed at
      // the page that shows that file instead.
      md.core.ruler.after('inline', 'link_solution_files', (state) => {
        const fromDir = path.posix.dirname(state.env.relativePath ?? '');
        for (const block of state.tokens) {
          if (block.type !== 'inline' || !block.children) continue;
          for (const token of block.children) {
            if (token.type !== 'link_open') continue;
            const page = toSourcePage(token.attrGet('href'), fromDir);
            if (page) token.attrSet('href', page);
          }
        }
      });
    },
  },
});
