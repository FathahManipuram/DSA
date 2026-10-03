# Topic 4: Asymptotic Analysis (Big-O Notation)

## 1. Overview
Asymptotic Analysis defines the mathematical bounds of an algorithm's performance when input size $N$ approaches infinity.

## 2. Asymptotic Notations
- **Big-O Notation ($O$)**: Represents the **Upper Bound** (Worst-case complexity). $f(N) = O(g(N))$ means $f(N) \le c \cdot g(N)$ for all $N \ge N_0$.
- **Big-Omega Notation ($\Omega$)**: Represents the **Lower Bound** (Best-case complexity). $f(N) = \Omega(g(N))$ means $f(N) \ge c \cdot g(N)$ for all $N \ge N_0$.
- **Big-Theta Notation ($\Theta$)**: Represents the **Tight Bound** (Average/Exact complexity). $f(N) = \Theta(g(N))$ if $f(N) = O(g(N))$ and $f(N) = \Omega(g(N))$.

## 3. Growth Rate Hierarchy
$$O(1) < O(\log N) < O(\sqrt{N}) < O(N) < O(N \log N) < O(N^2) < O(N^3) < O(2^N) < O(N!)$$

## 4. Rules for Calculating Big-O
1. **Drop Constants**: $O(2N + 5) \rightarrow O(N)$
2. **Drop Non-Dominant Terms**: $O(N^2 + 3N + 100) \rightarrow O(N^2)$
3. **Sequential Steps (Add)**: Loop 1 ($O(A)$) followed by Loop 2 ($O(B)$) $\rightarrow O(A + B)$
4. **Nested Steps (Multiply)**: Outer Loop ($O(A)$) containing Inner Loop ($O(B)$) $\rightarrow O(A \cdot B)$

## 5. File Inventory
- `01-asymptotic-notations-demo.js`: Programmatic step counting and empirical growth demonstration.
