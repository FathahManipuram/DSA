/**
 * Topic 8: Binary Search (Iterative & Recursive) and Search Insert Position
 */

function binarySearch(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}

function binarySearchRec(arr, target, left = 0, right = arr.length - 1) {
  if (left > right) return -1;
  let mid = Math.floor((left + right) / 2);
  if (arr[mid] === target) return mid;
  if (arr[mid] < target) return binarySearchRec(arr, target, mid + 1, right);
  return binarySearchRec(arr, target, left, mid - 1);
}

function searchInsertPosition(arr, target) {
  let left = 0, right = arr.length - 1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return left;
}

console.log("=== Binary Search Basics ===");
const sortedList = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91];
console.log("Iterative Binary Search target 23:", binarySearch(sortedList, 23));
console.log("Recursive Binary Search target 56:", binarySearchRec(sortedList, 56));
console.log("Search Insert Position [1,3,5,6] target 5:", searchInsertPosition([1, 3, 5, 6], 5));
console.log("Search Insert Position [1,3,5,6] target 2:", searchInsertPosition([1, 3, 5, 6], 2));
