/**
 * Topic 9: Recursive Array & String Verification Algorithms
 */

function isSorted(arr, i = 0) {
  if (i >= arr.length - 1) return true;
  return arr[i] <= arr[i + 1] && isSorted(arr, i + 1);
}

function isContain(arr, target, i = 0) {
  if (i === arr.length) return false;
  return arr[i] === target || isContain(arr, target, i + 1);
}

function firstIndexRec(arr, target, i = 0) {
  if (i === arr.length) return -1;
  if (arr[i] === target) return i;
  return firstIndexRec(arr, target, i + 1);
}

function lastIndexRec(arr, target, i = 0) {
  if (i === arr.length) return -1;
  let rest = lastIndexRec(arr, target, i + 1);
  if (rest !== -1) return rest;
  return arr[i] === target ? i : -1;
}

console.log("=== String & Array Recursion ===");
console.log("isSorted [2, 4, 6, 8]:", isSorted([2, 4, 6, 8]));
console.log("isSorted [2, 9, 4, 8]:", isSorted([2, 9, 4, 8]));
console.log("isContain [2, 4, 7, 9] target 7:", isContain([2, 4, 7, 9], 7));
console.log("First Index of 3 in [1,3,5,3,2]:", firstIndexRec([1, 3, 5, 3, 2], 3));
console.log("Last Index of 3 in [1,3,5,3,2]:", lastIndexRec([1, 3, 5, 3, 2], 3));
