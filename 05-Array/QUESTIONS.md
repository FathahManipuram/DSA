# Interview Questions — Array Data Structure

---

## 🟢 Beginner Level

**Q1: What is an Array and how is it stored in memory?**
> A: An Array is a linear data structure that stores elements of the same (or mixed in JS) type in **contiguous memory locations**. Each element is accessible via an index in O(1) time because the memory address of element `i` can be computed as: `base_address + i × element_size`. In JavaScript, arrays are dynamic — they are objects under the hood and can grow automatically.

**Q2: What is the difference between accessing, inserting, and deleting from an array?**
> A:
> - **Access by index**: O(1) — direct memory calculation.
> - **Insert at end**: O(1) amortized — JS arrays grow dynamically.
> - **Insert at middle/beginning**: O(N) — all subsequent elements must shift right.
> - **Delete at middle/beginning**: O(N) — all subsequent elements must shift left.
> - **Delete at end**: O(1) — no shifting needed.

**Q3: How do you find the maximum and minimum element in an array?**
> A: Linear scan — traverse the array once, tracking the max/min seen so far. Time: O(N), Space: O(1). You cannot do better than O(N) because you must check every element at least once.

**Q4: What does "in-place" mean for an array algorithm?**
> A: An in-place algorithm modifies the input array directly without creating a new array of proportional size. It uses O(1) auxiliary space. Example: reversing an array with two pointers is in-place. Example: creating a new reversed array and returning it is NOT in-place (O(N) auxiliary space).

**Q5: How do you check if an array is sorted?**
> A: Iterate through the array once and verify that each element is ≤ the next element. Time: O(N), Space: O(1). Return `true` only if no violation is found. Can also be done recursively by checking `arr[i] <= arr[i+1]` and recursing.

**Q6: What is the Two Pointer technique? When is it used?**
> A: Two Pointers means maintaining two index pointers and moving them based on conditions — typically from both ends toward the center, or at different speeds. Used when:
> - Array is **sorted** and you need pairs summing to target.
> - Removing duplicates from sorted array in-place.
> - Checking if a string/array is a palindrome.
> - Moving zeros or partitioning elements.
> Time: O(N), Space: O(1) — no extra data structure needed.

**Q7: How do you remove duplicates from a sorted array in-place?**
> A: Use two pointers `i` (slow) and `j` (fast). Move `j` through the array. When `arr[j] !== arr[i]`, increment `i` and copy `arr[j]` to `arr[i]`. Result: first `i+1` elements are unique. Time: O(N), Space: O(1).

---

## 🟡 Mid-Level

**Q1: Explain Kadane's Algorithm. What problem does it solve?**
> A: Kadane's Algorithm finds the **maximum contiguous subarray sum** in O(N) time. Logic: maintain `currentSum` (max sum ending here) and `maxSum` (global max). For each element, decide: extend the current subarray (`currentSum + arr[i]`) or start fresh (`arr[i]`). Update `maxSum` each step. Key insight: if `currentSum` becomes negative, reset to 0 (start new subarray from next element).

**Q2: What is a Sliding Window? When and how do you use it?**
> A: A Sliding Window maintains a contiguous subarray (window) and moves it efficiently over the array without recomputing from scratch. Fixed window: move `left` and `right` pointers simultaneously (window size constant). Variable window: expand `right` to grow, contract `left` to shrink. Time: O(N) instead of O(N×K). Used for: longest substring without repeating characters, maximum sum subarray of size K, minimum window substring.

**Q3: What is a Prefix Sum array and how do you use it for range queries?**
> A: A Prefix Sum array `P` where `P[i] = arr[0] + arr[1] + ... + arr[i]`. Once precomputed in O(N), any range sum query `arr[l...r]` can be answered in O(1) as `P[r] - P[l-1]` (with appropriate boundary handling). Without prefix sums, each range query is O(N). Used in: range sum queries, number of subarrays with given sum.

**Q4: Explain the Product of Array Except Self problem. What is the optimal approach?**
> A: Given `arr`, return an array where `result[i]` = product of all elements except `arr[i]`. Constraint: no division, O(N) time, O(1) auxiliary space.
> Approach: Two passes.
> - Left pass: `result[i]` = product of all elements to the LEFT of i.
> - Right pass: multiply each `result[i]` by the running product of all elements to the RIGHT of i.
> Time: O(N), Space: O(1) auxiliary (output array doesn't count as auxiliary).

**Q5: What is the difference between Two Sum with an unsorted vs sorted array?**
> A:
> - **Unsorted**: Use a Hash Map. For each element, check if `target - arr[i]` exists in the map. O(N) time, O(N) space.
> - **Sorted**: Use Two Pointers. Start from both ends, move inward based on sum comparison. O(N) time, O(1) space — more space-efficient.

**Q6: How do you rotate an array by K positions?**
> A: Most elegant approach — Reverse technique (O(N) time, O(1) space):
> 1. Reverse the entire array.
> 2. Reverse the first K elements.
> 3. Reverse the remaining N-K elements.
> Example: `[1,2,3,4,5]` rotate by 2 → `[4,5,1,2,3]`.

---

## 🔴 Senior Level

**Q1: What is the time complexity of finding all subarrays and why can't we do better than O(N²)?**
> A: An array of N elements has N×(N+1)/2 subarrays (pairs of start and end indices). Simply enumerating them is O(N²). If we need to process each subarray's elements, it's O(N³). However, Kadane's Algorithm shows that finding the **maximum sum** subarray can be done in O(N) by exploiting the overlapping substructure — but this only works because we seek a single optimal, not all subarrays.

**Q2: How would you find the longest subarray with sum equal to K? What data structure helps?**
> A: Use a **Prefix Sum + Hash Map** approach. Compute `prefixSum` as you iterate. If `prefixSum - K` was seen before (stored in map), the subarray from that index to current has sum K. Update maxLength. Time: O(N), Space: O(N). The key insight: `sum[l..r] = prefixSum[r] - prefixSum[l-1] = K` → look up `prefixSum - K` in the map.

**Q3: How would you merge K sorted arrays optimally?**
> A: Use a **Min-Heap (Priority Queue)** of size K. Insert the first element from each array. Repeatedly extract the minimum, add it to the result, and insert the next element from the same array. Time: O(N log K) where N = total elements — each of N insertions into the heap costs O(log K). Space: O(K) for the heap. Simple pairwise merging would be O(N×K) or O(N log K) with divide and conquer.

**Q4: What is the "Trapping Rain Water" problem and what is the optimal solution?**
> A: Given an elevation map (array of heights), find how much water can be trapped after rain. For each index i, water trapped = `min(maxLeft[i], maxRight[i]) - height[i]` (if positive). Brute force: O(N²). Better: precompute `maxLeft` and `maxRight` arrays → O(N) time, O(N) space. Optimal: Two-pointer approach → O(N) time, **O(1) space**. Move from both ends, always processing the side with the smaller max — the shorter side determines water level.
