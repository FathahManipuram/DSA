/**
 * Topic 5: Array Statistics (Largest, Second Largest, Third Largest, K-th Largest)
 */

function findLargest(arr) {
  let largest = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) largest = arr[i];
  }
  return largest;
}

function secondLarge(arr) {
  let largest = -Infinity;
  let second = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > largest) {
      second = largest;
      largest = arr[i];
    } else if (arr[i] > second && arr[i] !== largest) {
      second = arr[i];
    }
  }
  return second;
}

function findThirdLargest(arr) {
  let first = -Infinity, second = -Infinity, third = -Infinity;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > first) {
      third = second;
      second = first;
      first = arr[i];
    } else if (arr[i] > second && arr[i] !== first) {
      third = second;
      second = arr[i];
    } else if (arr[i] > third && arr[i] !== second && arr[i] !== first) {
      third = arr[i];
    }
  }
  return third;
}

function findKthLargest(arr, k) {
  let sorted = [...new Set(arr)].sort((a, b) => b - a);
  return k <= sorted.length ? sorted[k - 1] : null;
}

console.log("=== Array Statistics Analysis ===");
const sampleArr = [10, 5, 25, 8, 30, 25];
console.log("Array:", sampleArr);
console.log("Largest:", findLargest(sampleArr));
console.log("Second Largest:", secondLarge(sampleArr));
console.log("Third Largest:", findThirdLargest(sampleArr));
console.log("2nd Largest (K-th):", findKthLargest(sampleArr, 2));
