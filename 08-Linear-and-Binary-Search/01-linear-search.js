/**
 * Topic 8: Linear Search (Iterative & Recursive) and First/Last Occurrence
 */

function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

function linearSearchRec(arr, target, index = 0) {
  if (index === arr.length) return -1;
  if (arr[index] === target) return index;
  return linearSearchRec(arr, target, index + 1);
}

function firstOccurrence(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

function lastOccurrence(arr, target) {
  for (let i = arr.length - 1; i >= 0; i--) {
    if (arr[i] === target) return i;
  }
  return -1;
}

console.log("=== Linear Search Algorithms ===");
const list = [5, 3, 7, 3, 9, 3, 2];
console.log("Linear Search Iterative target 7:", linearSearch(list, 7));
console.log("Linear Search Recursive target 9:", linearSearchRec(list, 9));
console.log("First Occurrence of 3:", firstOccurrence(list, 3));
console.log("Last Occurrence of 3:", lastOccurrence(list, 3));
