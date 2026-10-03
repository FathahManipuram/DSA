/**
 * Topic 8: Search in Rotated Sorted Array O(log N)
 */

function searchRotatedArray(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;

    if (arr[left] <= arr[mid]) {
      if (arr[left] <= target && target < arr[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      if (arr[mid] < target && target <= arr[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }
  return -1;
}

function searchRotatedArrayRec(arr, target, left = 0, right = arr.length - 1) {
  if (left > right) return -1;
  let mid = Math.floor((left + right) / 2);
  if (arr[mid] === target) return mid;

  if (arr[left] <= arr[mid]) {
    if (arr[left] <= target && target < arr[mid]) {
      return searchRotatedArrayRec(arr, target, left, mid - 1);
    }
    return searchRotatedArrayRec(arr, target, mid + 1, right);
  } else {
    if (arr[mid] < target && target <= arr[right]) {
      return searchRotatedArrayRec(arr, target, mid + 1, right);
    }
    return searchRotatedArrayRec(arr, target, left, mid - 1);
  }
}

console.log("=== Search in Rotated Sorted Array ===");
const rotated = [4, 5, 6, 7, 0, 1, 2];
console.log("Search 0 Iterative:", searchRotatedArray(rotated, 0));
console.log("Search 0 Recursive:", searchRotatedArrayRec(rotated, 0));
console.log("Search 3 Iterative:", searchRotatedArray(rotated, 3));
