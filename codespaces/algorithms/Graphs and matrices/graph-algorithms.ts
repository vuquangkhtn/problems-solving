export type Graph = Readonly<Record<string, readonly string[]>>;

export type WeightedGraph = Readonly<Record<string, readonly { vertex: string; weight: number }[]>>;

export type ShortestPath = { distance: number; path: string[] };

/** Visit reachable vertices in increasing distance (number of edges) from start. */
export function bfs(graph: Graph, start: string): string[] {
  if (!Object.prototype.hasOwnProperty.call(graph, start)) return [];

  const visited = new Set([start]);
  const queue = [start];
  const order: string[] = [];

  for (let head = 0; head < queue.length; head++) {
    const vertex = queue[head];
    order.push(vertex);
    for (const neighbor of graph[vertex] ?? []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  return order;
}

/** Visit reachable vertices depth first, following each neighbor list in order. */
export function dfs(graph: Graph, start: string): string[] {
  if (!Object.prototype.hasOwnProperty.call(graph, start)) return [];

  const visited = new Set<string>();
  const stack = [start];
  const order: string[] = [];

  while (stack.length > 0) {
    const vertex = stack.pop()!;
    if (visited.has(vertex)) continue;
    visited.add(vertex);
    order.push(vertex);
    const neighbors = graph[vertex] ?? [];
    for (let i = neighbors.length - 1; i >= 0; i--) {
      if (!visited.has(neighbors[i])) stack.push(neighbors[i]);
    }
  }
  return order;
}

type QueueItem = { vertex: string; distance: number };

class MinPriorityQueue {
  private items: QueueItem[] = [];

  get size(): number {
    return this.items.length;
  }

  push(item: QueueItem): void {
    this.items.push(item);
    let index = this.items.length - 1;
    while (index > 0) {
      const parent = Math.floor((index - 1) / 2);
      if (this.items[parent].distance <= item.distance) break;
      this.items[index] = this.items[parent];
      index = parent;
    }
    this.items[index] = item;
  }

  pop(): QueueItem | undefined {
    const first = this.items[0];
    const last = this.items.pop();
    if (this.items.length === 0 || last === undefined) return first;

    let index = 0;
    while (2 * index + 1 < this.items.length) {
      let child = 2 * index + 1;
      if (
        child + 1 < this.items.length &&
        this.items[child + 1].distance < this.items[child].distance
      ) {
        child++;
      }
      if (last.distance <= this.items[child].distance) break;
      this.items[index] = this.items[child];
      index = child;
    }
    this.items[index] = last;
    return first;
  }
}

/** Return the minimum-cost path, or null when either endpoint is missing or unreachable. */
export function dijkstra(graph: WeightedGraph, start: string, target: string): ShortestPath | null {
  for (const edges of Object.values(graph)) {
    for (const { weight } of edges) {
      if (!Number.isFinite(weight) || weight < 0) {
        throw new RangeError('Dijkstra requires finite, non-negative edge weights');
      }
    }
  }
  if (
    !Object.prototype.hasOwnProperty.call(graph, start) ||
    !Object.prototype.hasOwnProperty.call(graph, target)
  ) {
    return null;
  }

  const distances = new Map([[start, 0]]);
  const previous = new Map<string, string>();
  const queue = new MinPriorityQueue();
  queue.push({ vertex: start, distance: 0 });

  while (queue.size > 0) {
    const current = queue.pop()!;
    if (current.distance !== distances.get(current.vertex)) continue;
    if (current.vertex === target) {
      const path = [target];
      while (path[0] !== start) path.unshift(previous.get(path[0])!);
      return { distance: current.distance, path };
    }
    for (const { vertex, weight } of graph[current.vertex] ?? []) {
      const candidate = current.distance + weight;
      if (candidate < (distances.get(vertex) ?? Infinity)) {
        distances.set(vertex, candidate);
        previous.set(vertex, current.vertex);
        queue.push({ vertex, distance: candidate });
      }
    }
  }
  return null;
}
