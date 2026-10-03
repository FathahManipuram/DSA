# Recursion - Interview Questions

## Beginner Level

**Q1: What is recursion and what are its two essential components?**
A: Recursion is a technique where a function calls itself to solve a smaller version of the same problem. Two essential components:
1. **Base Case**: The terminating condition that stops the recursion (no further self-call). Without it, the function recurses infinitely.
2. **Recursive Case**: The part where the function calls itself with a simpler/smaller input, progressing toward the base case.

**Q2: Why is a base case critical in recursion?**
A: Without a base case (or with an unreachable one), the function keeps calling itself indefinitely, placing activation frames on the call stack until the stack memory is exhausted, resulting in a **Stack Overflow** (RangeError: Maximum call stack size exceeded in JavaScript). The base case is the anchor that guarantees the recursion terminates.

**Q3: What is the difference between Head Recursion and Tail Recursion?**
A:
- **Head Recursion**: The recursive call happens **before** any processing in the function. The function first descends all the way down to the base case, then processes on the way back up. Example: `return n + sumHead(n-1)` (processes after the call returns).
- **Tail Recursion**: The recursive call is the **last operation** in the function — no work is done after it returns. Many compilers/runtimes can optimize tail calls by reusing the current stack frame, effectively converting recursion to iteration. Example: `return sumTail(n-1, acc + n)`.

**Q4: What is the Tower of Hanoi problem and what is its time complexity?**
A: Move N disks from a source peg to a destination peg using an auxiliary peg, with the rule that you can never place a larger disk on a smaller one. Recursive solution: (1) Move top N-1 disks from source to auxiliary. (2) Move the largest disk from source to destination. (3) Move N-1 disks from auxiliary to destination. Total moves = 2^N - 1 → **O(2^N)** time. This is inherently exponential — no faster algorithm exists.

**Q5: When should you NOT use recursion?**
A: Avoid recursion when:
- The **recursion depth is large** — risk of stack overflow (e.g., recursion on a linked list of 100,000 nodes).
- An **iterative solution is equally simple** — no need for the overhead.
- **Performance is critical** — function call overhead and stack frame allocation are costlier than loop iterations.
- The problem has **no natural recursive substructure** (forcing recursion would be unnatural).
- The language/runtime does **not support tail-call optimization** and tail recursion would be used.

---

## Mid-Level

**Q1: What is Memoization vs. Tabulation (Top-Down vs. Bottom-Up DP)?**
A:
- **Memoization (Top-Down)**: Write the recursive solution, then cache results of subproblems in a map/array to avoid recomputation. Computes only the subproblems actually needed. Natural to write but has call stack overhead.
- **Tabulation (Bottom-Up)**: Iteratively fill a DP table starting from the smallest subproblems up to the full problem. No recursion overhead, better cache performance, and avoids stack overflow. Requires computing all subproblems even if some are unnecessary.
- Both achieve the same asymptotic complexity; tabulation typically has lower constant factors.

**Q2: How does recursion relate to the call stack?**
A: Every function call pushes an **activation record (stack frame)** onto the call stack containing: local variables, parameters, and the return address. Recursive calls push multiple frames. When a base case is reached, frames are popped as functions return. Each frame consumes memory (typically 1–8 KB), so deep recursion can exhaust the stack (default ~1–10 MB in most environments).

**Q3: How do you generate all parentheses combinations for N pairs?**
A: Use backtracking recursion with two counters: `open` (number of `(` placed) and `close` (number of `)` placed). Rules: add `(` if `open < N`; add `)` if `close < open`. When both equal N, add to result. This ensures only valid combinations are generated. States explored: O(4^N / √N) (Catalan number) — the number of valid combinations.

**Q4: How would you implement Flood Fill recursively?**
A: Given a 2D grid, starting position, and new color: if the current cell's color equals the original color, repaint it and recursively fill all 4 (or 8) neighbors. The base cases are: out of bounds, cell already has the new color, or cell has a different original color. Time: O(M × N), Space: O(M × N) call stack in worst case.

**Q5: How does recursion differ from Dynamic Programming?**
A: Recursion is a **technique** (a function calling itself). Dynamic Programming is an **optimization strategy** that can use recursion (memoization) or iteration (tabulation) to avoid solving the same subproblem multiple times. Pure recursion (without memoization) may recompute overlapping subproblems exponentially. DP adds the constraint that subproblem results are cached — transforming exponential time to polynomial.

---

## Senior Level

**Q1: What is tail-call optimization (TCO) and does JavaScript support it?**
A: TCO is a compiler/runtime optimization where a tail-recursive call reuses the current stack frame instead of creating a new one, converting recursion to O(1) space. The ES6 specification **mandates** TCO in strict mode, but in practice, **only Safari's JavaScriptCore** implements it. V8 (Node.js, Chrome) and SpiderMonkey (Firefox) do not implement TCO due to performance concerns and debugging complexity. Therefore, for large inputs in Node.js, prefer iterative solutions or trampoline patterns.

**Q2: What is a Trampoline and how does it enable deep recursion without stack overflow?**
A: A trampoline is a loop that repeatedly calls a function as long as it returns another function (a thunk), rather than a value. Instead of the recursive function calling itself directly, it returns a thunk (deferred call). The trampoline loop executes thunks one at a time on the heap rather than the call stack. This achieves O(1) stack depth for any recursion depth — a workaround for missing TCO.

**Q3: How does the N-Queens problem use recursive backtracking and what is its complexity?**
A: Place N queens on an N×N board such that no two queens threaten each other. Backtracking: place a queen in each row, column by column. Before placing, check if the position is safe (no conflicts with existing queens). If unsafe, backtrack and try the next column. Pruning is done via bitmasks for O(1) safety checks. Time complexity: O(N!) in the worst case (N choices for row 1, N-1 for row 2, etc.) — approximately O(N!) but with heavy pruning in practice.

**Q4: How would you convert a recursive DFS into an iterative one?**
A: Replace the call stack with an explicit stack (array). Push the starting node. Loop: pop a node, process it, push its unvisited neighbors. This avoids call stack overflow for deep graphs and gives more explicit control over traversal order. The behavior is identical — the OS call stack and the explicit stack manage the same state, but the heap-allocated stack is not size-limited like the call stack.
