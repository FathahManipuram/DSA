# Interview Questions — Data Structures & Algorithms Overview

---

## 🟢 Beginner Level

**Q1: What is a Data Structure?**
> A: A Data Structure is a way of organizing and storing data in a computer so it can be accessed and modified efficiently. Choosing the right data structure for a problem directly affects the time and space complexity of the solution. Common examples: Array, Linked List, Stack, Queue, Hash Map, Tree, Graph.

**Q2: What is an Algorithm?**
> A: An Algorithm is a finite, well-defined sequence of instructions that takes an input, performs a computation, and produces an output. Five essential properties:
> 1. **Input** — zero or more inputs.
> 2. **Output** — at least one output.
> 3. **Definiteness** — each step is unambiguous.
> 4. **Finiteness** — terminates after a finite number of steps.
> 5. **Effectiveness** — each step is basic enough to be carried out.

**Q3: What is the difference between a Linear and a Non-Linear data structure?**
> A: In a **Linear** data structure, elements are arranged sequentially, and each element has exactly one predecessor and one successor (except first and last). Examples: Array, Linked List, Stack, Queue. In a **Non-Linear** data structure, elements can have multiple predecessors or successors and are not arranged sequentially. Examples: Tree, Graph, Heap, Trie. Non-linear structures model hierarchical or interconnected relationships.

**Q4: What is the difference between Primitive and Non-Primitive data types?**
> A: **Primitive** types are directly supported by the programming language and hold a single value (Number, String, Boolean, null, undefined, Symbol, BigInt in JS). They are stored on the Stack. **Non-Primitive** types are user-defined or composite — they hold collections or structures of primitives (Object, Array, Function). They are stored on the Heap with references on the Stack.

**Q5: What is a Stack data structure? What are its core operations?**
> A: A Stack is a linear data structure following **LIFO** (Last In, First Out) order. Core operations:
> - `push(val)` — Add element to top. O(1)
> - `pop()` — Remove element from top. O(1)
> - `peek()` — View top element without removing. O(1)
> - `isEmpty()` — Check if stack is empty. O(1)
> Real-world uses: function call stack, undo/redo, expression parsing, DFS traversal.

**Q6: What is a Queue data structure? How is it different from Stack?**
> A: A Queue is a linear data structure following **FIFO** (First In, First Out) order. Core operations:
> - `enqueue(val)` — Add to rear. O(1)
> - `dequeue()` — Remove from front. O(1)
> Stack is LIFO (last added is first removed). Queue is FIFO (first added is first removed).
> Real-world uses: CPU task scheduling, BFS traversal, printer queue, message broker (Kafka/RabbitMQ).

**Q7: Name one real-world application for each: Array, Linked List, Stack, Queue, Hash Map.**
> A:
> - **Array**: Image pixel grid storage.
> - **Linked List**: Browser history (Back/Forward navigation).
> - **Stack**: Expression evaluation, undo in text editors.
> - **Queue**: Print job scheduler, customer service ticket systems.
> - **Hash Map**: Database index, DNS lookup cache.

---

## 🟡 Mid-Level

**Q1: How do you decide which data structure to use for a given problem?**
> A: Ask:
> 1. **What operations are needed most?** (Search? Insert? Delete? Order matters?)
> 2. **What is the expected size?** Small fixed-size → Array. Unknown/dynamic → Linked List or Hash Map.
> 3. **Does order matter?** Stack (LIFO), Queue (FIFO), or Sorted structure?
> 4. **Is random access needed?** Yes → Array (O(1)). No → Linked List is fine.
> 5. **Are there duplicate keys?** Set for unique elements. Map for key-value.

**Q2: Implement a Stack using an Array. What is the time complexity of each operation?**
> A: Use the array end as the "top". `push()` → O(1) amortized, `pop()` → O(1), `peek()` → O(1). See `interview-questions.js` for code.

**Q3: Implement a Stack using two Queues. What is the time tradeoff?**
> A: Two approaches:
> - **Push-heavy**: `push` is O(1), `pop` is O(N) — on pop, move all elements from Q1 to Q2, dequeue front, restore.
> - **Pop-heavy**: `push` is O(N) — on push, enqueue to empty Q2, then move all Q1 to Q2, swap names. `pop` is O(1).

**Q4: What is the difference between Abstract Data Type (ADT) and Data Structure?**
> A: An **ADT** defines what operations are possible and their behavior (the interface), without specifying how they are implemented. Example: "Stack ADT" says you can push, pop, peek with LIFO behavior. A **Data Structure** is the concrete implementation — a Stack can be implemented using an Array or a Linked List. ADT = contract; Data Structure = implementation.

**Q5: What is the difference between static and dynamic data structures?**
> A: **Static** data structures have a fixed size determined at creation time (e.g. fixed-size arrays). They cannot grow or shrink. **Dynamic** data structures can grow or shrink during program execution by allocating/deallocating memory at runtime (e.g. Linked Lists, dynamic arrays, trees). JavaScript arrays are always dynamic.

---

## 🔴 Senior Level

**Q1: What are the trade-offs between Array and Hash Map for storing a collection?**
> A: Array: O(1) random access by index, O(N) search, cache-friendly (contiguous memory), ordered. Hash Map: O(1) average search/insert/delete by key, O(N) worst case (collision), unordered, higher memory overhead. Choose Array when order matters or index-based access is needed. Choose Hash Map when fast key-based lookup is critical.

**Q2: How does a Hash Map resolve collisions and what are the common strategies?**
> A: Common strategies:
> - **Chaining**: Each bucket holds a Linked List of entries with the same hash. Simple, handles high load factors, but degrades to O(N) if many collisions.
> - **Open Addressing (Linear Probing)**: On collision, probe the next available slot. Cache-friendly but clusters can form.
> - **Double Hashing**: Use a second hash function to determine probe step — reduces clustering.
> Modern V8 uses a combination of open addressing with a specialized hash for small objects.

**Q3: What is the real-world problem solved by choosing a Doubly Linked List over a Singly Linked List for LRU Cache?**
> A: An LRU Cache needs O(1) delete of any node (not just head/tail). A Doubly Linked List allows O(1) deletion of any node because each node knows its predecessor (`prev`). A Singly Linked List requires O(N) traversal to find the predecessor before deletion. The standard LRU implementation pairs a DLL with a Hash Map for O(1) get, put, and eviction.
