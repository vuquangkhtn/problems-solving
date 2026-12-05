import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const xml = (value) => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[char]);
const baseStyle = `
  .heading { font: 600 18px system-ui, sans-serif; fill: #172554; }
  .label { font: 14px system-ui, sans-serif; fill: #334155; }
  .small { font: 12px system-ui, sans-serif; fill: #475569; }
  .node { fill: #2563eb; }
  .node-text { font: 600 16px system-ui, sans-serif; fill: white; text-anchor: middle; dominant-baseline: middle; }
  .edge { fill: none; stroke: #94a3b8; stroke-width: 2; }
`;

function svg(title, desc, width, height, body, style = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-labelledby="title desc" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <title id="title">${xml(title)}</title><desc id="desc">${xml(desc)}</desc>
  <style>${baseStyle}${style}</style>
  <rect width="${width}" height="${height}" rx="12" fill="#f8fafc"/>
  ${body}
</svg>\n`;
}

function node(x, y, value, fill = '#2563eb', radius = 22) {
  return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}"/><text x="${x}" y="${y}" class="node-text">${xml(value)}</text>`;
}

function complexity() {
  const left = 68;
  const top = 42;
  const width = 470;
  const height = 270;
  const x = (n) => left + (n - 1) / 15 * width;
  const y = (value) => top + height - Math.log10(value) / 5 * height;
  const series = [
    ['O(1)', '#64748b', () => 1],
    ['O(log n)', '#0891b2', (n) => Math.log2(n)],
    ['O(n)', '#2563eb', (n) => n],
    ['O(n log n)', '#16a34a', (n) => n * Math.log2(n)],
    ['O(n²)', '#d97706', (n) => n * n],
    ['O(2ⁿ)', '#dc2626', (n) => 2 ** n],
  ];
  const curves = series.map(([label, color, fn]) => {
    const points = Array.from({ length: 16 }, (_, i) => `${i === 0 ? 'M' : 'L'} ${x(i + 1).toFixed(1)} ${y(Math.max(1, fn(i + 1))).toFixed(1)}`).join(' ');
    return `<path d="${points}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round"/>`;
  }).join('');
  const ticks = [1, 10, 100, 1000, 10000, 100000].map((v) => `<line x1="${left}" y1="${y(v)}" x2="${left + width}" y2="${y(v)}" stroke="#e2e8f0"/><text x="${left - 8}" y="${y(v) + 4}" text-anchor="end" class="small">${v.toLocaleString('en-US')}</text>`).join('');
  const legend = series.map(([label, color], i) => `<line x1="560" y1="${73 + i * 35}" x2="585" y2="${73 + i * 35}" stroke="${color}" stroke-width="3"/><text x="595" y="${78 + i * 35}" class="label">${label}</text>`).join('');
  return svg('Common complexity growth', 'Illustrative operation counts for n from 1 to 16. The vertical axis is logarithmic. Curves represent constant, logarithmic, linear, linearithmic, quadratic, and exponential growth.', 740, 365,
    `<text x="24" y="28" class="heading">How work grows with input size</text>${ticks}<line x1="${left}" y1="${top}" x2="${left}" y2="${top + height}" stroke="#475569"/><line x1="${left}" y1="${top + height}" x2="${left + width}" y2="${top + height}" stroke="#475569"/>${curves}${legend}<text x="${left}" y="335" class="small">n = 1</text><text x="${left + width - 32}" y="335" class="small">n = 16</text><text x="68" y="355" class="small">Illustrative counts · y-axis uses a logarithmic scale</text>`);
}

