/**
 * Topic 5: Recursive Array Operations (Flattening, Recursive Sum, Min/Max)
 */

function flat(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      result.push(...flat(arr[i]));
    } else {
      result.push(arr[i]);
    }
  }
  return result;
}

function sumArrayRec(arr, index = 0) {
  if (index === arr.length) return 0;
  return arr[index] + sumArrayRec(arr, index + 1);
}

function minRec(arr, index = 0) {
  if (index === arr.length - 1) return arr[index];
  return Math.min(arr[index], minRec(arr, index + 1));
}

console.log("=== Array Recursion Operations ===");
const nested = [1, [2, 3], [4, [5, 6]]];
console.log("Flattened Array:", flat(nested));
console.log("Sum Recursive [10, 20, 30]:", sumArrayRec([10, 20, 30]));
console.log("Min Recursive [15, 3, 99, 2]:", minRec([15, 3, 99, 2]));
