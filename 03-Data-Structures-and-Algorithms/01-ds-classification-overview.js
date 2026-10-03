/**
 * Topic 3: Data Structure & Algorithm Overview
 */

// 1. Primitive vs Non-Primitive Representation
const primitiveVal = 42; // Number (Primitive)
const nonPrimitiveArray = [10, 20, 30]; // Array (Linear Non-Primitive)

console.log("=== Data Structure Classification ===");
console.log("Primitive Value:", primitiveVal, "| Type:", typeof primitiveVal);
console.log("Non-Primitive Array:", nonPrimitiveArray, "| Is Array:", Array.isArray(nonPrimitiveArray));

// 2. Algorithm Core Properties: Linear Search Implementation
function linearSearchAlgorithm(arr, target) {
  if (!Array.isArray(arr)) return -1;
  
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }
  return -1;
}

console.log("\n=== Linear Search Algorithm Demo ===");
const list = [100, 250, 400, 550];
console.log("Search 400:", linearSearchAlgorithm(list, 400));
console.log("Search 999:", linearSearchAlgorithm(list, 999));
