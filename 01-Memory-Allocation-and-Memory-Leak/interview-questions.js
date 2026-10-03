/**
 * Topic 1: Memory Allocation & Memory Leak — Interview Coding Questions
 */

// ─────────────────────────────────────────────────────────────
// Q1: Copy by Value vs Copy by Reference
// Difficulty: Beginner | Time: O(1) | Space: O(1)
// ─────────────────────────────────────────────────────────────
console.log("=== Q1: Copy by Value vs Reference ===");

let a = 10;
let b = a;
b = 20;
console.log("Primitive (Stack) — a:", a, "b:", b); // a=10, b=20 (independent)

let obj1 = { score: 100 };
let obj2 = obj1;
obj2.score = 200;
console.log("Reference (Heap) — obj1.score:", obj1.score); // 200 (shared reference)

// Deep copy to avoid mutation
let obj3 = { score: 100 };
let obj4 = { ...obj3 }; // Shallow clone via spread
obj4.score = 999;
console.log("Shallow Clone — obj3.score:", obj3.score); // 100 (unaffected)

// ─────────────────────────────────────────────────────────────
// Q2: Detect Accidental Global Variable Leak
// Difficulty: Beginner | Time: O(1) | Space: O(1)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q2: Accidental Global Variable ===");

function createLeak() {
  leakedVariable = "I leaked!"; // No let/const/var
}
createLeak();
console.log("Global leak exists:", typeof global.leakedVariable !== "undefined"); // true
delete global.leakedVariable;
console.log("After cleanup:", typeof global.leakedVariable !== "undefined"); // false

// ─────────────────────────────────────────────────────────────
// Q3: Circular Reference (Reference Counting GC Fails)
// Difficulty: Mid | Time: O(1) | Space: O(1)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q3: Circular Reference Demonstration ===");

function circularRefDemo() {
  let A = {};
  let B = {};
  A.ref = B; // A -> B
  B.ref = A; // B -> A (circular)
  // After this function returns, A and B are unreachable from roots
  // Old Reference Counting GC would leak them. Mark-and-Sweep handles correctly.
  console.log("Circular refs A->B:", !!A.ref, "B->A:", !!B.ref);
}
circularRefDemo();
console.log("After function exits: both A and B are eligible for GC (Mark-and-Sweep).");

// ─────────────────────────────────────────────────────────────
// Q4: Closure Memory Leak vs Fixed Version
// Difficulty: Mid | Time: O(1) | Space: O(N) leak / O(1) fixed
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q4: Closure Memory Leak vs Fix ===");

// LEAKY — inner fn keeps entire largeData array in memory
function leakyFactory() {
  const largeData = new Array(100000).fill("x");
  return function() {
    return largeData.length; // Holds reference to largeData
  };
}

// FIXED — extract primitive, release largeData reference
function fixedFactory() {
  const largeData = new Array(100000).fill("x");
  const len = largeData.length; // Extract only what is needed
  // largeData can now be GC'd after fixedFactory returns
  return function() {
    return len;
  };
}

const leaky = leakyFactory();
const fixed = fixedFactory();
console.log("Leaky result:", leaky()); // 100000 — still holds full array in heap
console.log("Fixed result:", fixed()); // 100000 — only holds primitive number

// ─────────────────────────────────────────────────────────────
// Q5: WeakMap vs Map — Memory Behavior
// Difficulty: Mid | Time: O(1) | Space: O(N) Map / O(1) WeakMap
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q5: WeakMap vs Map ===");

const strongMap = new Map();
const weakMap = new WeakMap();

let keyObj = { id: 1 };

strongMap.set(keyObj, "strong value");
weakMap.set(keyObj, "weak value");

console.log("Map has key:", strongMap.has(keyObj));     // true
console.log("WeakMap has key:", weakMap.has(keyObj));   // true

keyObj = null; // Remove our reference to the key object

// strongMap still holds keyObj — prevents GC
console.log("Map size after key nulled:", strongMap.size); // 1 — LEAK risk

// WeakMap allows keyObj to be GC'd — no strong reference kept
// (WeakMap size cannot be checked — by design)
console.log("WeakMap: key eligible for GC after keyObj = null");

// ─────────────────────────────────────────────────────────────
// Q6: Timer / Interval Memory Leak Pattern
// Difficulty: Mid | Time: O(N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q6: Timer Leak Pattern (Conceptual) ===");

function timerLeakPattern() {
  let count = 0;
  const bigCache = new Array(50000).fill("data");

  // LEAKY: setInterval holds closure → bigCache stays in memory
  const leakyInterval = setInterval(() => {
    count++;
    // bigCache is captured in closure — never released
  }, 1000);

  // FIX: always clear intervals when done
  clearInterval(leakyInterval);
  console.log("Interval immediately cleared — bigCache can be GC'd");
}
timerLeakPattern();

// ─────────────────────────────────────────────────────────────
// Q7: Linked List Node GC-safe Removal
// Difficulty: Mid | Time: O(N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q7: GC-Safe Linked List Node Removal ===");

class Node {
  constructor(data) { this.data = data; this.next = null; }
}

class GCSafeList {
  constructor() { this.head = null; }

  append(data) {
    const n = new Node(data);
    if (!this.head) { this.head = n; return; }
    let curr = this.head;
    while (curr.next) curr = curr.next;
    curr.next = n;
  }

  removeHead() {
    if (!this.head) return null;
    const removed = this.head;
    this.head = this.head.next;
    removed.next = null; // Sever forward link — allows GC to reclaim 'removed'
    return removed.data;
  }

  toArray() {
    const arr = [];
    let curr = this.head;
    while (curr) { arr.push(curr.data); curr = curr.next; }
    return arr;
  }
}

const gcList = new GCSafeList();
gcList.append(10); gcList.append(20); gcList.append(30);
console.log("Before:", gcList.toArray());
const removed = gcList.removeHead();
console.log("Removed:", removed, "| After:", gcList.toArray());

// ─────────────────────────────────────────────────────────────
// Q8: Memory Usage Monitoring (Node.js)
// Difficulty: Senior | Time: O(1) | Space: O(1)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q8: Memory Usage Monitoring ===");

function logMemoryUsage(label) {
  const mem = process.memoryUsage();
  console.log(`[${label}]`);
  console.log("  Heap Used:  ", Math.round(mem.heapUsed / 1024 / 1024) + " MB");
  console.log("  Heap Total: ", Math.round(mem.heapTotal / 1024 / 1024) + " MB");
  console.log("  RSS:        ", Math.round(mem.rss / 1024 / 1024) + " MB");
}

logMemoryUsage("Before allocation");
let bigArray = new Array(500000).fill(Math.PI);
logMemoryUsage("After 500K array allocation");
bigArray = null; // Release reference
logMemoryUsage("After releasing reference (GC may or may not have run yet)");
