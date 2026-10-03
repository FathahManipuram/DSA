# Topic 1: Memory Allocation and Memory Leak

## 1. Overview
Memory management is the process of allocating memory, tracking its usage, and deallocating (freeing) it when it is no longer needed. In JavaScript, memory management happens automatically via Garbage Collection, but developers must understand call stacks, heaps, and memory references to prevent **memory leaks**.

## 2. Memory Structure in JavaScript
- **Stack Memory**:
  - Used for static memory allocation.
  - Stores primitive values (`Number`, `String`, `Boolean`, `Undefined`, `Null`, `Symbol`, `BigInt`) and call stack frames (function execution contexts).
  - Fast access, fixed size, automatically managed by CPU.
- **Heap Memory**:
  - Used for dynamic memory allocation.
  - Stores reference types (`Object`, `Array`, `Function`, `Date`, etc.).
  - Variable size, accessed via memory pointers/references stored on the Stack.

## 3. Garbage Collection Mechanisms
- **Reference Counting Algorithm**:
  - Tracks the number of references to each object.
  - Object is freed when reference count reaches 0.
  - *Limitation*: Cannot handle circular references.
- **Mark-and-Sweep Algorithm** (Modern Standard):
  - Starts from root objects (`window`, `global`).
  - **Mark Phase**: Traverses reachable reference graphs and marks reachable objects.
  - **Sweep Phase**: Deallocates memory of unmarked (unreachable) objects.

## 4. Common Causes of Memory Leaks
1. **Accidental Global Variables**: Variables created without `let`, `const`, or `var` attach to `global`/`window`.
2. **Uncleared Timers & Event Listeners**: `setInterval` or DOM event listeners retaining references to unused objects/closures.
3. **Closure Retention**: Outer functions holding references to large unused variables in inner function scopes.
4. **Dangling References in Data Structures**: Retaining references to unneeded nodes in Linked Lists or Trees without setting pointers to `null`.

## 5. File Inventory
- `01-stack-vs-heap.js`: Code demonstration of Stack vs Heap allocation and reference mutation.
- `02-garbage-collection-and-leaks.js`: Code examples of common JS memory leaks and fixes.
