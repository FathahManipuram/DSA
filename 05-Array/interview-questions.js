/**
 * Topic 5: Array — Interview Coding Questions (LeetCode-style)
 */

// ─────────────────────────────────────────────────────────────
// Q1: Two Sum
// Difficulty: Easy | Time: O(N) | Space: O(N)
// ─────────────────────────────────────────────────────────────
console.log("=== Q1: Two Sum ===");

function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    const diff = target - nums[i];
    if (map.has(diff)) return [map.get(diff), i];
    map.set(nums[i], i);
  }
  return [];
}

console.log("twoSum([2,7,11,15], 9):", twoSum([2, 7, 11, 15], 9));   // [0,1]
console.log("twoSum([3,2,4], 6):", twoSum([3, 2, 4], 6));             // [1,2]
console.log("twoSum([3,3], 6):", twoSum([3, 3], 6));                   // [0,1]

// ─────────────────────────────────────────────────────────────
// Q2: Best Time to Buy and Sell Stock
// Difficulty: Easy | Time: O(N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q2: Best Time to Buy and Sell Stock ===");

function maxProfit(prices) {
  let minPrice = Infinity;
  let maxPro = 0;
  for (let price of prices) {
    if (price < minPrice) minPrice = price;
    else if (price - minPrice > maxPro) maxPro = price - minPrice;
  }
  return maxPro;
}

console.log("prices [7,1,5,3,6,4]:", maxProfit([7, 1, 5, 3, 6, 4])); // 5
console.log("prices [7,6,4,3,1]:", maxProfit([7, 6, 4, 3, 1]));       // 0

// ─────────────────────────────────────────────────────────────
// Q3: Contains Duplicate
// Difficulty: Easy | Time: O(N) | Space: O(N)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q3: Contains Duplicate ===");

function containsDuplicate(nums) {
  const seen = new Set();
  for (let n of nums) {
    if (seen.has(n)) return true;
    seen.add(n);
  }
  return false;
}

console.log("containsDuplicate([1,2,3,1]):", containsDuplicate([1, 2, 3, 1])); // true
console.log("containsDuplicate([1,2,3,4]):", containsDuplicate([1, 2, 3, 4])); // false

// ─────────────────────────────────────────────────────────────
// Q4: Maximum Subarray — Kadane's Algorithm
// Difficulty: Mid | Time: O(N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q4: Maximum Subarray (Kadane's) ===");

function maxSubArray(nums) {
  let maxSum = nums[0];
  let currentSum = nums[0];
  for (let i = 1; i < nums.length; i++) {
    currentSum = Math.max(nums[i], currentSum + nums[i]);
    maxSum = Math.max(maxSum, currentSum);
  }
  return maxSum;
}

console.log("maxSubArray([-2,1,-3,4,-1,2,1,-5,4]):", maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4])); // 6
console.log("maxSubArray([1]):", maxSubArray([1]));         // 1
console.log("maxSubArray([5,4,-1,7,8]):", maxSubArray([5, 4, -1, 7, 8])); // 23

// ─────────────────────────────────────────────────────────────
// Q5: Product of Array Except Self
// Difficulty: Mid | Time: O(N) | Space: O(1) auxiliary
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q5: Product of Array Except Self ===");

function productExceptSelf(nums) {
  const result = new Array(nums.length).fill(1);
  let prefix = 1;
  for (let i = 0; i < nums.length; i++) {
    result[i] = prefix;
    prefix *= nums[i];
  }
  let suffix = 1;
  for (let i = nums.length - 1; i >= 0; i--) {
    result[i] *= suffix;
    suffix *= nums[i];
  }
  return result;
}

console.log("productExceptSelf([1,2,3,4]):", productExceptSelf([1, 2, 3, 4])); // [24,12,8,6]
console.log("productExceptSelf([-1,1,0,-3,3]):", productExceptSelf([-1, 1, 0, -3, 3])); // [0,0,9,0,0]

// ─────────────────────────────────────────────────────────────
// Q6: Rotate Array
// Difficulty: Mid | Time: O(N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q6: Rotate Array ===");

function rotate(nums, k) {
  k = k % nums.length;
  function reverse(l, r) {
    while (l < r) {
      [nums[l], nums[r]] = [nums[r], nums[l]];
      l++; r--;
    }
  }
  reverse(0, nums.length - 1); // Reverse all
  reverse(0, k - 1);            // Reverse first k
  reverse(k, nums.length - 1);  // Reverse rest
  return nums;
}

