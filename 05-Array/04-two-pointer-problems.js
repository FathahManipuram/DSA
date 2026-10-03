/**
 * Topic 5: Two Pointer Problems and Frequency Map Algorithms
 */

function twoSumBrute(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) return [i, j];
    }
  }
  return [];
}

function twoSumHash(arr, target) {
  let map = new Map();
  for (let i = 0; i < arr.length; i++) {
    let diff = target - arr[i];
    if (map.has(diff)) {
      return [map.get(diff), i];
    }
    map.set(arr[i], i);
  }
  return [];
}

function twoSumSorted(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left < right) {
    let sum = arr[left] + arr[right];
    if (sum === target) return [left, right];
    if (sum < target) left++;
    else right--;
  }
  return [];
}

function commonElements(arr1, arr2) {
  let set1 = new Set(arr1);
  let result = [];
  for (let i = 0; i < arr2.length; i++) {
    if (set1.has(arr2[i])) {
      result.push(arr2[i]);
      set1.delete(arr2[i]);
    }
  }
  return result;
}

console.log("=== Two Pointer and Pair Searching ===");
console.log("Two Sum Brute [2, 7, 11, 15] target=9:", twoSumBrute([2, 7, 11, 15], 9));
console.log("Two Sum Hash [3, 2, 4] target=6:", twoSumHash([3, 2, 4], 6));
console.log("Two Sum Sorted [1, 2, 4, 6, 10] target=10:", twoSumSorted([1, 2, 4, 6, 10], 10));
console.log("Common Elements [1, 2, 3, 4] & [3, 4, 5, 6]:", commonElements([1, 2, 3, 4], [3, 4, 5, 6]));
