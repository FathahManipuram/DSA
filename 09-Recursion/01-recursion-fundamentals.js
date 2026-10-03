/**
 * Topic 9: Recursion Fundamentals & Execution Stack
 */

function countDown(n) {
  if (n <= 0) {
    console.log("Blastoff!");
    return;
  }
  console.log("Count Down:", n);
  countDown(n - 1);
}

function countUp(n) {
  if (n <= 0) return;
  countUp(n - 1);
  console.log("Count Up:", n);
}

function printRange(n) {
  console.log("N to 1:");
  function printDesc(val) {
    if (val <= 0) return;
    console.log(val);
    printDesc(val - 1);
  }
  printDesc(n);

  console.log("1 to N:");
  function printAsc(val) {
    if (val <= 0) return;
    printAsc(val - 1);
    console.log(val);
  }
  printAsc(n);
}

console.log("=== Recursion Fundamentals ===");
countDown(3);
countUp(3);
printRange(3);
