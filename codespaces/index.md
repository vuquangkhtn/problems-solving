# Overview

Technique guides, code templates, and the solutions themselves. Every solution is readable on site, and each file runs locally with `node <file>`.

## Algorithms

Start with [time complexity](./algorithms/complexity.md), then work through the patterns in whatever order your interviews need:

- **Backtracking** — build candidates step by step and abandon the ones that cannot work
- **Binary search** — cut the search space in half on a sorted or rotated array
- **Dynamic programming** — reuse the answers to overlapping subproblems
- **Graphs and matrices** — BFS, DFS, Dijkstra and grid problems
- **Heaps** — keep the next largest or smallest element at hand
- **Sliding window, multi pointers, prefix sum, frequency counter** — array and string patterns that avoid nested loops
- **Merge intervals, next greater element** — sweep a sorted input once
- **Sorting and string problems** — HackerRank-style practice

The full list is in the [algorithms overview](./algorithms/index.md) and in the sidebar.

## Data structures

Stacks, queues, trees, heaps, tries and when to reach for each one: see the [usage guide](./data-structure/USAGE.md) and the implementations under **Data Structure** in the sidebar.

## Running a solution

HackerRank problems read from stdin and write to stdout, so they work the same way locally:

```bash
printf '4 1\n3943\n' | node "codespaces/algorithms/Multi Pointers/Highest Value Palindrome.ts"
```

On HackerRank itself the output goes to the file named by `OUTPUT_PATH`; when that variable is unset the solution prints to the terminal instead. Solutions written in CommonJS use a `.cjs` extension.
