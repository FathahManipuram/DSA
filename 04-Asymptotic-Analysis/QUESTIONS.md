# Interview Questions — Asymptotic Analysis (Big-O Notation)

---

## 🟢 Beginner Level

**Q1: What is Big-O notation and why do we use it?**
> A: Big-O notation is a mathematical way to describe the upper bound (worst case) of how an algorithm's time or space requirements grow relative to input size `N` as N approaches infinity. We use it because:
> 1. Actual execution time varies by hardware, OS, and compiler — Big-O is hardware-independent.
> 2. It focuses on growth rate rather than exact values, letting us compare algorithms at scale.
> 3. It allows us to predict performance for large inputs before writing code.

**Q2: What does O(1) mean? Give three real examples.**
> A: O(1) — Constant time. The operation takes the same time regardless of input size.
> Examples:
> 1. Accessing array element by index: `arr[42]`
> 2. Hash Map key lookup: `map.get("key")`
> 3. Stack `push` and `pop`
> Note: O(1) does NOT mean "exactly 1 operation" — it means "bounded by a constant."

**Q3: What does O(log N) mean? Give an intuitive explanation.**
> A: O(log N) means the algorithm eliminates a constant fraction of the problem at each step (usually half). For N = 1,000,000, it takes only ~20 steps (log₂(1,000,000) ≈ 20). Example: Binary Search — each comparison eliminates half the remaining array. The "log" is base-2 in most CS contexts.

**Q4: Order these from fastest to slowest growth: O(N log N), O(N), O(2^N), O(1), O(N²), O(log N).**
> A: O(1) < O(log N) < O(N) < O(N log N) < O(N²) < O(2^N)
> At N = 64: O(1)=1, O(log N)=6, O(N)=64, O(N log N)=384, O(N²)=4096, O(2^N)=18,446,744,073,709,551,616.

**Q5: What is the Big-O of two independent consecutive loops?**
> A: If one loop is O(A) and the second is O(B), the total is O(A + B). If both loop over the same input N, it is O(N + N) = O(2N) → simplified to O(N). Drop constants: O(2N) = O(N).

**Q6: What is the Big-O of nested loops?**
> A: Nested loops multiply their complexities. An outer loop O(N) containing an inner loop O(N) = O(N × N) = O(N²). An outer loop O(N) containing an inner loop that runs O(log N) iterations = O(N log N).

---

## 🟡 Mid-Level

**Q1: What is the difference between Big-O (O), Big-Omega (Ω), and Big-Theta (Θ)?**
> A:
> - **Big-O (O)**: Upper bound — worst-case guarantee. f(N) ≤ c·g(N) for all N ≥ N₀.
> - **Big-Omega (Ω)**: Lower bound — best-case guarantee. f(N) ≥ c·g(N) for all N ≥ N₀.
> - **Big-Theta (Θ)**: Tight bound — exact growth rate when upper and lower bounds match. f(N) = Θ(g(N)) iff f(N) = O(g(N)) AND f(N) = Ω(g(N)).
> Example: Linear Search is O(N) worst case, Ω(1) best case (first element), Θ(N) on average over random inputs.

**Q2: How do you simplify O(N³ + 5N² + 100N + 1000)?**
> A: 
> 1. Drop all lower-order terms (non-dominant): N³ dominates N², 100N, 1000.
> 2. Drop constants: 1·N³.
> Result: **O(N³)**
> Rule: Only keep the fastest-growing term. Constants and lower-order terms become negligible as N → ∞.

**Q3: What is the time complexity of a function that cuts input in half recursively and does O(N) work at each level?**
> A: This is Merge Sort's recurrence: `T(N) = 2T(N/2) + O(N)`. The recursion has O(log N) levels (halving), and at each level O(N) total work is done across all calls. Result: **O(N log N)**. This can also be verified with the Master Theorem.

