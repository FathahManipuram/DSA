# Linked List - Interview Questions

## Beginner Level

**Q1: What is a Linked List and how does it differ from an array?**
A: A Linked List is a linear data structure where elements (nodes) are stored in non-contiguous memory locations and each node holds data plus a pointer to the next node. Arrays store elements in contiguous memory and allow O(1) random access by index. Linked Lists require O(N) traversal to reach an element but offer O(1) insertion/deletion at a known node without shifting elements.

**Q2: What are the three main types of Linked Lists?**
A:
- **Singly Linked List**: Each node points only to the next node. Traversal is one-directional.
- **Doubly Linked List (DLL)**: Each node has pointers to both next and previous nodes. Allows bidirectional traversal but uses more memory.
- **Circular Linked List**: The last node points back to the head (can be singly or doubly). Useful for round-robin scheduling.

**Q3: What are the advantages of a Linked List over an array?**
A:
- Dynamic size — no need to declare size upfront.
- O(1) insertion/deletion at the head or at a known node (no element shifting).
- Efficient for implementing stacks and queues.
- Memory is allocated only as needed (no wasted pre-allocated space).

**Q4: What are the disadvantages of a Linked List compared to an array?**
A:
- No random access — must traverse from head to reach index N → O(N).
- Extra memory per node for pointer storage.
- Poor cache locality because nodes are scattered in memory (arrays benefit from CPU cache lines).
- No built-in binary search support without extra work.

**Q5: How do you reverse a singly linked list?**
A: Use three pointers — `prev`, `curr`, and `next`. Iterate through the list: save `curr.next` in `next`, point `curr.next` to `prev`, advance `prev` to `curr`, advance `curr` to `next`. After the loop, `prev` is the new head. Time: O(N), Space: O(1).

---

## Mid-Level

**Q1: How does Floyd's Cycle Detection Algorithm (Tortoise and Hare) work?**
A: Two pointers start at the head — `slow` moves one step at a time and `fast` moves two steps. If there is a cycle, `fast` will eventually lap `slow` and they will meet inside the cycle. If `fast` reaches `null`, no cycle exists. To find the cycle start: after detection, reset one pointer to `head` and advance both one step at a time — they meet at the cycle entry node. Time: O(N), Space: O(1).

**Q2: How do you find the middle node of a linked list efficiently?**
A: Use Floyd's two-pointer technique: `slow` advances one step, `fast` advances two steps. When `fast` reaches the end, `slow` is at the middle. For even-length lists, `slow` ends at the second middle node (adjust by checking `fast.next`). Time: O(N), Space: O(1).

**Q3: How do you merge two sorted linked lists?**
A: Use a dummy head node. Compare the current nodes of both lists: attach the smaller one to the result list and advance that list's pointer. Continue until one list is exhausted, then append the remainder of the other list. Time: O(M + N), Space: O(1) iterative or O(M + N) recursive.

**Q4: How do you remove the Nth node from the end of a linked list?**
A: Use two pointers with a gap of N nodes. Move the `fast` pointer N steps ahead. Then advance both `slow` and `fast` together until `fast` reaches the last node. `slow.next` is the node to remove — redirect `slow.next = slow.next.next`. A dummy head simplifies edge cases like removing the actual head. Time: O(N), Space: O(1).

**Q5: How do you detect if a linked list is a palindrome?**
A: (1) Find the middle using slow/fast pointers. (2) Reverse the second half. (3) Compare the first half with the reversed second half node by node. (4) Optionally restore the list. Time: O(N), Space: O(1).

**Q6: How do you find the intersection point of two linked lists?**
A: Use two pointers, one on each list. When one pointer reaches the end of its list, redirect it to the head of the other list. Both pointers will meet at the intersection node after traversing a combined path of (L1 + L2) nodes. If no intersection, both become `null` simultaneously. Time: O(M + N), Space: O(1).

---

## Senior Level

**Q1: How would you implement an LRU Cache using a Linked List?**
A: Combine a **Doubly Linked List (DLL)** with a **HashMap**. The DLL maintains access order — most recently used at the front, least recently used at the tail. The HashMap provides O(1) key-to-node lookup. On `get`: move accessed node to front. On `put`: if key exists, update and move to front; if capacity is exceeded, remove the tail node and delete its key from the map, then insert the new node at the front. Both operations are O(1).

**Q2: What is the difference between deleting a node when you have a reference to it vs. when you only have its value?**
A: If you have a direct reference to the node (and it is not the tail), you can copy the next node's value into the current node and delete the next node — O(1). If you have only the value, you must traverse from the head to find the node — O(N). Always clarify which constraint applies in an interview setting.

**Q3: Explain the memory layout difference between arrays and linked lists and its performance implications.**
A: Arrays store elements contiguously, exploiting spatial locality — CPU prefetches adjacent memory into cache, making sequential reads very fast (cache-friendly). Linked list nodes are heap-allocated separately, causing cache misses on traversal. For read-heavy workloads on large datasets, arrays often outperform linked lists even if the Big-O is the same, due to this constant factor difference.

**Q4: When would you choose a Doubly Linked List over a Singly Linked List in a production system?**
A: Choose DLL when you need: O(1) deletion given only a node reference (no need to find predecessor), bidirectional traversal (e.g., browser history, LRU cache), efficient operations at both ends (deque), or undo/redo functionality. The trade-off is double the pointer memory per node and more complex pointer management.

**Q5: How does a Skip List improve on a standard linked list and what are its time complexities?**
A: A Skip List layers multiple linked lists on top of each other with exponentially decreasing node counts at higher levels. Searching starts at the highest level and drops down, skipping large sections. Expected time: O(log N) for search, insert, and delete — comparable to a balanced BST but simpler to implement and lock-friendly in concurrent settings. Space: O(N log N) expected.
