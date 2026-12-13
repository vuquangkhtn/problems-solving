# Time Complexity

Time complexity describes how the amount of work grows as input size `n` grows. Big O usually names an upper bound on that growth. It hides constant factors, so two `O(n)` solutions can still have different running times.

![Curves comparing constant, logarithmic, linear, linearithmic, quadratic, and exponential growth on a logarithmic vertical scale](./images/complexity-growth.svg)

The chart uses **illustrative operation counts**, with a **logarithmic vertical axis** to keep the fast-growing curves visible. It is a comparison of growth patterns, not a benchmark or a prediction of elapsed time.

| Pattern      | Example                         | When `n` doubles                            |
| ------------ | ------------------------------- | ------------------------------------------- |
| `O(1)`       | Read an array element by index  | Work stays roughly constant                 |
| `O(log n)`   | Binary search in a sorted array | Adds roughly one search step                |
| `O(n)`       | Scan an array once              | Work roughly doubles                        |
| `O(n log n)` | Merge sort                      | Work grows a little more than double        |
| `O(n²)`      | Compare every pair of elements  | Work roughly quadruples                     |
| `O(2ⁿ)`      | Try every subset                | Work roughly doubles for each added element |

The chart was created for this repository after reviewing an [algorithms and data structures cheat sheet](https://github.com/vuquangkhtn/algorithms-and-data-structures-cheat-sheet). See the [sorting guide](./Sortings/) and [binary search guide](./Binary%20Search/) for concrete algorithms.

## Auxiliary Space

Auxiliary space is the extra memory an algorithm uses beyond its input. A few counters use `O(1)` space; a copied array of `n` items uses `O(n)`. State whether the output counts toward your estimate. For example, BFS stores a visited set and a queue, so it uses `O(V)` auxiliary space even when its returned order is excluded.

Recursion also uses memory. A recursive DFS may have `O(V)` call stack depth on a long path; iterative DFS uses an explicit stack instead. A balanced divide-and-conquer recursion has `O(log n)` stack depth. JavaScript engines have finite call stacks, so an iterative version can be safer for very deep input.

## JavaScript Collection Costs

These are useful rules of thumb for ordinary dense arrays and built-in collections. `Map` and `Set` operations have _expected_ constant time; performance depends on implementation and workload.

| Operation                    | Typical time                | Why it matters                                                                     |
| ---------------------------- | --------------------------- | ---------------------------------------------------------------------------------- |
| Array index read or write    | `O(1)`                      | Direct access to an element                                                        |
| Array `push` / `pop`         | Amortized `O(1)`            | Good for a stack                                                                   |
| Array `shift` / `unshift`    | `O(n)`                      | Remaining elements may be reindexed                                                |
| Array `includes` / `indexOf` | `O(n)`                      | Scans for a value                                                                  |
| Array `slice` / spread copy  | `O(n)`                      | Copies elements and uses `O(n)` space                                              |
| Array `sort`                 | `O(n log n)` in typical use | A comparator may add work; avoid assuming a strict worst-case bound across engines |
| `Map.get` / `set` / `has`    | Expected `O(1)`             | Lookup by key                                                                      |
| `Set.add` / `has` / `delete` | Expected `O(1)`             | Track unique or visited values                                                     |

For a queue built on an array, keep a head index instead of repeatedly calling `shift()`. See the [BFS example](./Graphs%20and%20matrices/graph-algorithms.ts).
