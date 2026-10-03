/**
 * Topic 2: Space Complexity Examples
 */

// 1. O(1) Auxiliary Space (In-Place Array Reverse)
function reverseInPlace(arr) {
  let left = 0, right = arr.length - 1;
  while (left < right) {
    [arr[left], arr[right]] = [arr[right], arr[left]];
    left++;
    right--;
  }
  return arr;
}

// 2. O(N) Auxiliary Space (New Array Creation)
function reverseWithNewArray(arr) {
  let newArr = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    newArr.push(arr[i]);
  }
  return newArr;
}

// 3. O(N) Auxiliary Space via Recursion Call Stack Depth
function sumRecursive(n) {
  if (n <= 0) return 0;
  return n + sumRecursive(n - 1);
}

console.log("=== Space Complexity Demonstrations ===");
let nums1 = [1, 2, 3, 4, 5];
console.log("In-Place Reverse O(1) Space:", reverseInPlace(nums1));

let nums2 = [10, 20, 30, 40];
console.log("New Array Reverse O(N) Space:", reverseWithNewArray(nums2));

console.log("Recursive Call Stack O(N) Space Sum:", sumRecursive(5));
