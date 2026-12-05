import { defineConfig } from 'vitepress';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createNavigation } from './navigation.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const configPath = fileURLToPath(import.meta.url);
const { nav, sidebar } = createNavigation(root);

export default defineConfig({
  title: 'Software Engineer Interview',
  description: 'Comprehensive knowledge base for software engineering interviews',
  base: '/problems-solving/',
  ignoreDeadLinks: true,

  vite: {
    plugins: [{
      name: 'refresh-markdown-navigation',
      configureServer(server) {
        const refresh = (file) => {
          const relative = path.relative(root, file);
          if (relative.startsWith('..') || path.isAbsolute(relative)) return;
          if (relative.split(path.sep).some((part) => part.startsWith('.') || part === 'node_modules' || part === 'dist')) return;
          if (/\.md$/i.test(file)) server.watcher.emit('change', configPath);
        };
        server.watcher.on('add', refresh);
        server.watcher.on('unlink', refresh);
      },
    }],
  },

  themeConfig: {
    nav,
    sidebar,
    socialLinks: [{ icon: 'github', link: 'https://github.com/vuquangkhtn/problems-solving' }],
    search: { provider: 'local' },
    footer: {
      message: 'Software Engineer Interview Preparation',
      copyright: 'Copyright © 2024',
    },
  },

  markdown: {
    toc: { level: [2, 3] },
    html: false,
    lineNumbers: true,
    theme: {
      light: 'github-light',
      dark: 'github-dark',
    },
    config: (md) => {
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
    },
  },
});
