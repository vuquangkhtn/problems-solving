import assert from 'node:assert/strict';
import test from 'node:test';
import { bfs, dfs, dijkstra, type Graph, type WeightedGraph } from './graph-algorithms.ts';

const graph: Graph = {
  A: ['B', 'C'],
  B: ['A', 'D'],
  C: ['A', 'D'],
  D: ['B', 'C'],
  E: [],
};

test('BFS visits each reachable vertex in layers, even with cycles', () => {
  assert.deepEqual(bfs(graph, 'A'), ['A', 'B', 'C', 'D']);
  assert.deepEqual(bfs(graph, 'E'), ['E']);
  assert.deepEqual(bfs(graph, 'missing'), []);
});

test('DFS follows neighbor order and skips already visited vertices', () => {
  assert.deepEqual(dfs(graph, 'A'), ['A', 'B', 'D', 'C']);
  assert.deepEqual(dfs(graph, 'missing'), []);
});

const weighted: WeightedGraph = {
  A: [
    { vertex: 'B', weight: 2 },
    { vertex: 'C', weight: 5 },
  ],
  B: [
    { vertex: 'C', weight: 1 },
    { vertex: 'D', weight: 5 },
  ],
  C: [{ vertex: 'D', weight: 1 }],
  D: [],
  E: [],
};

test('Dijkstra replaces a longer tentative route with a cheaper one', () => {
  assert.deepEqual(dijkstra(weighted, 'A', 'D'), {
    distance: 4,
    path: ['A', 'B', 'C', 'D'],
  });
  assert.deepEqual(dijkstra(weighted, 'A', 'A'), { distance: 0, path: ['A'] });
});

test('Dijkstra distinguishes unreachable and missing targets', () => {
  assert.equal(dijkstra(weighted, 'A', 'E'), null);
  assert.equal(dijkstra(weighted, 'A', 'missing'), null);
});

test('Dijkstra accepts zero weights but rejects negative or nonfinite weights', () => {
  assert.deepEqual(dijkstra({ A: [{ vertex: 'B', weight: 0 }], B: [] }, 'A', 'B'), {
    distance: 0,
    path: ['A', 'B'],
  });
  assert.throws(() => dijkstra({ A: [{ vertex: 'B', weight: -1 }], B: [] }, 'A', 'B'), RangeError);
  assert.throws(
    () => dijkstra({ A: [{ vertex: 'B', weight: Infinity }], B: [] }, 'A', 'B'),
    RangeError
  );
});
