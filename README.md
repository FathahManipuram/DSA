# 📚 DSA — Data Structures & Algorithms

> **Week 21 · Brotype Practical**
> A structured, interview-focused study guide covering the 10 most essential DSA topics — from memory fundamentals to real-world data structure applications.

---

## 🗂️ Repository Structure

Each topic folder contains:

| File | Purpose |
|------|---------|
| `QUESTIONS.md` | Interview Q&A at Beginner, Mid-Level, and Senior level |
| `interview-questions.js` | Fully coded solutions with time & space complexity comments, runnable in Node.js |
| `README.md` *(Topics 1–5)* | Concept notes and theory for the topic |
| `*.js` *(Topics 1–5)* | Additional practice/concept files |

---

## 📂 Topics

### 01 · Memory Allocation & Memory Leak
📁 [`01-Memory-Allocation-and-Memory-Leak/`](./01-Memory-Allocation-and-Memory-Leak/)

| | |
|---|---|
| **Key Concepts** | Stack vs Heap, Garbage Collection, Memory Leaks, Call Stack |
| **Interview Focus** | How JS manages memory, common leak patterns, WeakMap/WeakRef |
| **Files** | `QUESTIONS.md` · `interview-questions.js` · `01-stack-vs-heap.js` · `02-garbage-collection.js` · `README.md` |

---

### 02 · Complexity Analysis
📁 [`02-Complexity-Analysis/`](./02-Complexity-Analysis/)

| | |
|---|---|
| **Key Concepts** | Time Complexity, Space Complexity, Best/Average/Worst Case |
| **Interview Focus** | Calculating complexity, trade-offs, common pitfalls |
| **Files** | `QUESTIONS.md` · `interview-questions.js` · `01-time-complexity.js` · `02-space-complexity.js` · `README.md` |

---

### 03 · Data Structures & Algorithms Overview
📁 [`03-Data-Structures-and-Algorithms/`](./03-Data-Structures-and-Algorithms/)

| | |
|---|---|
| **Key Concepts** | DS classification (Linear/Non-Linear), Algorithm types, Problem-solving frameworks |
| **Interview Focus** | Choosing the right DS, algorithm design patterns |
| **Files** | `QUESTIONS.md` · `interview-questions.js` · `01-ds-classification.js` · `README.md` |

---

### 04 · Asymptotic Analysis
📁 [`04-Asymptotic-Analysis/`](./04-Asymptotic-Analysis/)

| | |
|---|---|
| **Key Concepts** | Big-O, Big-Ω, Big-Θ, Amortized Analysis, Master Theorem |
| **Interview Focus** | Formal notation, complexity classes, recurrence relations |
| **Files** | `QUESTIONS.md` · `interview-questions.js` · `01-asymptotic-notation.js` · `README.md` |

---

### 05 · Arrays
📁 [`05-Array/`](./05-Array/)

| | |
|---|---|
| **Key Concepts** | Array internals, Two Pointers, Sliding Window, Prefix/Suffix sums, Kadane's Algorithm |
| **Interview Focus** | In-place manipulation, subarray problems, sorting-based approaches |
| **Files** | `QUESTIONS.md` · `interview-questions.js` · `01-array-basics.js` · `02-array-manipulation.js` · `03-array-statistics.js` · `04-two-pointer-problems.js` · `05-prefix-suffix.js` · `06-array-recursion.js` · `README.md` |

---

### 06 · Linked List
📁 [`06-Linked-List/`](./06-Linked-List/)

| | |
|---|---|
| **Key Concepts** | Singly / Doubly / Circular LL, Floyd's Cycle Detection, Two Pointers |
| **Interview Focus** | Reverse, cycle detection, merge sorted lists, LRU cache, remove Nth from end |
| **Coded Problems** | Reverse LL · Detect Cycle · Find Middle · Merge Two Sorted · Remove Nth From End · Palindrome LL · Intersection of Two Lists · LRU Cache |
| **Files** | `QUESTIONS.md` · `interview-questions.js` |

---

### 07 · Strings
📁 [`07-String/`](./07-String/)

