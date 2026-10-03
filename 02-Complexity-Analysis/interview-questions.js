/**
 * Topic 2: Complexity Analysis — Interview Coding Questions
 */

// ─────────────────────────────────────────────────────────────
// Q1: Count Steps for Common Complexities (Empirical Growth)
// Difficulty: Beginner | Time: varies | Space: O(1)
// ─────────────────────────────────────────────────────────────
console.log("=== Q1: Step Count Growth Rates ===");

function analyzeGrowth(N) {
  const results = {
    N,
    "O(1)":        1,
    "O(log N)":    Math.floor(Math.log2(N)),
    "O(N)":        N,
    "O(N log N)":  Math.floor(N * Math.log2(N)),
    "O(N^2)":      N * N,
    "O(2^N)":      N <= 20 ? Math.pow(2, N) : "too large",
  };
  console.table(results);
}

analyzeGrowth(8);
analyzeGrowth(16);
analyzeGrowth(32);

// ─────────────────────────────────────────────────────────────
// Q2: Identify Time Complexity from Loop Structure
// Difficulty: Beginner | Time: O(log N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q2: O(log N) Loop — Halving ===");

function logarithmicLoop(n) {
  let steps = 0;
  let i = 1;
  while (i < n) {
    steps++;
    i = i * 2; // Doubles each time → log N iterations
  }
  console.log(`n=${n} → steps=${steps}`);
  return steps;
}
logarithmicLoop(8);
logarithmicLoop(16);
logarithmicLoop(32);
logarithmicLoop(1024);

// ─────────────────────────────────────────────────────────────
// Q3: Analyze Nested Loop (O(N^2) vs O(N log N))
// Difficulty: Mid | Time: O(N^2) / O(N log N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q3: Nested Loop Analysis ===");

function quadraticLoop(n) {
  let steps = 0;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      steps++;
    }
  }
  return steps; // Always N^2
}

function nLogNLoop(n) {
  let steps = 0;
  for (let i = 0; i < n; i++) {
    let j = 1;
    while (j < n) {
      steps++;
      j = j * 2;
    }
  }
  return steps; // N * log N
}

console.log(`N=16: O(N^2)=${quadraticLoop(16)}, O(N log N)=${nLogNLoop(16)}`);
console.log(`N=32: O(N^2)=${quadraticLoop(32)}, O(N log N)=${nLogNLoop(32)}`);

// ─────────────────────────────────────────────────────────────
// Q4: Space Complexity — O(1) vs O(N) vs O(log N) via Recursion
// Difficulty: Mid | Time: O(N) | Space: varies
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q4: Space Complexity Comparison ===");

// O(1) auxiliary space — in-place reverse
function reverseInPlace(arr) {
  let l = 0, r = arr.length - 1;
  while (l < r) {
    [arr[l], arr[r]] = [arr[r], arr[l]];
    l++; r--;
  }
  return arr;
}

// O(N) auxiliary space — new array
function reverseNewArray(arr) {
  return arr.slice().reverse();
}

// O(N) stack space — recursive
function reverseRecursive(arr, l = 0, r = arr.length - 1) {
  if (l >= r) return arr;
  [arr[l], arr[r]] = [arr[r], arr[l]];
  return reverseRecursive(arr, l + 1, r - 1);
}

console.log("O(1) space:", reverseInPlace([1, 2, 3, 4, 5]));
console.log("O(N) space:", reverseNewArray([1, 2, 3, 4, 5]));
console.log("O(N) stack:", reverseRecursive([1, 2, 3, 4, 5]));

// ─────────────────────────────────────────────────────────────
// Q5: Drop Constants and Non-Dominant Terms
// Difficulty: Mid | Time: O(N) (simplified) | Space: O(1)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q5: Simplification Rules Demo ===");

function complexFunction(arr) {
  let count = 0;
  // 3 separate O(N) loops → O(3N) → simplified to O(N)
  for (let i = 0; i < arr.length; i++) count++; // O(N)
  for (let i = 0; i < arr.length; i++) count++; // O(N)
  for (let i = 0; i < arr.length; i++) count++; // O(N)
  // O(N^2) loop — dominates, so O(N^2 + 3N) → O(N^2)
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      count++;
    }
  }
  return count;
}

const arr = Array.from({ length: 10 }, (_, i) => i);
console.log("Exact steps for N=10:", complexFunction(arr), "→ Simplified: O(N^2)");

// ─────────────────────────────────────────────────────────────
// Q6: Recursive Fibonacci — Exponential Time Analysis
// Difficulty: Mid | Time: O(2^N) naive / O(N) memoized | Space: O(N)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q6: Fibonacci — Naive O(2^N) vs Memoized O(N) ===");

let naiveCalls = 0;
function fibNaive(n) {
  naiveCalls++;
  if (n <= 1) return n;
  return fibNaive(n - 1) + fibNaive(n - 2);
}

let memoCalls = 0;
const memo = {};
function fibMemo(n) {
  memoCalls++;
  if (n in memo) return memo[n];
  if (n <= 1) return n;
  memo[n] = fibMemo(n - 1) + fibMemo(n - 2);
  return memo[n];
}

fibNaive(15);
fibMemo(15);
console.log(`fib(15) — Naive calls: ${naiveCalls}, Memoized calls: ${memoCalls}`);

// ─────────────────────────────────────────────────────────────
// Q7: Best-Case vs Worst-Case (Linear Search)
// Difficulty: Mid | Time: O(1) best / O(N) worst | Space: O(1)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q7: Best vs Worst Case — Linear Search ===");

function linearSearchAnalysis(arr, target) {
  let comparisons = 0;
  for (let i = 0; i < arr.length; i++) {
    comparisons++;
    if (arr[i] === target) {
      return { found: true, index: i, comparisons, complexity: comparisons === 1 ? "O(1) best" : `O(N=${comparisons})` };
    }
  }
  return { found: false, comparisons, complexity: `O(N=${comparisons}) worst` };
}

const list = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
console.log("Search for 10 (best):", linearSearchAnalysis(list, 10));
console.log("Search for 100 (worst):", linearSearchAnalysis(list, 100));
console.log("Search for 999 (not found):", linearSearchAnalysis(list, 999));

// ─────────────────────────────────────────────────────────────
// Q8: Amortized Analysis — Dynamic Array Push
// Difficulty: Senior | Time: O(1) amortized | Space: O(N)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q8: Amortized O(1) Push — Dynamic Array Simulation ===");

class DynamicArray {
  constructor() {
    this.data = new Array(1);
    this.size = 0;
    this.capacity = 1;
    this.totalCopyOps = 0;
  }

  push(val) {
    if (this.size === this.capacity) {
      this._resize();
    }
    this.data[this.size++] = val;
  }

  _resize() {
    const newCapacity = this.capacity * 2;
    const newData = new Array(newCapacity);
    for (let i = 0; i < this.size; i++) {
      newData[i] = this.data[i];
      this.totalCopyOps++;
    }
    this.data = newData;
    this.capacity = newCapacity;
  }
}

const dynArr = new DynamicArray();
for (let i = 0; i < 64; i++) dynArr.push(i);
console.log(`After 64 pushes: totalCopyOps=${dynArr.totalCopyOps}, capacity=${dynArr.capacity}`);
console.log(`Amortized copy cost per push: ${(dynArr.totalCopyOps / 64).toFixed(2)} — approaches O(1)`);
