/**
 * Topic 4: Asymptotic Analysis Rules and Growth Benchmarks
 */

// Rule 1: Drop Constants - O(3N + 10) -> O(N)
function dropConstantsDemo(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) count++;
  for (let i = 0; i < arr.length; i++) count++;
  for (let i = 0; i < arr.length; i++) count++;
  return count;
}

// Rule 2: Drop Non-Dominant Terms - O(N^2 + N) -> O(N^2)
function dropNonDominantDemo(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length; j++) {
      count++;
    }
  }
  for (let i = 0; i < arr.length; i++) {
    count++;
  }
  return count;
}

console.log("=== Asymptotic Analysis Step Simplification ===");
const testArray = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]; // N = 10

console.log("N = 10");
console.log("Drop Constants O(3N): Exact steps =", dropConstantsDemo(testArray), "-> Simplified Big-O: O(N)");
console.log("Drop Non-Dominant O(N^2 + N): Exact steps =", dropNonDominantDemo(testArray), "-> Simplified Big-O: O(N^2)");
