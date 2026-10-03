# Linear & Binary Search - Interview Questions

## Beginner Level

**Q1: What is Linear Search and when should you use it?**
A: Linear Search scans each element of a collection sequentially until the target is found or the end is reached. Time: O(N), Space: O(1). Use it when:
- The array is **unsorted** (binary search requires sorted data).
- The dataset is **small** (overhead of sorting outweighs binary search benefit).
- Searching a **linked list** (no random access — binary search doesn't help).
- You need to find **all occurrences**, not just one.

**Q2: Why does Binary Search require a sorted array?**
A: Binary Search works by comparing the target with the **middle element** and discarding half the remaining search space based on the comparison. This only works correctly if the data is sorted — discarding the left half is only valid if all left elements are guaranteed to be smaller than the middle. On an unsorted array, you cannot make this guarantee, so the algorithm produces incorrect results.

**Q3: What is the time complexity of Binary Search and why is it O(log N)?**
A: Each step halves the search space: N → N/2 → N/4 → … → 1. The number of steps needed to reduce N to 1 is log₂(N). Therefore the worst case is **O(log N)** comparisons. For N = 1,000,000, that is only about 20 comparisons — vastly better than linear search's 1,000,000.

**Q4: What is the difference between finding the leftmost vs. rightmost occurrence with Binary Search?**
A: Standard binary search stops at any match. To find the **leftmost** occurrence: when a match is found, continue searching left (`high = mid - 1`) and record the answer. For the **rightmost**: on match, continue right (`low = mid + 1`) and record the answer. These variants are O(log N) and essential for range queries.

**Q5: How do you search in a 2D matrix where rows and columns are sorted?**
A: **Approach 1 (Treat as 1D)**: A fully sorted matrix can be indexed as `row = mid / cols`, `col = mid % cols` — standard binary search in O(log(M × N)). **Approach 2 (Staircase)**: For matrices where each row is sorted and the first element of each row is greater than the last element of the previous row — start at top-right; if current > target, move left; if current < target, move down. O(M + N).

---

## Mid-Level

**Q1: How do you find the minimum element in a rotated sorted array?**
A: Use binary search. Compare `mid` with `right`. If `arr[mid] > arr[right]`, the minimum is in the right half (`low = mid + 1`). Otherwise, the minimum is in the left half including mid (`high = mid`). Loop until `low == high` — that index holds the minimum. Time: O(log N), Space: O(1).

**Q2: How do you find a peak element in an array?**
A: A peak element is greater than its neighbors. Binary search works because if `arr[mid] < arr[mid + 1]`, a peak must exist to the right (the array is "going up"), so move right. Otherwise, move left. The algorithm is guaranteed to find a peak in O(log N) because the array must "come down" somewhere.

**Q3: What is Binary Search on the Answer?**
A: Instead of searching for a value in an array, you binary search over the **answer space** — the range of possible answers — and use a predicate function to check feasibility. Example: "What is the minimum days needed to ship packages?" Binary search on `days` (low = max weight, high = sum of weights) and check: "Can we ship all packages in `mid` days?" If yes, try fewer days; if no, try more. Time: O(log(answerRange) × N) for the feasibility check.

**Q4: How does the "Koko Eating Bananas" problem use binary search on the answer?**
A: Koko eats at speed `k` bananas/hour. We binary search on `k` between 1 and `max(piles)`. For each candidate `k`, compute total hours = Σ ceil(pile / k). If hours ≤ h, `k` is feasible — try smaller. If hours > h, try larger. The minimum feasible `k` is the answer. Time: O(N log(max(piles))).

**Q5: How would you find the square root of a number using binary search?**
A: Binary search between 1 and `n`. For each `mid`, check if `mid * mid <= n`. If yes, record `mid` and search right (might get closer to root). If `mid * mid > n`, search left. The last recorded answer is `floor(sqrt(n))`. Time: O(log N).

**Q6: What is an exponential search and when is it useful?**
A: Exponential search first finds a range `[2^k-1, 2^k]` where the target lies by doubling the index until `arr[index] >= target` — O(log N). Then binary search within that range — O(log N). Total: O(log N). Useful when searching in an **unbounded/infinite sorted array** where you don't know the size upfront.

---

## Senior Level

**Q1: Explain how binary search is used in the design of database index lookups.**
A: B-Tree indexes (used in most relational databases) are balanced tree structures where each node contains sorted keys. Searching a B-Tree is essentially binary search at each node level, with branching factor B (often 100–1000). Height of the tree is O(log_B(N)), so even for billions of records, the tree height is 3–4 levels. Each level access is one disk I/O — keeping I/O minimal is the primary design goal. This is why B-Trees choose large node sizes (matching disk block/page size).

**Q2: What is the difference between lower_bound and upper_bound in binary search?**
A: These are STL concepts:
- **lower_bound**: returns iterator to first element ≥ target (leftmost position where target can be inserted to keep sorted order).
- **upper_bound**: returns iterator to first element > target (rightmost position where target can be inserted).
Together, `upper_bound - lower_bound` gives the count of a value in a sorted array. Both run in O(log N).

**Q3: How would you implement a "Search in Virtually Infinite Sorted Array" without knowing its size?**
A: Use **exponential search**: starting at index 1, double the index until you exceed the target (or hit a sentinel/out-of-bounds). This takes O(log N) steps to find the range. Then binary search within `[index/2, index]` — another O(log N). Total: O(log N). In distributed systems or streaming APIs, this pattern is used when data size metadata is unavailable.
