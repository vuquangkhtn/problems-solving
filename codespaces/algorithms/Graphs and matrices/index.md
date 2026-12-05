# Graphs and Matrices

A **graph** is a set of vertices connected by edges. A grid is a useful special case: each cell can be a vertex, with edges to allowed neighboring cells. This folder contains both graph and grid problems.

## Edge Types

![Examples of undirected, directed, and weighted edges](./images/graph-types.svg)

An undirected edge can be followed in either direction. A directed edge has a direction. A weighted edge adds a cost, such as distance or travel time. A graph can be both directed and weighted.

## Two Ways to Store a Graph

For the undirected path `A—B—C`, both representations below describe exactly two edges: `A—B` and `B—C`.

![The graph A—B—C represented as an adjacency matrix and an adjacency list](./images/graph-representations.svg)

- An **adjacency list** stores each vertex's neighbors. For this example: `A: [B]`, `B: [A, C]`, `C: [B]`. It uses `O(V + E)` space.
- An **adjacency matrix** stores one entry for each ordered pair of vertices. `matrix[A][B] = 1` means the edge exists. It uses `O(V²)` space and checks an edge in `O(1)` time.

Here, `V` is the number of vertices and `E` is the number of edges. For a sparse graph, an adjacency list usually uses less space.

## Traversal and Shortest Paths

**Breadth-first search (BFS)** explores vertices in layers using a queue. On an unweighted graph, the first time BFS reaches a vertex gives a path with the fewest edges. **Depth-first search (DFS)** follows one path as far as it can before backtracking; it uses recursion or an explicit stack. Both visit each reachable vertex and edge in `O(V + E)` time with an adjacency list.

For non-negative edge weights, **Dijkstra's algorithm** repeatedly chooses the unsettled vertex with the smallest known distance, then checks whether going through it improves its neighbors' distances.

![Weighted graph where Dijkstra's shortest route from A to D is A to B to C to D with cost four](./images/dijkstra-shortest-path.svg)

In this example, `A → B → C → D` costs `2 + 1 + 1 = 4`; the alternatives through `A → C` or `B → D` cost more. Dijkstra's algorithm requires **non-negative weights**.

## Runnable Graph Algorithms

The [TypeScript examples](./graph-algorithms.ts) export `bfs`, `dfs`, and `dijkstra`. They use adjacency lists whose keys are vertex names. Neighbor order determines traversal order; a vertex absent from the graph yields an empty traversal.

```typescript
const graph = { A: ['B', 'C'], B: ['D'], C: [], D: [] };
bfs(graph, 'A'); // ['A', 'B', 'C', 'D']
dfs(graph, 'A'); // ['A', 'B', 'D', 'C']
```

For weighted edges, `dijkstra(weightedGraph, start, target)` returns `{ distance, path }`, or `null` when an endpoint is missing or the target is unreachable. It rejects negative and nonfinite edge weights. The priority queue is a binary min heap; duplicate tentative distances are ignored when removed. Traversals take `O(V + E)` time. Dijkstra takes `O((V + E) log (V + E))` time and `O(V + E)` space with this queue.

The [focused tests](./graph-algorithms.test.ts) cover cycles, disconnected vertices, cheaper alternative routes, zero weights, and invalid weights.

These diagrams were created for this repository after reviewing an [algorithms and data structures cheat sheet](https://github.com/vuquangkhtn/algorithms-and-data-structures-cheat-sheet).

## Practice in This Folder

- [Word Ladder](./word-ladder.ts) — shortest transformation sequence using BFS.
- [Pacific Atlantic Water Flow](./pacific-atlantic-water-flow.ts) — explore reachable grid cells.
