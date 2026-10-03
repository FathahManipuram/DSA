// ============================================================
// 08 - Linear & Binary Search: Interview Questions (Coded Solutions)
// ============================================================

// ─────────────────────────────────────────────────────────────
// Problem 1: Linear Search (baseline)
// Difficulty: Easy
// Time: O(N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

// ─────────────────────────────────────────────────────────────
// Problem 2: Binary Search (standard)
// Difficulty: Easy
// Time: O(log N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
function binarySearch(arr, target) {
  let low = 0, high = arr.length - 1;
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2); // avoids overflow
    if (arr[mid] === target) return mid;
    else if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}

// ─────────────────────────────────────────────────────────────
// Problem 3: Find Peak Element
// Difficulty: Medium
// Time: O(log N) | Space: O(1)
// A peak element is strictly greater than its neighbors.
// ─────────────────────────────────────────────────────────────
function findPeakElement(nums) {
  let low = 0, high = nums.length - 1;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (nums[mid] < nums[mid + 1]) {
      // Peak must be to the right (ascending slope)
      low = mid + 1;
    } else {
      // nums[mid] >= nums[mid+1]: peak is mid or to the left
      high = mid;
    }
  }
  return low; // index of a peak
}

// ─────────────────────────────────────────────────────────────
// Problem 4: Find Minimum in Rotated Sorted Array
// Difficulty: Medium
// Time: O(log N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
function findMin(nums) {
  let low = 0, high = nums.length - 1;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (nums[mid] > nums[high]) {
      // Minimum is in right half (rotation point is right of mid)
      low = mid + 1;
    } else {
      // Minimum is in left half including mid
      high = mid;
    }
  }
  return nums[low];
}

// ─────────────────────────────────────────────────────────────
// Problem 5: Search a 2D Matrix
// Difficulty: Medium
// Time: O(log(M * N)) | Space: O(1)
// Each row is sorted, and first element of each row > last of prev row.
// ─────────────────────────────────────────────────────────────
function searchMatrix(matrix, target) {
  if (!matrix.length || !matrix[0].length) return false;
  const rows = matrix.length;
  const cols = matrix[0].length;
  let low = 0, high = rows * cols - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const val = matrix[Math.floor(mid / cols)][mid % cols];
    if (val === target) return true;
    else if (val < target) low = mid + 1;
    else high = mid - 1;
  }
  return false;
}

// ─────────────────────────────────────────────────────────────
// Problem 6: Sqrt(x) using Binary Search
// Difficulty: Easy
// Time: O(log N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
function mySqrt(x) {
  if (x < 2) return x;
  let low = 1, high = Math.floor(x / 2), result = 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (mid * mid === x) return mid;
    else if (mid * mid < x) {
      result = mid; // record best candidate so far
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }
  return result;
}

// ─────────────────────────────────────────────────────────────
// Problem 7: Guess Number Higher or Lower
// Difficulty: Easy
// Time: O(log N) | Space: O(1)
// guess(n): returns -1 (too high), 1 (too low), 0 (correct)
// ─────────────────────────────────────────────────────────────
function guessNumberGame(n, pickedNumber) {
  // Simulated guess API (normally provided by the problem)
  function guess(num) {
    if (num > pickedNumber) return -1;
    if (num < pickedNumber) return 1;
    return 0;
  }

  let low = 1, high = n;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    const res = guess(mid);
    if (res === 0) return mid;
    else if (res === 1) low = mid + 1;  // too low, go right
    else high = mid - 1;                // too high, go left
  }
  return -1;
}

// ─────────────────────────────────────────────────────────────
// Problem 8: Koko Eating Bananas (Binary Search on Answer)
// Difficulty: Medium
// Time: O(N log(max(piles))) | Space: O(1)
// ─────────────────────────────────────────────────────────────
function minEatingSpeed(piles, h) {
  function canFinish(speed) {
    let hours = 0;
    for (const pile of piles) {
      hours += Math.ceil(pile / speed);
    }
    return hours <= h;
  }

  let low = 1;
  let high = Math.max(...piles);
  let result = high;

  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (canFinish(mid)) {
      result = mid; // viable speed, try slower
      high = mid - 1;
    } else {
      low = mid + 1; // too slow, eat faster
    }
  }
  return result;
}

