/**
 * Topic 4: Asymptotic Analysis (Big-O) — Interview Coding Questions
 */

// ─────────────────────────────────────────────────────────────
// Q1: Identify Big-O from Code Structure
// Difficulty: Beginner | Shows O(1), O(N), O(N^2), O(log N) patterns
// ─────────────────────────────────────────────────────────────
console.log("=== Q1: Identify Big-O Patterns ===");

// O(1) — Constant: single operation independent of N
function constantOp(arr) {
  return arr[0] + arr[arr.length - 1]; // 2 ops, always
}

// O(N) — Linear: single traversal
function linearOp(arr) {
  let sum = 0;
  for (let x of arr) sum += x;
  return sum;
}

// O(N^2) — Quadratic: nested traversal
function quadraticOp(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++)
    for (let j = 0; j < arr.length; j++)
      count++;
  return count;
}

// O(log N) — Logarithmic: halving search space
function logarithmicOp(n) {
  let steps = 0;
  while (n > 1) { n = Math.floor(n / 2); steps++; }
  return steps;
}

const arr = Array.from({ length: 32 }, (_, i) => i + 1);
console.log("O(1):", constantOp(arr), "ops: 1");
console.log("O(N):", linearOp(arr), "ops:", arr.length);
console.log("O(N^2) count:", quadraticOp(arr), "= N^2 =", arr.length ** 2);
console.log("O(log N) steps for N=1024:", logarithmicOp(1024));

// ─────────────────────────────────────────────────────────────
// Q2: Simplification — Drop Constants and Non-Dominant Terms
// Difficulty: Beginner | Time: O(N) simplified | Space: O(1)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q2: Simplification Rules ===");

function demonstrateSimplification(arr) {
  let count = 0;
  for (let x of arr) count++;         // O(N)
  for (let x of arr) count++;         // O(N)
  for (let x of arr) count++;         // O(N)
  // Total: O(3N) → simplified: O(N)
  return count;
}

function dominantTerm(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++)
    for (let j = 0; j < arr.length; j++)
      count++; // O(N^2)
  for (let i = 0; i < arr.length; i++) count++; // O(N) — dominated
  return count;
  // Total: O(N^2 + N) → O(N^2)
}

const test = [1,2,3,4,5,6,7,8,9,10]; // N = 10
console.log(`O(3N) exact: ${demonstrateSimplification(test)} ops → Simplified: O(N) = ${test.length}`);
console.log(`O(N^2+N) exact: ${dominantTerm(test)} → Dominant: O(N^2) = ${test.length**2}`);

// ─────────────────────────────────────────────────────────────
// Q3: Best vs Worst vs Average Case
// Difficulty: Mid | Time: O(1) best / O(N) worst | Space: O(1)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q3: Best / Worst / Average Case ===");

function searchWithStats(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      const caseType = i === 0 ? "Best O(1)" : i === arr.length - 1 ? "Worst O(N)" : "Average";
      return { index: i, comparisons: i + 1, caseType };
    }
  }
  return { index: -1, comparisons: arr.length, caseType: "Worst O(N) not found" };
}

const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log("Search 1 (best):", searchWithStats(nums, 1));
console.log("Search 5 (average):", searchWithStats(nums, 5));
console.log("Search 10 (worst):", searchWithStats(nums, 10));
console.log("Search 99 (not found):", searchWithStats(nums, 99));

// ─────────────────────────────────────────────────────────────
// Q4: Exponential Growth — Why O(2^N) is Catastrophic
// Difficulty: Mid | Time: O(2^N) | Space: O(N) stack
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q4: O(2^N) Fibonacci Growth ===");

let callCount = 0;
function fibExponential(n) {
  callCount++;
  if (n <= 1) return n;
  return fibExponential(n-1) + fibExponential(n-2);
}

[5, 10, 15, 20].forEach(n => {
  callCount = 0;
  fibExponential(n);
  console.log(`fib(${n.toString().padStart(2)}): calls=${callCount.toString().padStart(10)} | 2^N=${(2**n).toString().padStart(10)}`);
});

// ─────────────────────────────────────────────────────────────
// Q5: Memoization — O(N) vs O(2^N) Fibonacci
// Difficulty: Mid | Time: O(N) | Space: O(N)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q5: Memoization Reduces O(2^N) to O(N) ===");

function fibMemo(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;
  memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);
  return memo[n];
}

let memoCalls = 0;
function fibMemoTracked(n, memo = {}) {
  memoCalls++;
  if (n in memo) return memo[n];
  if (n <= 1) return n;
  memo[n] = fibMemoTracked(n - 1, memo) + fibMemoTracked(n - 2, memo);
  return memo[n];
}

memoCalls = 0; fibMemoTracked(20);
console.log(`fib(20) Memoized: calls=${memoCalls} (vs 2^20=${2**20} naive)`);

// ─────────────────────────────────────────────────────────────
// Q6: Merge Sort — O(N log N) Verified Empirically
// Difficulty: Senior | Time: O(N log N) | Space: O(N)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q6: Merge Sort O(N log N) Step Counter ===");

function mergeSortCount(arr) {
  let comparisons = 0;
  function sort(a) {
    if (a.length <= 1) return a;
    const mid = Math.floor(a.length / 2);
    const left = sort(a.slice(0, mid));
    const right = sort(a.slice(mid));
    const merged = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
      comparisons++;
      if (left[i] <= right[j]) merged.push(left[i++]);
      else merged.push(right[j++]);
    }
    while (i < left.length) merged.push(left[i++]);
    while (j < right.length) merged.push(right[j++]);
    return merged;
  }
  const sorted = sort(arr);
  return { sorted, comparisons };
}

[8, 16, 32, 64].forEach(n => {
  const arr = Array.from({ length: n }, () => Math.floor(Math.random() * 100));
  const { comparisons } = mergeSortCount(arr);
  const theoretical = Math.round(n * Math.log2(n));
  console.log(`N=${n.toString().padStart(3)}: comparisons=${comparisons.toString().padStart(6)} | N log N≈${theoretical}`);
});

// ─────────────────────────────────────────────────────────────
// Q7: QuickSort — O(N log N) avg / O(N^2) worst case
// Difficulty: Senior | Time: O(N log N) avg | Space: O(log N) avg stack
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q7: QuickSort — Average vs Worst Case ===");

function quickSort(arr, lo = 0, hi = arr.length - 1, steps = { count: 0 }) {
  if (lo >= hi) return steps;
  const pivotIdx = partition(arr, lo, hi, steps);
  quickSort(arr, lo, pivotIdx - 1, steps);
  quickSort(arr, pivotIdx + 1, hi, steps);
  return steps;
}

function partition(arr, lo, hi, steps) {
  const pivot = arr[hi];
  let i = lo - 1;
  for (let j = lo; j < hi; j++) {
    steps.count++;
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i+1], arr[hi]] = [arr[hi], arr[i+1]];
  return i + 1;
}

const random16 = Array.from({ length: 16 }, () => Math.floor(Math.random() * 100));
const sorted16 = Array.from({ length: 16 }, (_, i) => i + 1); // Already sorted = worst case for naive pivot

const r1 = quickSort([...random16]);
const r2 = quickSort([...sorted16]); // Already sorted triggers worst case
console.log(`QuickSort random N=16: ${r1.count} steps (avg ~N log N ≈ ${Math.round(16*Math.log2(16))})`);
console.log(`QuickSort sorted N=16: ${r2.count} steps (worst ≈ N^2=${16**2} with last-element pivot)`);
