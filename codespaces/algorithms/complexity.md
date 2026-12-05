# Time Complexity

Time complexity describes how the amount of work grows as input size `n` grows. Big O usually names an upper bound on that growth. It hides constant factors, so two `O(n)` solutions can still have different running times.

![Curves comparing constant, logarithmic, linear, linearithmic, quadratic, and exponential growth on a logarithmic vertical scale](./images/complexity-growth.svg)

The chart uses **illustrative operation counts**, with a **logarithmic vertical axis** to keep the fast-growing curves visible. It is a comparison of growth patterns, not a benchmark or a prediction of elapsed time.

| Pattern | Example | When `n` doubles |
| --- | --- | --- |
| `O(1)` | Read an array element by index | Work stays roughly constant |
| `O(log n)` | Binary search in a sorted array | Adds roughly one search step |
| `O(n)` | Scan an array once | Work roughly doubles |
| `O(n log n)` | Merge sort | Work grows a little more than double |
| `O(n²)` | Compare every pair of elements | Work roughly quadruples |
| `O(2ⁿ)` | Try every subset | Work roughly doubles for each added element |

The chart was created for this repository after reviewing an [algorithms and data structures cheat sheet](https://github.com/vuquangkhtn/algorithms-and-data-structures-cheat-sheet). See the [sorting guide](./Sortings/) and [binary search guide](./Binary%20Search/) for concrete algorithms.