// ─────────────────────────────────────────────────────────────
// Problem 9: Search in Rotated Sorted Array
// Difficulty: Medium
// Time: O(log N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
function searchRotated(nums, target) {
  let low = 0, high = nums.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (nums[mid] === target) return mid;

    // Determine which half is properly sorted
    if (nums[low] <= nums[mid]) {
      // Left half is sorted
      if (nums[low] <= target && target < nums[mid]) {
        high = mid - 1;
      } else {
        low = mid + 1;
      }
    } else {
      // Right half is sorted
      if (nums[mid] < target && target <= nums[high]) {
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
  }
  return -1;
}

// ─────────────────────────────────────────────────────────────
// Problem 10: First and Last Position of Element in Sorted Array
// Difficulty: Medium
// Time: O(log N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
function searchRange(nums, target) {
  function findBound(isLeft) {
    let low = 0, high = nums.length - 1, bound = -1;
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      if (nums[mid] === target) {
        bound = mid;
        if (isLeft) high = mid - 1; // keep searching left
        else low = mid + 1;          // keep searching right
      } else if (nums[mid] < target) {
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
    return bound;
  }
  return [findBound(true), findBound(false)];
}

// ─────────────────────────────────────────────────────────────
// ✅ TEST RUNNER
// ─────────────────────────────────────────────────────────────
console.log("=== Linear & Binary Search Interview Questions ===\n");

console.log("1. linearSearch([5,3,8,1,9], 8):", linearSearch([5, 3, 8, 1, 9], 8));
console.log("   linearSearch([5,3,8,1,9], 7):", linearSearch([5, 3, 8, 1, 9], 7));

console.log("2. binarySearch([1,3,5,7,9,11], 7):", binarySearch([1, 3, 5, 7, 9, 11], 7));
console.log("   binarySearch([1,3,5,7,9,11], 4):", binarySearch([1, 3, 5, 7, 9, 11], 4));

console.log("3. findPeakElement([1,2,3,1]) index:", findPeakElement([1, 2, 3, 1]));
console.log("   findPeakElement([1,2,1,3,5,6,4]) index:", findPeakElement([1, 2, 1, 3, 5, 6, 4]));

console.log("4. findMin([3,4,5,1,2]):", findMin([3, 4, 5, 1, 2]));
console.log("   findMin([4,5,6,7,0,1,2]):", findMin([4, 5, 6, 7, 0, 1, 2]));

console.log("5. searchMatrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 3):",
  searchMatrix([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3));
console.log("   searchMatrix([[1,3,5,7],[10,11,16,20],[23,30,34,60]], 13):",
  searchMatrix([[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 13));

console.log("6. mySqrt(4):", mySqrt(4));
console.log("   mySqrt(8):", mySqrt(8));
console.log("   mySqrt(25):", mySqrt(25));

console.log("7. guessNumberGame(10, 6):", guessNumberGame(10, 6));

console.log("8. minEatingSpeed([3,6,7,11], 8):", minEatingSpeed([3, 6, 7, 11], 8));
console.log("   minEatingSpeed([30,11,23,4,20], 5):", minEatingSpeed([30, 11, 23, 4, 20], 5));

console.log("9. searchRotated([4,5,6,7,0,1,2], 0):", searchRotated([4, 5, 6, 7, 0, 1, 2], 0));
console.log("   searchRotated([4,5,6,7,0,1,2], 3):", searchRotated([4, 5, 6, 7, 0, 1, 2], 3));

console.log("10. searchRange([5,7,7,8,8,10], 8):", searchRange([5, 7, 7, 8, 8, 10], 8));
console.log("    searchRange([5,7,7,8,8,10], 6):", searchRange([5, 7, 7, 8, 8, 10], 6));
