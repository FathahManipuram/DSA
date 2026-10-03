/**
 * Topic 5: Array Manipulation (Reverse, Move Zeros, Remove Duplicates)
 */

function reverseArray(arr) {
  let left = 0, right = arr.length - 1;
  let a = [...arr];
  while (left < right) {
    [a[left], a[right]] = [a[right], a[left]];
    left++;
    right--;
  }
  return a;
}

function reverseArrayRec(arr, left = 0, right = arr.length - 1) {
  if (left >= right) return arr;
  [arr[left], arr[right]] = [arr[right], arr[left]];
  return reverseArrayRec(arr, left + 1, right - 1);
}

function moveZeros(arr) {
  let result = [...arr];
  let insertPos = 0;
  for (let i = 0; i < result.length; i++) {
    if (result[i] !== 0) {
      result[insertPos++] = result[i];
    }
  }
  while (insertPos < result.length) {
    result[insertPos++] = 0;
  }
  return result;
}

function moveZerosRec(arr, index = 0, nonZeroIndex = 0) {
  if (index === arr.length) {
    for (let i = nonZeroIndex; i < arr.length; i++) {
      arr[i] = 0;
    }
    return arr;
  }
  if (arr[index] !== 0) {
    arr[nonZeroIndex] = arr[index];
    return moveZerosRec(arr, index + 1, nonZeroIndex + 1);
  }
  return moveZerosRec(arr, index + 1, nonZeroIndex);
}

function removeDupSorted(arr) {
  if (arr.length === 0) return [];
  let i = 0;
  for (let j = 1; j < arr.length; j++) {
    if (arr[j] !== arr[i]) {
      i++;
      arr[i] = arr[j];
    }
  }
  return arr.slice(0, i + 1);
}

function removeDupUnsorted(arr) {
  let seen = new Set();
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (!seen.has(arr[i])) {
      seen.add(arr[i]);
      result.push(arr[i]);
    }
  }
  return result;
}

console.log("=== Array Manipulation Operations ===");
console.log("Reversed Iterative:", reverseArray([1, 2, 3, 4, 5]));
console.log("Reversed Recursive:", reverseArrayRec([10, 20, 30, 40]));
console.log("Move Zeros Iterative:", moveZeros([0, 1, 0, 3, 12]));
console.log("Move Zeros Recursive:", moveZerosRec([0, 2, 0, 4, 5]));
console.log("Remove Dup Sorted:", removeDupSorted([1, 1, 2, 2, 3, 4, 4]));
console.log("Remove Dup Unsorted:", removeDupUnsorted([4, 2, 4, 1, 2, 3]));
