/**
 * Topic 5: Array Basics and Iteration Operations
 */

function printElements(arr) {
  console.log("Array Elements:");
  for (let i = 0; i < arr.length; i++) {
    console.log(`Index ${i}: ${arr[i]}`);
  }
}

function findSum(arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum += arr[i];
  }
  return sum;
}

function averageEven(arr) {
  let sum = 0;
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] % 2 === 0) {
      sum += arr[i];
      count++;
    }
  }
  return count === 0 ? 0 : sum / count;
}

function findIndex(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) return i;
  }
  return -1;
}

console.log("=== Array Basics ===");
const numbers = [10, 15, 20, 25, 30, 35, 40];
printElements(numbers);
console.log("Total Sum:", findSum(numbers));
console.log("Average of Even Numbers:", averageEven(numbers));
console.log("Index of 25:", findIndex(numbers, 25));
