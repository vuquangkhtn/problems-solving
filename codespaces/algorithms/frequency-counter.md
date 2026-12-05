# Frequency Counter

Count how often each value appears, then answer questions about those counts. This pattern is useful for anagrams, duplicates, matching multisets, and top K values. It replaces repeated scans with one pass and quick lookups.

```typescript
function frequencies<T>(values: readonly T[]): Map<T, number> {
  const counts = new Map<T, number>();
  for (const value of values) {
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return counts;
}

frequencies([2, 3, 2, 2]); // Map { 2 => 3, 3 => 1 }
```

Building the map takes expected `O(n)` time and `O(k)` space, where `k` is the number of distinct values. Counting alone does not sort the values; sorting the counts for a top K answer adds `O(k log k)` time.

## Recognize the Pattern

- **Do two collections contain the same values with the same multiplicities?** Count the first, decrement for the second, and check that no count goes below zero.
- **How many times does each value occur?** Build the map once, then look up counts instead of rescanning.
- **Which values occur most often?** Count first, then sort the distinct values or use a heap when `k` is small.

For worked applications, see [character frequency and anagrams](./Strings/index.md#1-character-frequency-analysis) and [top K frequent elements](./Sortings/index.md#2-top-k-elements). Use `Map` for arbitrary JavaScript keys; an object converts keys to strings and can be surprising for values such as objects or `__proto__`.
