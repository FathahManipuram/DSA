# Interview Questions — Complexity Analysis

---

## 🟢 Beginner Level

**Q1: What is Time Complexity?**
> A: Time Complexity measures how the number of operations an algorithm performs grows as the input size `N` increases. It does NOT measure actual clock time (which varies by hardware) — it measures the rate of growth. We express it using Big-O notation to describe the worst-case growth rate, e.g. `O(N)` means the operations grow linearly with input size.

**Q2: What is Space Complexity?**
> A: Space Complexity measures the total memory an algorithm uses relative to input size. It includes:
> - **Input Space**: Memory used to store the input itself.
> - **Auxiliary Space**: Extra memory the algorithm creates during execution (temp variables, recursion stack, new arrays).
> In interviews, when someone says "space complexity" they usually mean **auxiliary space** only.

**Q3: What is the difference between Time Complexity and Space Complexity?**
> A: Time Complexity measures computational steps (CPU usage). Space Complexity measures memory consumption. Often there is a trade-off — you can reduce time by using more memory (e.g. caching/memoization), or reduce memory by doing more computation (e.g. recomputing instead of storing results).

**Q4: What does O(1) time complexity mean?**
> A: O(1) means constant time — the algorithm always performs the same number of operations regardless of input size. Example: accessing an array element by index (`arr[5]`), pushing to an array, hash map lookup. The "1" does not mean exactly 1 operation — it means the number of operations is bounded by a constant.

**Q5: What does O(N) time complexity mean? Give an example.**
> A: O(N) means linear time — the number of operations grows proportionally to input size. If input doubles, operations double. Example: a single `for` loop that iterates over an array of N elements once (linear search, finding max/min, counting elements).

**Q6: What does O(N²) time complexity mean? Give an example.**
> A: O(N²) means quadratic time — typically caused by nested loops where each loop iterates N times. Example: Bubble Sort, Selection Sort, checking all pairs in an array. If N = 1000, you do 1,000,000 operations.

**Q7: What is an in-place algorithm?**
> A: An in-place algorithm performs its operations using O(1) auxiliary space — it modifies the input data structure directly without creating a copy proportional to N. Example: reversing an array with two pointers uses O(1) auxiliary space, whereas creating a new reversed array uses O(N) auxiliary space.

---

## 🟡 Mid-Level

**Q1: How do you calculate the time complexity of a loop?**
> A: Count how many times the loop body executes relative to N:
> - Single loop 0 to N → O(N)
> - Nested loop both 0 to N → O(N²)
> - Loop that halves the index each iteration (`i = i * 2` or `i = i / 2`) → O(log N)
> - Loop 0 to N with inner loop 0 to M → O(N × M)
> Drop constants and lower-order terms from the final expression.

**Q2: What is the time complexity of recursive Fibonacci and why?**
> A: Naive recursive Fibonacci `fib(n) = fib(n-1) + fib(n-2)` has O(2^N) time complexity because each call branches into two more calls, creating a binary recursion tree of depth N. Space complexity is O(N) due to the call stack depth. With memoization (Dynamic Programming), it reduces to O(N) time and O(N) space.

**Q3: How does O(log N) arise? Give an example with intuition.**
> A: O(log N) arises when an algorithm repeatedly reduces the problem size by a constant factor (usually halving). Binary Search is the classic example: on each step you eliminate half the search space. For N = 1,000,000, you need only ~20 comparisons (2^20 ≈ 1M). The base-2 logarithm log₂(N) counts how many halvings reach 1.

**Q4: What is the time and space complexity of Merge Sort?**
> A: Merge Sort has:
> - **Time**: O(N log N) — the array is split log N times (depth of recursion), and at each level merging all elements takes O(N) total.
> - **Space**: O(N) auxiliary — temporary arrays are created during merging. The recursion stack adds O(log N) space.
> It is stable and is the standard choice for sorting linked lists.

**Q5: How do you analyze space complexity of a recursive algorithm?**
> A: The key factor is **recursion depth** — each active function call occupies a stack frame. If a function recurses N times before hitting the base case (e.g. linear recursion), the auxiliary space is O(N). If it recurses log N times (e.g. Binary Search recursive), the space is O(log N). Tail-recursive algorithms can be optimized to O(1) stack space by some engines.

**Q6: What is the time complexity of Hash Map operations and when can it degrade?**
> A: Hash Map average case is O(1) for insert, lookup, and delete. In the worst case (all keys hash to the same bucket — collision attack), it degrades to O(N) per operation. Modern JS engines use randomized hashing to mitigate this. The amortized cost of building a map with N elements is O(N).

---

## 🔴 Senior Level

**Q1: What is amortized time complexity? Explain with a dynamic array example.**
> A: Amortized analysis averages the cost of expensive operations over a sequence. A dynamic array doubles capacity when full. Most `push` operations are O(1), but occasional resizes cost O(N) (copying all elements). Amortized over N pushes, each element is copied at most O(log N) times total → O(1) amortized per push. This is why `Array.push` in JavaScript is described as O(1) amortized.

**Q2: How do you solve a recurrence relation to find time complexity? (e.g. Merge Sort)**
> A: Use the **Master Theorem** for recurrences of the form `T(N) = aT(N/b) + f(N)`:
> - `a` = number of subproblems
> - `b` = factor by which input shrinks
> - `f(N)` = cost of work done outside recursive calls
> For Merge Sort: `T(N) = 2T(N/2) + O(N)`. Here a=2, b=2, f(N)=N. Since N^(log₂2) = N = f(N), we're in Case 2 of Master Theorem → T(N) = O(N log N).

**Q3: What is the difference between best-case, worst-case, and average-case complexity? When does each matter?**
> A: 
> - **Best Case (Ω)**: Minimum operations for any valid input of size N. Rarely useful in practice (inputs are rarely best-case).
> - **Worst Case (O)**: Maximum operations for the most adversarial input. This is the standard guarantee — always achievable.
> - **Average Case (Θ)**: Expected operations over uniformly random inputs. Relevant for QuickSort (O(N log N) average, O(N²) worst), which is usually fast in practice. Used in probabilistic or randomized algorithm analysis.

**Q4: Why is O(N log N) considered optimal for comparison-based sorting?**
> A: There is a theoretical lower bound proof: any comparison-based sorting algorithm must make at least Ω(N log N) comparisons in the worst case. This is derived from decision tree analysis — a decision tree for sorting N elements has N! leaves, so its minimum height is log₂(N!) = Ω(N log N) by Stirling's approximation. Algorithms like Merge Sort and Heap Sort achieve this bound optimally.
