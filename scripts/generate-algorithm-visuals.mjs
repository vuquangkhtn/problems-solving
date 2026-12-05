import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'codespaces/algorithms/Sortings/images');

function record(frames, values, caption, active = []) {
  frames.push({ values: [...values], caption, active });
}

function bubbleSort() {
  const values = [5, 3, 8, 4, 2];
  const frames = [];
  record(frames, values, 'Start');
  for (let end = values.length - 1; end > 0; end--) {
    let swapped = false;
    for (let i = 0; i < end; i++) {
      if (values[i] > values[i + 1]) {
        [values[i], values[i + 1]] = [values[i + 1], values[i]];
        record(frames, values, `Swap positions ${i} and ${i + 1}`, [i, i + 1]);
        swapped = true;
      }
    }
    if (!swapped) break;
  }
  record(frames, values, 'Sorted');
  return frames;
}

function selectionSort() {
  const values = [5, 3, 8, 4, 2];
  const frames = [];
  record(frames, values, 'Start');
  for (let i = 0; i < values.length - 1; i++) {
    let min = i;
    for (let j = i + 1; j < values.length; j++) {
      if (values[j] < values[min]) min = j;
    }
    [values[i], values[min]] = [values[min], values[i]];
    record(frames, values, `Place minimum at position ${i}`, [i]);
  }
  record(frames, values, 'Sorted');
  return frames;
}

function insertionSort() {
  const values = [5, 3, 8, 4, 2];
  const frames = [];
  record(frames, values, 'Start');
  for (let i = 1; i < values.length; i++) {
    const key = values[i];
    let j = i - 1;
    while (j >= 0 && values[j] > key) {
      values[j + 1] = values[j];
      j--;
    }
    values[j + 1] = key;
    record(frames, values, `Insert ${key} into sorted prefix`, [j + 1]);
  }
  record(frames, values, 'Sorted');
  return frames;
}

function mergeSort() {
  const values = [5, 3, 8, 4, 2];
  const frames = [];
  record(frames, values, 'Start');
  function sort(left, right) {
    if (right - left <= 1) return;
    const mid = Math.floor((left + right) / 2);
    sort(left, mid);
    sort(mid, right);
    const a = values.slice(left, mid);
    const b = values.slice(mid, right);
    let i = 0;
    let j = 0;
    for (let k = left; k < right; k++) {
      values[k] = j >= b.length || (i < a.length && a[i] <= b[j]) ? a[i++] : b[j++];
    }
    record(frames, values, `Merge positions ${left}–${right - 1}`, Array.from({ length: right - left }, (_, k) => left + k));
  }
  sort(0, values.length);
  record(frames, values, 'Sorted');
  return frames;
}

function quickSort() {
  const values = [5, 3, 8, 4, 2];
  const frames = [];
  record(frames, values, 'Start · in-place variant');
  function sort(low, high) {
    if (low >= high) return;
    const pivot = values[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
      if (values[j] <= pivot) {
        i++;
        [values[i], values[j]] = [values[j], values[i]];
      }
    }
    [values[i + 1], values[high]] = [values[high], values[i + 1]];
    record(frames, values, `Place pivot ${pivot} at position ${i + 1}`, [i + 1]);
    sort(low, i);
    sort(i + 2, high);
  }
  sort(0, values.length - 1);
  record(frames, values, 'Sorted');
  return frames;
}

function radixSort() {
  const values = [31, 14, 22, 43, 5];
  const frames = [];
  record(frames, values, 'Start');
  for (const place of [1, 10]) {
    const buckets = Array.from({ length: 10 }, () => []);
    for (const value of values) buckets[Math.floor(value / place) % 10].push(value);
    values.splice(0, values.length, ...buckets.flat());
    record(frames, values, `Stable sort by ${place === 1 ? 'ones' : 'tens'} digit`);
  }
  record(frames, values, 'Sorted');
  return frames;
}

function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char]);
}

function animation(name, frames) {
  const n = frames.length;
  const duration = (n * 1.2).toFixed(1);
  const keyframes = frames.map((_, i) => {
    const start = (100 * i / n).toFixed(3);
    const next = (100 * (i + 1) / n).toFixed(3);
    const before = Math.max(0, Number(start) - 0.001).toFixed(3);
    const after = Math.min(100, Number(next) + 0.001).toFixed(3);
    return `@keyframes step${i} { 0%, ${before}% { opacity: ${i === 0 ? 1 : 0}; } ${start}%, ${next}% { opacity: 1; } ${after}%, 100% { opacity: 0; } }`;
  }).join('\n    ');
  const groups = frames.map((frame, step) => {
    const max = Math.max(...frame.values);
    const bars = frame.values.map((value, i) => {
      const height = 120 * value / max;
      const x = 84 + i * 96;
      const y = 185 - height;
      const color = frame.active.includes(i) ? '#d97706' : '#2563eb';
      return `<rect x="${x}" y="${y}" width="62" height="${height}" rx="5" fill="${color}"/><text x="${x + 31}" y="${y - 8}" text-anchor="middle" class="value">${value}</text><text x="${x + 31}" y="207" text-anchor="middle" class="index">${i}</text>`;
    }).join('');
    const counter = `Step ${step + 1} of ${n}${frame.active.length ? ' · orange marks the active position' : ''}`;
    return `<g class="frame frame${step}"><text x="320" y="38" text-anchor="middle" class="caption">${escapeXml(frame.caption)}</text>${bars}<text x="320" y="235" text-anchor="middle" class="counter">${counter}</text></g>`;
  }).join('\n  ');
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="title desc" width="640" height="250" viewBox="0 0 640 250">
  <title id="title">${escapeXml(name)} step-by-step animation</title>
  <desc id="desc">${escapeXml(frames.map((frame) => `${frame.caption}: ${frame.values.join(', ')}`).join('. '))}</desc>
  <style>
    .frame { opacity: 0; }
    .frame0 { opacity: 1; }
    ${keyframes}
    ${frames.map((_, i) => `.frame${i} { animation: step${i} ${duration}s linear infinite; }`).join('\n    ')}
    .caption { font: 600 17px system-ui, sans-serif; fill: #172554; }
    .value { font: 600 16px system-ui, sans-serif; fill: #172554; }
    .index, .counter { font: 13px system-ui, sans-serif; fill: #475569; }
    @media (prefers-reduced-motion: reduce) { .frame { animation: none; opacity: 0; } .frame:last-of-type { opacity: 1; } }
  </style>
  <rect width="640" height="250" rx="12" fill="#f8fafc"/>
  <line x1="70" y1="185" x2="570" y2="185" stroke="#94a3b8"/>
  ${groups}
</svg>
`;
}

const algorithms = [
  ['bubble-sort', 'Bubble sort', bubbleSort],
  ['selection-sort', 'Selection sort', selectionSort],
  ['insertion-sort', 'Insertion sort', insertionSort],
  ['merge-sort', 'Merge sort', mergeSort],
  ['quick-sort', 'Quick sort', quickSort],
  ['radix-sort', 'Radix sort', radixSort],
];

await mkdir(output, { recursive: true });
for (const [file, name, trace] of algorithms) {
  const frames = trace();
  const last = frames.at(-1).values;
  if (last.some((value, i) => i > 0 && last[i - 1] > value)) throw new Error(`${name} trace is not sorted`);
  await writeFile(path.join(output, `${file}.svg`), animation(name, frames));
}
