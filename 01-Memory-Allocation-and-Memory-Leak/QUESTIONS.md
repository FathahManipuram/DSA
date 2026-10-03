# Interview Questions — Memory Allocation and Memory Leak

---

## 🟢 Beginner Level

**Q1: What is the difference between Stack memory and Heap memory in JavaScript?**
> A: **Stack** stores primitives (`Number`, `String`, `Boolean`, `null`, `undefined`, `Symbol`, `BigInt`) and function call frames. It follows LIFO order, is fast, and is automatically managed. **Heap** stores reference types (`Object`, `Array`, `Function`). It is dynamic in size and managed by the Garbage Collector (GC). When you do `let x = 10`, `x` lives on the Stack. When you do `let obj = {}`, the reference `obj` is on the Stack but the actual object data is on the Heap.

**Q2: What is a Memory Leak?**
> A: A memory leak occurs when memory that is no longer needed by the program is not released back to the OS. In JavaScript, this happens when the Garbage Collector cannot reclaim memory because references to objects are still being held — even if those objects will never be used again. Over time, memory leaks can cause an application to slow down or crash.

**Q3: What is Garbage Collection in JavaScript?**
> A: Garbage Collection (GC) is the automatic process of reclaiming memory occupied by objects that are no longer reachable from the root (global scope). JavaScript uses the **Mark-and-Sweep** algorithm: it marks all objects reachable from the root, then sweeps (frees) everything that was not marked.

**Q4: What is "Copy by Value" vs "Copy by Reference"?**
> A: **Primitive types** are copied by value — each variable gets its own copy. Changing one does not affect the other. **Reference types** (objects, arrays) are copied by reference — both variables point to the same memory address on the Heap, so mutating through one variable affects the other.

**Q5: What is an accidental global variable and why is it a memory leak?**
> A: When you assign a variable without `let`, `const`, or `var` (e.g. `x = 42`), JavaScript attaches it to the `global` object (`window` in browsers). Since `global` is always a root object for GC, this variable can never be garbage-collected for the lifetime of the application.

**Q6: What is the Call Stack?**
> A: The Call Stack is a data structure that tracks active function executions. When a function is called, a new **stack frame** (containing local variables, arguments, return address) is pushed. When the function returns, its frame is popped. Stack overflow happens when too many recursive calls fill the call stack beyond its limit.

---

## 🟡 Mid-Level

**Q1: Explain the Mark-and-Sweep garbage collection algorithm.**
> A: Mark-and-Sweep runs in two phases:
> - **Mark Phase**: Starting from "roots" (global variables, currently executing functions), the GC traverses all reachable object references and marks them as alive.
> - **Sweep Phase**: The GC scans the entire Heap and frees any object that was NOT marked — these are unreachable and considered garbage.
> Modern JS engines (V8) use generational GC, dividing the Heap into a Young Generation (short-lived objects) and Old Generation (long-lived objects), with different GC strategies per generation.

**Q2: Why does Reference Counting GC fail with circular references?**
> A: In Reference Counting, each object tracks how many references point to it. When count reaches 0, it is freed. With a circular reference (A → B → A), both A and B have reference counts ≥ 1 even if nothing else in the program references them. They can never be freed, causing a leak. Mark-and-Sweep solves this because it traces reachability from roots, not counts.

**Q3: How can closures cause memory leaks? Give an example.**
> A: A closure captures variables from its enclosing scope. If an inner function is returned and held (e.g. in a module or event listener), it keeps the entire outer scope alive, even large objects that are no longer needed. Fix: extract only the needed primitive value before returning the closure, so the large object can be GC'd.

**Q4: What is the difference between `WeakMap` and `Map` in terms of memory?**
> A: `Map` holds **strong references** to its keys — the key objects cannot be garbage-collected as long as the Map exists. `WeakMap` holds **weak references** to its keys — if no other reference to the key object exists, the GC can reclaim it even if it is still in the WeakMap. This makes `WeakMap` ideal for caching object-associated metadata without preventing GC.

**Q5: What are common causes of memory leaks in real applications?**
> A: 
> 1. **Forgotten timers** (`setInterval` callbacks holding closures to large data).
> 2. **Detached DOM nodes** (removed from DOM but still referenced in JS).
> 3. **Event listeners not removed** on component unmount.
> 4. **Closure over large arrays/objects** unnecessarily.
> 5. **Global variable accumulation** (caches that grow indefinitely).

**Q6: How does setting `node.next = null` when removing a Linked List node help GC?**
> A: When you remove a node from a Linked List but don't sever its `next` pointer, the removed node still holds a reference to the rest of the list. The GC sees this reference chain as reachable (if the removed node itself is still referenced anywhere). Setting `removed.next = null` severs the chain, allowing the GC to properly reclaim the node.

---

## 🔴 Senior Level

**Q1: What is amortized memory allocation and how does it apply to JavaScript arrays?**
> A: JavaScript arrays are dynamically resized. When an array grows beyond its current capacity, the JS engine allocates a new, larger block (typically double the size) and copies existing elements. A single `push` can be O(N) in the worst case, but amortized over N pushes, the cost is O(1) per operation because the expensive resize happens exponentially less frequently.

**Q2: Explain the concept of Generational Garbage Collection and why it is efficient.**
> A: Most objects in programs are short-lived (created and discarded quickly). Generational GC exploits this: new objects go to the **Young Generation (Nursery)**, which is GC'd frequently using a fast algorithm (Scavenge/Cheney). Long-surviving objects are promoted to the **Old Generation**, which is GC'd less frequently with a slower but thorough algorithm (Mark-Sweep-Compact). This reduces total GC pause time significantly.

**Q3: How would you detect a memory leak in a production Node.js application?**
> A: Approaches:
> 1. Monitor Heap size over time using `process.memoryUsage().heapUsed` — steady growth signals a leak.
> 2. Take Heap snapshots with `--inspect` flag + Chrome DevTools and diff them.
> 3. Use `--expose-gc` + `global.gc()` to force GC and observe if Heap size returns to baseline.
> 4. Tools: `clinic.js heapprofiler`, `memwatch-next`, `node --heap-prof`.
> 5. Look for objects accumulating in snapshot retainer trees.

**Q4: What is a Retain Tree in Heap snapshot analysis?**
> A: In a Heap snapshot, the Retainer Tree shows which references are preventing an object from being garbage-collected. Each node in the tree shows the chain of references from GC roots down to the suspect object. By following the retainer path, you identify which code is holding a reference that should have been released.

**Q5: What is `FinalizationRegistry` in JavaScript and when would you use it?**
> A: `FinalizationRegistry` (ES2021) lets you register a callback that fires when an object is garbage-collected. Use case: cleaning up external resources (like file handles or native handles) tied to a JS object when the object is GC'd. Important caveat: GC timing is non-deterministic, so `FinalizationRegistry` should not be relied upon for critical cleanup — it is a safety net, not the primary resource management strategy.