| | |
|---|---|
| **Key Concepts** | Immutability, Sliding Window, Two Pointers, KMP algorithm, Anagram/Palindrome |
| **Interview Focus** | Pattern matching, substring problems, string manipulation |
| **Coded Problems** | Valid Anagram · Palindrome II · Longest Common Prefix · String Compression · Count & Say · Valid Parentheses · Roman to Integer · Reverse Words · Longest Substring Without Repeating · Group Anagrams |
| **Files** | `QUESTIONS.md` · `interview-questions.js` |

---

### 08 · Linear & Binary Search
📁 [`08-Linear-and-Binary-Search/`](./08-Linear-and-Binary-Search/)

| | |
|---|---|
| **Key Concepts** | Why sorted is required, O(log N) intuition, Binary Search on Answer, Rotated Arrays |
| **Interview Focus** | 2D matrix search, peak element, search variants, feasibility problems |
| **Coded Problems** | Linear Search · Binary Search · Find Peak · Find Min in Rotated · Search 2D Matrix · Sqrt · Guess Number · Koko Eating Bananas · Search Rotated · First & Last Position |
| **Files** | `QUESTIONS.md` · `interview-questions.js` |

---

### 09 · Recursion
📁 [`09-Recursion/`](./09-Recursion/)

| | |
|---|---|
| **Key Concepts** | Base case, Head/Tail recursion, Call stack, Memoization vs Tabulation, Backtracking |
| **Interview Focus** | Tower of Hanoi, generating combinations, grid problems, recursion → DP |
| **Coded Problems** | Tower of Hanoi · Flood Fill · Letter Combinations · Generate Parentheses · Word Search · N-Queens · Climbing Stairs (pure + memoized) · Fast Power · Permutations |
| **Files** | `QUESTIONS.md` · `interview-questions.js` |

---

### 10 · Applications of Data Structures
📁 [`10-Applications-of-Data-Structures/`](./10-Applications-of-Data-Structures/)

| | |
|---|---|
| **Key Concepts** | LRU Cache (DLL + HashMap), Trie (Autocomplete), Circular Buffer, Hit Counter, Graph representations |
| **Interview Focus** | System design with DS, real-world problem modeling, O(1) design patterns |
| **Coded Problems** | LRU Cache · Min Stack · Hit Counter · Queue via 2 Stacks · Stack via Queue · Circular Buffer · Trie + Autocomplete · Browser History |
| **Files** | `QUESTIONS.md` · `interview-questions.js` |

---

## 🚀 How to Use

### Run any coded solution
```bash
node 06-Linked-List/interview-questions.js
node 07-String/interview-questions.js
node 08-Linear-and-Binary-Search/interview-questions.js
node 09-Recursion/interview-questions.js
node 10-Applications-of-Data-Structures/interview-questions.js
```

### Recommended Study Order

```
Memory & Complexity (01 → 02 → 04)
        ↓
Core DS Theory (03)
        ↓
Arrays (05)  →  Strings (07)
        ↓
Linked Lists (06)
        ↓
Search Algorithms (08)
        ↓
Recursion & Backtracking (09)
        ↓
DS Applications & System Design (10)
```

---

## 📊 Complexity Quick Reference

| Data Structure | Access | Search | Insert | Delete |
|----------------|--------|--------|--------|--------|
| Array | O(1) | O(N) | O(N) | O(N) |
| Linked List | O(N) | O(N) | O(1)* | O(1)* |
| Hash Map | O(1) avg | O(1) avg | O(1) avg | O(1) avg |
| Stack / Queue | O(N) | O(N) | O(1) | O(1) |
| Binary Search | — | O(log N) | — | — |
| Trie | — | O(L) | O(L) | O(L) |

*at a known node

---

## 🎯 Interview Difficulty Breakdown

Each `QUESTIONS.md` covers three levels:

| Level | Typical Role | Focus |
|-------|-------------|-------|
| 🟢 **Beginner** | Junior / Intern | Definitions, basic concepts, simple trade-offs |
| 🟡 **Mid-Level** | Mid-level Engineer | Problem solving, algorithm design, complexity analysis |
| 🔴 **Senior** | Senior / Staff | System design, optimization, edge cases, trade-offs at scale |

---

> 💡 **Tip:** After reading a question in `QUESTIONS.md`, try to code the solution yourself before looking at `interview-questions.js`. Each solution includes the problem name, difficulty, and time/space complexity as a comment header.
