# Data Structures

Data structure implementations in TypeScript, with a guide to choosing between them.

Start with the [usage guide](./USAGE.md): for each structure it lists typical use cases, a concrete scenario and the time complexity of every operation.

## Implementations

| Structure | File                         | Notes                                                                                 |
| --------- | ---------------------------- | ------------------------------------------------------------------------------------- |
| AVL tree  | [avl-tree.ts](./avl-tree.ts) | Generic and self-balancing: insert, remove, contains, findMin, findMax and traversals |

Heaps live with the algorithms for now: [MaxHeap.ts](../algorithms/Heap/MaxHeap.ts) and [MinHeap.ts](../algorithms/Heap/MinHeap.ts). The shared tree node used by the traversal problems is [tree-node.ts](../algorithms/utils/tree-node.ts).

## Planned

These files are placeholders without an implementation yet: binary search tree, red-black tree, linked list, stack, queue, deque, monotonic stack, max heap, min heap, trie, map, set and round robin.

## Reference

- [datastructures-js on GitHub](https://github.com/datastructures-js)
- [datastructures-js documentation](https://datastructures-js.info/)
