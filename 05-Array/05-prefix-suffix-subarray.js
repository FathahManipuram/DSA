/**
 * Topic 5: Prefix Sum, Suffix Sum, Product Except Self, Subarray Algorithms
 */

function maxSubArraySum(arr) {
  let maxSum = -Infinity;
  let currentSum = 0;
  for (let i = 0; i < arr.length; i++) {
    currentSum += arr[i];
    if (currentSum > maxSum) maxSum = currentSum;
    if (currentSum < 0) currentSum = 0;
  }
  return maxSum;
}

function prefixSum(arr) {
  let prefix = new Array(arr.length);
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
    prefix[i] = sum;
  }
  return prefix;
}

function suffixSum(arr) {
  let suffix = new Array(arr.length);
  let sum = 0;
  for (let i = arr.length - 1; i >= 0; i--) {
    sum += arr[i];
    suffix[i] = sum;
  }
  return suffix;
}

function productExceptSelf(arr) {
  let result = new Array(arr.length).fill(1);
  let prefixProduct = 1;
  for (let i = 0; i < arr.length; i++) {
    result[i] = prefixProduct;
    prefixProduct *= arr[i];
  }
  let suffixProduct = 1;
  for (let i = arr.length - 1; i >= 0; i--) {
    result[i] *= suffixProduct;
    suffixProduct *= arr[i];
  }
  return result;
}

console.log("=== Prefix, Suffix & Subarray Algorithms ===");
console.log("Max Subarray Sum [-2, 1, -3, 4, -1, 2, 1, -5, 4]:", maxSubArraySum([-2, 1, -3, 4, -1, 2, 1, -5, 4]));
console.log("Prefix Sum [1, 2, 3, 4]:", prefixSum([1, 2, 3, 4]));
console.log("Suffix Sum [1, 2, 3, 4]:", suffixSum([1, 2, 3, 4]));
console.log("Product Except Self [1, 2, 3, 4]:", productExceptSelf([1, 2, 3, 4]));
