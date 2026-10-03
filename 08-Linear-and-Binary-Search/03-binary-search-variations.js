/**
 * Topic 8: Binary Search Variations (Ceiling, Floor, First/Last Occurrence)
 */

function findCeiling(arr, target) {
  let left = 0, right = arr.length - 1;
  let ceil = -1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] >= target) {
      ceil = arr[mid];
      right = mid - 1;
    } else {
      left = mid + 1;
    }
  }
  return ceil;
}

function findFloor(arr, target) {
  let left = 0, right = arr.length - 1;
  let floor = -1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] <= target) {
      floor = arr[mid];
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return floor;
}

function searchRange(arr, target) {
  function findBound(isFirst) {
    let left = 0, right = arr.length - 1;
    let bound = -1;
    while (left <= right) {
      let mid = Math.floor((left + right) / 2);
      if (arr[mid] === target) {
        bound = mid;
        if (isFirst) right = mid - 1;
        else left = mid + 1;
      } else if (arr[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
    return bound;
  }
  return [findBound(true), findBound(false)];
}

console.log("=== Binary Search Variations ===");
const arr = [1, 2, 8, 10, 10, 12, 19];
console.log("Ceiling of 5 in [1, 2, 8, 10, 10, 12, 19]:", findCeiling(arr, 5));
console.log("Floor of 5 in [1, 2, 8, 10, 10, 12, 19]:", findFloor(arr, 5));
console.log("First & Last Position of 10:", searchRange(arr, 10));
