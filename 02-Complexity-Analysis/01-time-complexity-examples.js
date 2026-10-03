/**
 * Topic 2: Time Complexity Examples with Step Counters
 */

// O(1) - Constant Time
function getFirstElement(arr) {
  let steps = 0;
  steps++;
  return { result: arr[0], steps };
}

// O(log N) - Logarithmic Time (Binary Search)
function binarySearchSteps(arr, target) {
  let steps = 0;
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    steps++;
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return { index: mid, steps };
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return { index: -1, steps };
}

// O(N) - Linear Time (Single Loop)
function findMaxSteps(arr) {
  let steps = 0;
  let maxVal = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    steps++;
    if (arr[i] > maxVal) maxVal = arr[i];
  }
  return { maxVal, steps };
}

// O(N log N) - Linearithmic Time (Merge Sort Step Count)
function mergeSortSteps(arr) {
  let steps = 0;
  function sort(list) {
    if (list.length <= 1) return list;
    let mid = Math.floor(list.length / 2);
    let left = sort(list.slice(0, mid));
    let right = sort(list.slice(mid));
    let merged = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
      steps++;
      if (left[i] < right[j]) merged.push(left[i++]);
      else merged.push(right[j++]);
    }
    while (i < left.length) { steps++; merged.push(left[i++]); }
    while (j < right.length) { steps++; merged.push(right[j++]); }
    return merged;
  }
  const result = sort(arr);
  return { result, steps };
}

// O(N^2) - Quadratic Time (Nested Loops)
function bubbleSortSteps(arr) {
  let steps = 0;
  let a = [...arr];
  for (let i = 0; i < a.length; i++) {
    for (let j = 0; j < a.length - 1 - i; j++) {
      steps++;
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
      }
    }
  }
  return { result: a, steps };
}

// O(2^N) - Exponential Time (Recursive Fibonacci)
let fibSteps = 0;
function fibonacciExponential(n) {
  fibSteps++;
  if (n <= 1) return n;
  return fibonacciExponential(n - 1) + fibonacciExponential(n - 2);
}

console.log("=== Time Complexity Step Count Analysis ===");
const sample = Array.from({ length: 16 }, (_, i) => i + 1);

console.log("O(1) Steps for N=16:", getFirstElement(sample).steps);
console.log("O(log N) Steps for N=16:", binarySearchSteps(sample, 15).steps);
console.log("O(N) Steps for N=16:", findMaxSteps(sample).steps);
console.log("O(N log N) Steps for N=16:", mergeSortSteps(sample).steps);
console.log("O(N^2) Steps for N=16:", bubbleSortSteps(sample).steps);

fibSteps = 0;
fibonacciExponential(10);
console.log("O(2^N) Steps for N=10:", fibSteps);
