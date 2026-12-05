import fs from 'node:fs';
import path from 'node:path';

const hiddenOrGenerated = (name) => name.startsWith('.') || name === 'node_modules' || name === 'dist';
const markdownFile = (name) => /\.md$/i.test(name);
const overviewFile = (name) => /^(index|readme)\.md$/i.test(name);
const naturalOrder = (a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });

function label(name) {
  return name
    .replace(/\.md$/i, '')
    .replace(/[-_]/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\b[a-z]/g, (letter) => letter.toUpperCase());
}

function title(filePath, name) {
  const content = fs.readFileSync(filePath, 'utf8');
  const heading = content.match(/^#\s+(.+)$/m);
  return heading?.[1].trim() || (/^index\.md$/i.test(name) ? 'Overview' : label(name));
}

function route(parts) {
  const filename = parts.at(-1);
  const directory = parts.slice(0, -1).map(encodeURIComponent).join('/');
  if (/^index\.md$/i.test(filename)) return directory ? `/${directory}/` : '/';
  return `/${[directory, encodeURIComponent(filename.replace(/\.md$/i, ''))].filter(Boolean).join('/')}`;
}

function collect(directory, parts = []) {
  const entries = fs.readdirSync(directory, { withFileTypes: true });
  const files = entries
    .filter((entry) => entry.isFile() && markdownFile(entry.name))
    .sort((a, b) => {
      const overviewDifference = Number(overviewFile(b.name)) - Number(overviewFile(a.name));
      return overviewDifference || naturalOrder(a.name, b.name);
    })
    .map((entry) => ({
      text: parts.length === 0 && /^index\.md$/i.test(entry.name)
        ? 'Home'
        : title(path.join(directory, entry.name), entry.name),
      link: route([...parts, entry.name]),
    }));
  const folders = entries
    .filter((entry) => entry.isDirectory() && !hiddenOrGenerated(entry.name))
    .sort((a, b) => naturalOrder(a.name, b.name))
    .map((entry) => {
      const children = collect(path.join(directory, entry.name), [...parts, entry.name]);
      if (!children.length) return null;
      return { text: label(entry.name), items: children };
    })
    .filter(Boolean);
  return [...files, ...folders];
}

function firstLink(items) {
  for (const item of items) {
    if (item.link) return item.link;
    const link = firstLink(item.items);
    if (link) return link;
  }
}

export function createNavigation(root) {
  const items = collect(root);
  const nav = [{ text: 'Home', link: '/' }];
  for (const item of items) {
    if (item.items) nav.push({ text: item.text, link: firstLink(item.items) });
  }
  return { nav, sidebar: items };
}
