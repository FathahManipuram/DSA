/**
 * Topic 9: Mathematical Recursion Algorithms
 */

function factorial(n) {
  if (n <= 1) return 1;
  return n * factorial(n - 1);
}

function fibonacci(n) {
  if (n <= 0) return 0;
  if (n === 1) return 1;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

function fibonacciUnderLimit(limit, a = 0, b = 1, result = []) {
  if (a > limit) return result;
  result.push(a);
  return fibonacciUnderLimit(limit, b, a + b, result);
}

function sumOfN(n) {
  if (n <= 0) return 0;
  return n + sumOfN(n - 1);
}

function power(x, n) {
  if (n === 0) return 1;
  if (n < 0) return 1 / power(x, -n);
  return x * power(x, n - 1);
}

function sumOfDigits(num) {
  if (num === 0) return 0;
  return (num % 10) + sumOfDigits(Math.floor(num / 10));
}

console.log("=== Mathematical Recursion ===");
console.log("Factorial 5:", factorial(5));
console.log("Fibonacci 7th term:", fibonacci(7));
console.log("Fibonacci sequence under limit 50:", fibonacciUnderLimit(50));
console.log("Sum of first 10 numbers:", sumOfN(10));
console.log("Power 2^5:", power(2, 5));
console.log("Sum of digits of 12345:", sumOfDigits(12345));
