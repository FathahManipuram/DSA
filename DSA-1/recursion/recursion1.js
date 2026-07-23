// print 1 to n
function print(n) {
  if (n === 0) return;

  // console.log(n)
  print(n - 1);
  console.log(n);
}

print(5);

console.log("............");
//print n to 1
function printTo1(n) {
  if (n === 0) return;

  console.log(n);
  return printTo1(n - 1);
}

printTo1(5);

console.log(".................");
//find sum
let sum = 0;
function sumOfN(n) {
  if (n === 0) return;
  sum += n;
  sumOfN(n - 1);
}
sumOfN(5);
console.log(sum);

console.log("...................");

function factorial(n) {
  if (n === 0) return 1;

  return n * factorial(n - 1);
}

console.log(factorial(5));
console.log("............");

function fibonacci(n) {
  let a = 0;
  let b = 1;

  for (let i = 0; i <= n; i++) {
    console.log(a);

    let next = a + b;
    a = b;
    b = next;
  }
}

fibonacci(6);

console.log(".....................");

function fibonacciWithRecursion(n) {
  if (n === 0) return 0;
  if (n === 1) return 1;

  return fibonacciWithRecursion(n - 1) + fibonacciWithRecursion(n - 2);
}

console.log(fibonacciWithRecursion(6));

console.log("...............");

// reverse a string
function reverse(str) {
  if (str === "") return "";
  return reverse(str.slice(1)) + str[0];
}

console.log(reverse("hello"));


console.log("-----------");

function isPalindrom(str) {
  if (str.length <= 1) return true;

  if (str[0] !== str[str.length - 1]) return false;
  return isPalindrom(str.slice(1, -1));
}

console.log(isPalindrom("madam"));

console.log("..................");
//count digits
function countDigits(n) {
  if (n < 10) return 1;

  return 1 + countDigits(Math.floor(n / 10));
}

console.log(countDigits(12345));

console.log("--------------------");

//Sum of digits
function sumOfDigits(n) {
  n = Math.abs(n);
  if (n < 10) return n;

  return sumOfDigits(Math.floor(n / 10)) + (n % 10);
}

console.log(sumOfDigits(12345));
console.log("----------------------")

//Power of num
function power(x, n) {
  if (n === 0) return 1;

  if (n < 0) return 1 / power(x, -n);

  return x * power(x, n - 1);
}

console.log(power(2, 5));