console.log("rotate([1,2,3,4,5,6,7], k=3):", rotate([1,2,3,4,5,6,7], 3)); // [5,6,7,1,2,3,4]
console.log("rotate([-1,-100,3,99], k=2):", rotate([-1,-100,3,99], 2));     // [3,99,-1,-100]

// ─────────────────────────────────────────────────────────────
// Q7: First and Last Position of Target in Sorted Array
// Difficulty: Mid | Time: O(log N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q7: First and Last Position (Binary Search) ===");

function searchRange(nums, target) {
  function findBound(isFirst) {
    let lo = 0, hi = nums.length - 1, bound = -1;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (nums[mid] === target) {
        bound = mid;
        if (isFirst) hi = mid - 1;
        else lo = mid + 1;
      } else if (nums[mid] < target) lo = mid + 1;
      else hi = mid - 1;
    }
    return bound;
  }
  return [findBound(true), findBound(false)];
}

console.log("searchRange([5,7,7,8,8,10], 8):", searchRange([5,7,7,8,8,10], 8)); // [3,4]
console.log("searchRange([5,7,7,8,8,10], 6):", searchRange([5,7,7,8,8,10], 6)); // [-1,-1]

// ─────────────────────────────────────────────────────────────
// Q8: Merge Intervals
// Difficulty: Mid | Time: O(N log N) | Space: O(N)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q8: Merge Intervals ===");

function mergeIntervals(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const result = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const last = result[result.length - 1];
    if (intervals[i][0] <= last[1]) {
      last[1] = Math.max(last[1], intervals[i][1]);
    } else {
      result.push(intervals[i]);
    }
  }
  return result;
}

console.log("mergeIntervals([[1,3],[2,6],[8,10],[15,18]]):", mergeIntervals([[1,3],[2,6],[8,10],[15,18]])); // [[1,6],[8,10],[15,18]]
console.log("mergeIntervals([[1,4],[4,5]]):", mergeIntervals([[1,4],[4,5]])); // [[1,5]]

// ─────────────────────────────────────────────────────────────
// Q9: Trapping Rain Water
// Difficulty: Hard | Time: O(N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q9: Trapping Rain Water ===");

function trap(height) {
  let left = 0, right = height.length - 1;
  let leftMax = 0, rightMax = 0;
  let water = 0;
  while (left < right) {
    if (height[left] < height[right]) {
      if (height[left] >= leftMax) leftMax = height[left];
      else water += leftMax - height[left];
      left++;
    } else {
      if (height[right] >= rightMax) rightMax = height[right];
      else water += rightMax - height[right];
      right--;
    }
  }
  return water;
}

console.log("trap([0,1,0,2,1,0,1,3,2,1,2,1]):", trap([0,1,0,2,1,0,1,3,2,1,2,1])); // 6
console.log("trap([4,2,0,3,2,5]):", trap([4,2,0,3,2,5]));                           // 9

// ─────────────────────────────────────────────────────────────
// Q10: Longest Subarray with Sum K (Prefix Sum + HashMap)
// Difficulty: Hard | Time: O(N) | Space: O(N)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q10: Longest Subarray with Sum K ===");

function longestSubarrayWithSumK(arr, k) {
  const prefixSumMap = new Map();
  prefixSumMap.set(0, -1); // Empty prefix
  let prefixSum = 0;
  let maxLen = 0;
  for (let i = 0; i < arr.length; i++) {
    prefixSum += arr[i];
    const needed = prefixSum - k;
    if (prefixSumMap.has(needed)) {
      maxLen = Math.max(maxLen, i - prefixSumMap.get(needed));
    }
    if (!prefixSumMap.has(prefixSum)) {
      prefixSumMap.set(prefixSum, i); // Store first occurrence only
    }
  }
  return maxLen;
}

console.log("longestSubarrayWithSumK([1,2,3,1,1,1,1], k=5):", longestSubarrayWithSumK([1,2,3,1,1,1,1], 5)); // 4 ([2,1,1,1])
console.log("longestSubarrayWithSumK([10,5,-5,-20,10], k=-10):", longestSubarrayWithSumK([10,5,-5,-20,10], -10)); // 3