**Q4: Can an O(N²) algorithm ever be faster in practice than an O(N log N) algorithm?**
> A: Yes, for small N. Big-O describes growth at large N but ignores constants. If the O(N²) algorithm has a tiny constant (e.g. Insertion Sort with simple comparisons) and the O(N log N) has large overhead (e.g. Merge Sort with memory allocation), the O(N²) can win for small arrays (N < 10-20). This is why Timsort (used in Python and Java) switches to Insertion Sort for small subarrays.

**Q5: What is the space complexity of a recursive algorithm that recurses N times?**
> A: Each recursive call adds a stack frame to the Call Stack. If the recursion depth is N (e.g. `factorial(N)`, linear recursion), the space complexity is O(N) — the stack holds N frames simultaneously. If the recursion tree has logarithmic depth (e.g. `binarySearch`), space is O(log N).

**Q6: What is O(N!) and when does it appear?**
> A: O(N!) — factorial time — grows catastrophically fast: 10! = 3,628,800; 20! ≈ 2.4 × 10¹⁸. It typically appears in algorithms that generate all permutations (e.g. brute-force Travelling Salesman Problem, generating all orderings). For N = 15, it is already computationally infeasible without pruning. Backtracking + pruning is used to make such algorithms practical.

---

## 🔴 Senior Level

**Q1: What is amortized analysis and how does it differ from worst-case analysis?**
> A: Worst-case analysis considers the single most expensive operation in isolation. Amortized analysis considers the average cost per operation over a sequence of operations. Example: dynamic array `push` is O(N) worst case (when resizing) but O(1) amortized because resizing happens exponentially rarely — doubling capacity means the total copy work over N pushes is 1 + 2 + 4 + ... + N < 2N = O(N) total, or O(1) per push.

**Q2: State the Master Theorem and apply it to T(N) = 3T(N/4) + O(N²).**
> A: Master Theorem for T(N) = aT(N/b) + f(N):
> - Case 1: f(N) = O(N^(log_b a - ε)) → T(N) = Θ(N^(log_b a))
> - Case 2: f(N) = Θ(N^(log_b a)) → T(N) = Θ(N^(log_b a) · log N)
> - Case 3: f(N) = Ω(N^(log_b a + ε)) → T(N) = Θ(f(N))
>
> For T(N) = 3T(N/4) + O(N²): a=3, b=4, f(N)=N². log₄(3) ≈ 0.79. N^0.79 vs N². Since f(N) = N² = Ω(N^(0.79+ε)) → **Case 3** → T(N) = **Θ(N²)**.

**Q3: Why is QuickSort O(N log N) on average but O(N²) worst case? How do we mitigate the worst case?**
> A: QuickSort picks a pivot and partitions around it. If the pivot is always the min or max element (already-sorted or reverse-sorted input), each partition reduces the array by only 1 element — giving O(N) levels of depth × O(N) per level = O(N²). On average with a random pivot, partitions are balanced → O(N log N). Mitigations: **Random pivot selection** (randomized QuickSort), **Median-of-three pivot** (pick median of first/middle/last), or **Introsort** (hybrid QuickSort + Heap Sort, used in C++ STL) switches to HeapSort when recursion depth exceeds O(log N) to guarantee O(N log N) worst case.

**Q4: What is the difference between P, NP, and NP-Complete problems?**
> A:
> - **P**: Problems solvable in polynomial time O(N^k). Example: Sorting, Shortest Path (Dijkstra).
> - **NP**: Problems where a given solution can be *verified* in polynomial time, but finding the solution may take exponential time. Example: Sudoku verification.
> - **NP-Complete**: The hardest problems in NP — if any NP-Complete problem is solvable in P, then P = NP. Examples: Boolean Satisfiability (SAT), Travelling Salesman (decision version), Subset Sum.
> The P vs NP question — whether every problem whose solution can be quickly verified can also be quickly solved — is one of the Millennium Prize Problems and remains unsolved.
