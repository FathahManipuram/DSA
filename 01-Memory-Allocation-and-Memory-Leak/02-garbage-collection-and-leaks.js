/**
 * Topic 1: Memory Leak Patterns and Prevention Strategies
 */

// 1. Accidental Global Variables
function leakGlobal() {
  leakedVar = "I am an accidental global variable!";
}
leakGlobal();
console.log("1. Accidental Global:", global.leakedVar);
delete global.leakedVar; // Cleanup

// 2. Closure Memory Management
function outerScopeLeaky() {
  const largeArray = new Array(1000000).fill("Data");
  return function innerScope() {
    console.log("Array length:", largeArray.length);
  };
}

function outerScopeFixed() {
  const largeArray = new Array(1000000).fill("Data");
  const len = largeArray.length; // Extract primitive value
  return function innerScope() {
    console.log("Extracted length:", len);
  };
}

console.log("\n=== Closure Memory Management ===");
const leakyFn = outerScopeLeaky();
leakyFn();

const fixedFn = outerScopeFixed();
fixedFn();

// 3. Dangling Linked List Reference Cleanup
class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedListMemorySafe {
  constructor() {
    this.head = null;
  }

  append(data) {
    const newNode = new Node(data);
    if (!this.head) {
      this.head = newNode;
      return;
    }
    let curr = this.head;
    while (curr.next) curr = curr.next;
    curr.next = newNode;
  }

  removeHead() {
    if (!this.head) return null;
    const removed = this.head;
    this.head = this.head.next;
    removed.next = null; // Sever link for GC
    return removed.data;
  }
}

console.log("\n=== Linked List Dangling Reference Cleanup ===");
const list = new LinkedListMemorySafe();
list.append(100);
list.append(200);
console.log("Removed head:", list.removeHead());
