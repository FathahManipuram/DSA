# Topic 5: Array Data Structure

## 1. Overview
An Array is a linear data structure that stores elements of identical or mixed types in contiguous memory locations.

## 2. Key Operations & Complexities
| Operation | Access | Search | Insertion | Deletion |
|-----------|--------|--------|-----------|----------|
| **Time**  | $O(1)$ | $O(N)$ | $O(N)$    | $O(N)$   |
| **Space** | $O(1)$ auxiliary memory |

## 3. Advanced Array Techniques
- **Two Pointers**: Moving pointers from ends or at different speeds ($O(N)$ time).
- **Sliding Window**: Subarray calculations over contiguous windows.
- **Prefix & Suffix Arrays**: Precomputing cumulative sums/products.
- **Kadane's Algorithm**: Maximum subarray sum in $O(N)$ time.

## 4. File Inventory
- `01-array-basics.js`: Traversal, sum, average, basic index lookup.
- `02-array-manipulation.js`: In-place reverse, move zeros, remove duplicates.
- `03-array-statistics.js`: Find largest, second largest, third largest, K-th largest.
- `04-two-pointer-problems.js`: Two Sum (Brute, Hash Map, Two Pointer sorted), Common elements.
- `05-prefix-suffix-subarray.js`: Kadane's algorithm, prefix/suffix sums, product except self.
- `06-array-recursion.js`: Deep array flattening, recursive sum, recursive min/max.
