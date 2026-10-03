/**
 * Topic 9: Backtracking Algorithms (Subsets, Permutations, Combinations, Binary Strings)
 */

function subsets(nums) {
  let result = [];
  function backtrack(index, current) {
    if (index === nums.length) {
      result.push([...current]);
      return;
    }
    backtrack(index + 1, current);
    current.push(nums[index]);
    backtrack(index + 1, current);
    current.pop();
  }
  backtrack(0, []);
  return result;
}

function generateBinary(n) {
  let result = [];
  function backtrack(current) {
    if (current.length === n) {
      result.push(current);
      return;
    }
    backtrack(current + "0");
    backtrack(current + "1");
  }
  backtrack("");
  return result;
}

function permutations(nums) {
  let result = [];
  function backtrack(current, remaining) {
    if (remaining.length === 0) {
      result.push([...current]);
      return;
    }
    for (let i = 0; i < remaining.length; i++) {
      current.push(remaining[i]);
      backtrack(current, remaining.slice(0, i).concat(remaining.slice(i + 1)));
      current.pop();
    }
  }
  backtrack([], nums);
  return result;
}

function combinations(n, k) {
  let result = [];
  function backtrack(start, current) {
    if (current.length === k) {
      result.push([...current]);
      return;
    }
    for (let i = start; i <= n; i++) {
      current.push(i);
      backtrack(i + 1, current);
      current.pop();
    }
  }
  backtrack(1, []);
  return result;
}

console.log("=== Backtracking & Combination Algorithms ===");
console.log("Subsets of [1, 2]:", subsets([1, 2]));
console.log("Binary Strings length 3:", generateBinary(3));
console.log("Permutations of [1, 2, 3]:", permutations([1, 2, 3]));
console.log("Combinations n=4, k=2:", combinations(4, 2));