function traversal() {
  const nodes = [
    [320, 55, 'A'], [180, 115, 'B'], [460, 115, 'C'],
    [105, 185, 'D'], [255, 185, 'E'], [385, 185, 'F'], [535, 185, 'G'],
  ];
  const edges = [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6]].map(([a,b]) => `<line class="edge" x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}"/>`).join('');
  const rows = [
    ['Preorder', 'A → B → D → E → C → F → G'],
    ['Inorder', 'D → B → E → A → F → C → G'],
    ['Postorder', 'D → E → B → F → G → C → A'],
    ['Level order', 'A → B → C → D → E → F → G'],
  ].map(([name, order], i) => `<text x="42" y="${250 + i * 30}" class="label"><tspan font-weight="600">${name}:</tspan> ${order}</text>`).join('');
  return svg('Binary tree traversal orders', 'Seven-node binary tree. Preorder: A B D E C F G. Inorder: D B E A F C G. Postorder: D E B F G C A. Level order: A B C D E F G.', 640, 370,
    `<text x="24" y="28" class="heading">One tree, four visit orders</text>${edges}${nodes.map(([x,y,v]) => node(x,y,v)).join('')}${rows}`);
}

function fibonacci() {
  const nodes = [
    [320, 55, 'F(5)', false], [175, 120, 'F(4)', false], [465, 120, 'F(3)', true],
    [105, 190, 'F(3)', true], [245, 190, 'F(2)', false], [395, 190, 'F(2)', false], [535, 190, 'F(1)', false],
    [55, 260, 'F(2)', false], [155, 260, 'F(1)', false],
  ];
  const edges = [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6],[3,7],[3,8]].map(([a,b]) => `<line class="edge" x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}"/>`).join('');
  return svg('Repeated Fibonacci subproblems', 'The recursion tree for F(5) with F(1) and F(2) as base cases. F(3) occurs twice, highlighted in orange. Memoization computes it once and reuses the stored result.', 640, 320,
    `<text x="24" y="28" class="heading">F(5) repeats F(3)</text>${edges}${nodes.map(([x,y,v,repeated]) => node(x,y,v,repeated ? '#d97706' : '#2563eb', 27)).join('')}<text x="24" y="305" class="label">Memoization stores the first F(3) result and reuses it.</text>`);
}

function graphTypes() {
  const arrow = `<defs><marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b"/></marker></defs>`;
  return svg('Graph edge types', 'An undirected edge connects A and B both ways. Directed edges point from A to B and from B to C. A weighted edge between A and B has cost 2.', 720, 220,
    `${arrow}<text x="30" y="30" class="heading">Undirected</text><line class="edge" x1="80" y1="105" x2="175" y2="105"/>${node(80,105,'A')}${node(175,105,'B')}<text x="50" y="165" class="small">A—B works both ways</text>
    <text x="265" y="30" class="heading">Directed</text><line class="edge" x1="310" y1="105" x2="385" y2="105" marker-end="url(#arrow)"/><line class="edge" x1="410" y1="105" x2="485" y2="105" marker-end="url(#arrow)"/>${node(300,105,'A')}${node(400,105,'B')}${node(500,105,'C')}<text x="280" y="165" class="small">Follow the arrow</text>
    <text x="565" y="30" class="heading">Weighted</text><line class="edge" x1="605" y1="100" x2="665" y2="100"/><text x="630" y="87" class="label">2</text>${node(590,100,'A')}${node(680,100,'B')}<text x="560" y="165" class="small">Edges carry costs</text>`);
}

