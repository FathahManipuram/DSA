/**
 * Topic 1: Memory Allocation - Stack vs Heap Demonstration
 */

// Primitive types stored on Stack
let num1 = 10;
let num2 = num1; // Copy by value
num2 = 20;

console.log("=== Primitive Copying (Stack Memory) ===");
console.log("num1:", num1); // 10 (unchanged)
console.log("num2:", num2); // 20

// Reference types stored on Heap
let obj1 = { name: "Alice", age: 25 };
let obj2 = obj1; // Copy by reference (both point to same Heap address)

obj2.age = 26;

console.log("\n=== Reference Copying (Heap Memory) ===");
console.log("obj1.age:", obj1.age); // 26 (mutated via obj2 reference)
console.log("obj2.age:", obj2.age); // 26

// Call Stack Frame Simulation
function calculateSum(a, b) {
  let result = a + b; // Frame allocated on Stack
  return result;      // Frame popped from Stack after return
}

console.log("\n=== Call Stack Execution ===");
console.log("Sum:", calculateSum(15, 25));
