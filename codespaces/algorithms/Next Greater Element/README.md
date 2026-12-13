# Next Greater Element

For each element, find the first larger element that comes after it. A monotonic stack solves it in one pass: keep indices whose values are still waiting for something greater, and pop them as soon as one arrives.

## References

- [Illustration and explanation](https://www.geeksforgeeks.org/dsa/next-greater-element/) on GeeksforGeeks
- [Template](https://www.blog.codeinmotion.io/p/leetcode-patterns) from the LeetCode Patterns series

## Solutions

- [next-greater-element-i.ts](./next-greater-element-i.ts)
- [largest-rectangle-in-histogram.ts](./largest-rectangle-in-histogram.ts), the same stack applied to areas