function graphRepresentation() {
  const graph = `<line class="edge" x1="90" y1="92" x2="170" y2="145"/><line class="edge" x1="170" y1="145" x2="250" y2="92"/>${node(90,92,'A')}${node(170,145,'B')}${node(250,92,'C')}`;
  const matrix = [['0','1','0'],['1','0','1'],['0','1','0']].map((row,i) => row.map((v,j) => `<rect x="${375+j*48}" y="${87+i*40}" width="48" height="40" fill="${v==='1'?'#dbeafe':'white'}" stroke="#94a3b8"/><text x="${399+j*48}" y="${113+i*40}" text-anchor="middle" class="label">${v}</text>`).join('')).join('');
  return svg('Adjacency list and matrix for one graph', 'Undirected path A-B-C. Adjacency list: A has B, B has A and C, C has B. Matrix rows A B C are 010, 101, 010.', 760, 250,
    `<text x="24" y="30" class="heading">Graph A—B—C</text>${graph}<text x="335" y="30" class="heading">Matrix</text><text x="383" y="77" class="small">A　　 B　　 C</text>${matrix}<text x="340" y="112" class="small">A</text><text x="340" y="152" class="small">B</text><text x="340" y="192" class="small">C</text><text x="570" y="30" class="heading">Adjacency list</text><text x="570" y="105" class="label">A: B</text><text x="570" y="145" class="label">B: A, C</text><text x="570" y="185" class="label">C: B</text>`);
}

function dijkstra() {
  const edges = [
    [100,90,300,65,2,true,195,63], [100,90,300,185,5,false,190,148],
    [300,65,300,185,1,true,312,130], [300,65,520,90,4,false,420,65],
    [300,185,520,90,1,true,425,150],
  ].map(([x1,y1,x2,y2,cost,chosen,lx,ly]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${chosen?'#16a34a':'#94a3b8'}" stroke-width="${chosen?4:2}"/><text x="${lx}" y="${ly}" class="label">${cost}</text>`).join('');
  return svg('Dijkstra shortest path example', 'Weighted graph with edges A-B 2, A-C 5, B-C 1, B-D 4, C-D 1. The shortest path from A to D is A-B-C-D, with total cost 4, shown in green.', 640, 280,
    `<text x="24" y="28" class="heading">Shortest path from A to D</text>${edges}${node(100,90,'A')}${node(300,65,'B')}${node(300,185,'C')}${node(520,90,'D')}<text x="24" y="250" class="label">A → B → C → D costs 2 + 1 + 1 = 4.</text>`);
}

function binarySearchTree() {
  const nodes = [
    [320, 55, '8', true], [180, 115, '3', true], [460, 115, '10', false],
    [100, 185, '1', false], [260, 185, '6', true], [540, 185, '14', false],
    [220, 255, '4', false], [300, 255, '7', false], [500, 255, '13', false],
  ];
  const edges = [[0,1],[0,2],[1,3],[1,4],[2,5],[4,6],[4,7],[5,8]].map(([a,b]) => `<line class="edge" x1="${nodes[a][0]}" y1="${nodes[a][1]}" x2="${nodes[b][0]}" y2="${nodes[b][1]}"/>`).join('');
  return svg('Binary search tree insertion path', 'Binary search tree containing 8, 3, 10, 1, 6, 14, 4, 7, 13. To find or insert 6, compare with 8 and go left, compare with 3 and go right, arriving at 6. These nodes are orange.', 640, 320,
    `<text x="24" y="28" class="heading">Follow comparisons to find 6</text>${edges}${nodes.map(([x,y,v,highlight]) => node(x,y,v,highlight ? '#d97706' : '#2563eb')).join('')}<text x="24" y="305" class="label">6 &lt; 8: left · 6 &gt; 3: right · find 6</text>`);
}

const files = [
  ['codespaces/algorithms/images/complexity-growth.svg', complexity()],
  ['codespaces/algorithms/Binary Tree Traversal/images/traversal-orders.svg', traversal()],
  ['codespaces/algorithms/DynamicProgram/images/fibonacci-recursion.svg', fibonacci()],
  ['codespaces/algorithms/Graphs and matrices/images/graph-types.svg', graphTypes()],
  ['codespaces/algorithms/Graphs and matrices/images/graph-representations.svg', graphRepresentation()],
  ['codespaces/algorithms/Graphs and matrices/images/dijkstra-shortest-path.svg', dijkstra()],
  ['codespaces/data-structure/images/binary-search-tree.svg', binarySearchTree()],
];

for (const [file, content] of files) {
  const target = path.join(root, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, content);
}
