# Applications of Data Structures - Interview Questions

## Beginner Level

**Q1: Which data structure would you use to implement browser history (back/forward navigation)?**
A: A **Doubly Linked List (DLL)** is ideal. Each page is a node. The current page pointer moves backward (prev pointer) for "Back" and forward (next pointer) for "Forward". Visiting a new page truncates the forward list (delete all nodes after current). Alternatively, two stacks (back-stack and forward-stack) also work and are simpler to implement in practice.

**Q2: What data structure best models a task scheduler or print queue?**
A: A **Queue (FIFO)**. Tasks are enqueued when created and dequeued when executed, preserving arrival order. For priority-based scheduling (e.g., OS process scheduler), a **Priority Queue (Min/Max Heap)** is used — tasks are dequeued by priority rather than arrival time.

**Q3: What is an adjacency list vs. adjacency matrix for graph representation?**
A:
- **Adjacency Matrix**: A 2D N×N array where `matrix[i][j] = 1` if edge exists. Space: O(N²). Edge lookup: O(1). Iteration over neighbors: O(N). Best for dense graphs.
- **Adjacency List**: An array of lists where `list[i]` contains all neighbors of node i. Space: O(N + E). Edge lookup: O(degree). Iteration over neighbors: O(degree). Best for sparse graphs (most real-world graphs).

**Q4: Which data structure enables O(1) average time for insertion, deletion, and lookup?**
A: A **Hash Map (Hash Table)**. It uses a hash function to map keys to bucket indices, providing O(1) average for all three operations. Worst case is O(N) when all keys hash to the same bucket (collision), mitigated with good hash functions and resizing strategies.

**Q5: How is a Stack used in expression evaluation?**
A: Two stacks — one for operands, one for operators — process an infix expression. Operators are pushed/popped based on precedence. Alternatively, convert to Postfix (RPN) first using the Shunting-Yard algorithm, then evaluate RPN with a single operand stack: push numbers, on operator pop two operands, compute, push result. Also used for validating balanced parentheses (push on open bracket, pop and match on close bracket).

---

## Mid-Level

**Q1: How does an LRU (Least Recently Used) Cache work internally?**
A: LRU Cache combines a **Doubly Linked List** and a **HashMap**:
- DLL maintains order: most recently used node at the front (head), least recently used at the tail.
- HashMap maps each key to its DLL node for O(1) access.
- **get(key)**: look up in map → move node to front → return value. O(1).
- **put(key, value)**: if exists, update and move to front. If new: if at capacity, remove tail node and its map entry; insert new node at front and add to map. O(1).

**Q2: Which data structure is best for autocomplete/prefix search?**
A: A **Trie (Prefix Tree)**. Each node represents a character; paths from root to nodes spell prefixes. Insert/search: O(L) where L is word length. Prefix search: traverse to the prefix node, then DFS/BFS to collect all words beneath it. Space: O(total characters across all words). Compared to a hash set, a Trie naturally groups words by prefix without extra work.

**Q3: How would you implement a "Min Stack" — a stack that supports push, pop, and getMin in O(1)?**
A: Use two stacks: the main stack and an auxiliary `minStack`. On `push(x)`: push x to main stack; push `min(x, minStack.top())` to minStack. On `pop()`: pop from both stacks. `getMin()`: return `minStack.top()`. Both stacks always have the same number of elements — at position i, `minStack[i]` holds the minimum of all elements from 0 to i.

**Q4: How is a Queue implemented using two Stacks?**
A: Use two stacks: `inbox` and `outbox`. **Enqueue**: push to `inbox`. **Dequeue**: if `outbox` is empty, pop all elements from `inbox` and push to `outbox` (reverses order); then pop from `outbox`. Each element is moved at most once → amortized O(1) per operation. This is how many functional/persistent queue implementations work.

**Q5: How would you design a Hit Counter that counts hits in the last 5 minutes?**
A: Use a **circular buffer** of 300 slots (one per second for 300 seconds). Each slot stores `{timestamp, count}`. On hit: compute `second = timestamp % 300`. If stored timestamp matches current timestamp, increment count; else reset slot with current timestamp and count = 1. On `getHits(timestamp)`: sum counts for the last 300 seconds, skipping slots with timestamps outside the window. O(300) = O(1) for both operations.

---

## Senior Level

**Q1: How would you design a system to find the top-K most frequent words in a stream?**
A: Use a **HashMap** (word → frequency) combined with a **Min-Heap** of size K. As words arrive, update frequencies in the map. Periodically rebuild the heap from the map. For a continuous stream: maintain a heap of (frequency, word) pairs — on each update, if the word is already in the heap, update its priority; if not and heap size < K, insert; if heap is full and new word's frequency exceeds the minimum, replace the minimum. Total: O(N log K) time, O(K) space.

**Q2: Explain the trade-offs between adjacency list and matrix for a social network graph.**
A: A social network (e.g., Twitter) has ~500M users and average ~1000 connections each. Adjacency matrix: 500M × 500M bits ≈ 29 petabytes — completely infeasible. Adjacency list: 500M users × 1000 connections × ~8 bytes = ~4 TB — manageable and sparse. Edge lookup (does A follow B?) in a list is O(degree) — to make it O(1), use a HashMap of sets (adjacency map). This hybrid is the standard in production social graph stores.

**Q3: How does a Bloom Filter work and where would you apply it?**
A: A Bloom Filter is a probabilistic data structure using a bit array + multiple hash functions. **Insert**: hash the item with each function and set those bit positions to 1. **Query**: check all bit positions — if any is 0, the item is **definitely not present**; if all are 1, the item is **probably present** (false positives possible, false negatives impossible). Space-efficient: O(N) bits vs O(N × key_size) for a hash set. Applications: CDN cache checking (is this URL cached?), database query pre-filtering, spam detection, username uniqueness checking at signup.

**Q4: When would you use a Segment Tree vs. a Fenwick Tree (Binary Indexed Tree)?**
A:
- **Fenwick Tree (BIT)**: Simpler code, O(log N) prefix sum queries and point updates. Only supports operations with inverses (addition, XOR). ~2× faster in practice due to simpler structure.
- **Segment Tree**: More flexible — supports range minimum/maximum queries, range updates (with lazy propagation), arbitrary associative operations. More complex code but universally applicable.
- **Rule of thumb**: If you only need range sum/prefix sum with point updates, use BIT. For range min/max, range updates, or non-invertible operations, use Segment Tree.

**Q5: How would you design the data structures for an in-memory file system?**
A: Model directories as **Trie nodes** where children are a HashMap of `{name → node}`. Each node holds: `isFile` flag, `content` (for files), `children` map (for directories). Operations: `ls(path)` — traverse to path node, return children keys or filename. `mkdir(path)` — create nodes along the path. `addContentToFile(path, content)` — traverse/create path, set file content. All operations: O(L) where L is path depth. HashMap at each node enables O(1) child lookup.
