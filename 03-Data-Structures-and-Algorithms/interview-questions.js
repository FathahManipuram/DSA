/**
 * Topic 3: Data Structures & Algorithms — Interview Coding Questions
 * Implements Stack (Array), Queue (Array), Stack with 2 Queues, Queue with 2 Stacks
 */

// ─────────────────────────────────────────────────────────────
// Q1: Implement Stack using Array
// Difficulty: Beginner | Time: O(1) all ops | Space: O(N)
// ─────────────────────────────────────────────────────────────
console.log("=== Q1: Stack Implementation ===");

class Stack {
  constructor() {
    this.data = [];
  }
  push(val) { this.data.push(val); }
  pop()      { return this.data.length ? this.data.pop() : null; }
  peek()     { return this.data.length ? this.data[this.data.length - 1] : null; }
  isEmpty()  { return this.data.length === 0; }
  size()     { return this.data.length; }
}

const stack = new Stack();
stack.push(10); stack.push(20); stack.push(30);
console.log("Peek:", stack.peek());   // 30
console.log("Pop:", stack.pop());     // 30
console.log("Size:", stack.size());   // 2

// ─────────────────────────────────────────────────────────────
// Q2: Implement Queue using Array
// Difficulty: Beginner | Time: O(1) enqueue, O(N) dequeue (naive) | Space: O(N)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q2: Queue Implementation ===");

class Queue {
  constructor() {
    this.data = [];
    this.front = 0;
  }
  enqueue(val) { this.data.push(val); }
  dequeue()    {
    if (this.isEmpty()) return null;
    return this.data[this.front++];
  }
  peek()    { return this.isEmpty() ? null : this.data[this.front]; }
  isEmpty() { return this.front >= this.data.length; }
  size()    { return this.data.length - this.front; }
}

const queue = new Queue();
queue.enqueue(1); queue.enqueue(2); queue.enqueue(3);
console.log("Dequeue:", queue.dequeue()); // 1
console.log("Peek:", queue.peek());       // 2
console.log("Size:", queue.size());       // 2

// ─────────────────────────────────────────────────────────────
// Q3: Implement Stack using Two Queues
// Difficulty: Mid | Push O(1), Pop O(N) | Space: O(N)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q3: Stack Using Two Queues ===");

class StackUsingQueues {
  constructor() {
    this.q1 = []; // Main queue
    this.q2 = []; // Temp queue
  }

  push(val) {
    this.q1.push(val); // O(1) enqueue
  }

  pop() {
    if (!this.q1.length) return null;
    // Move all but last element to q2
    while (this.q1.length > 1) {
      this.q2.push(this.q1.shift());
    }
    const popped = this.q1.shift(); // Last element = top of stack
    [this.q1, this.q2] = [this.q2, this.q1]; // Swap
    return popped;
  }

  peek() {
    if (!this.q1.length) return null;
    while (this.q1.length > 1) this.q2.push(this.q1.shift());
    const top = this.q1[0];
    this.q2.push(this.q1.shift());
    [this.q1, this.q2] = [this.q2, this.q1];
    return top;
  }

  isEmpty() { return this.q1.length === 0; }
}

const sq = new StackUsingQueues();
sq.push(5); sq.push(10); sq.push(15);
console.log("Peek:", sq.peek()); // 15
console.log("Pop:", sq.pop());   // 15
console.log("Pop:", sq.pop());   // 10

// ─────────────────────────────────────────────────────────────
// Q4: Implement Queue using Two Stacks
// Difficulty: Mid | Enqueue O(1), Dequeue O(1) amortized | Space: O(N)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q4: Queue Using Two Stacks ===");

class QueueUsingStacks {
  constructor() {
    this.inStack = [];  // For enqueue
    this.outStack = []; // For dequeue
  }

  enqueue(val) {
    this.inStack.push(val); // O(1)
  }

  dequeue() {
    if (!this.outStack.length) {
      while (this.inStack.length) {
        this.outStack.push(this.inStack.pop()); // Transfer — O(N) but amortized O(1)
      }
    }
    return this.outStack.length ? this.outStack.pop() : null;
  }

  peek() {
    if (!this.outStack.length) {
      while (this.inStack.length) {
        this.outStack.push(this.inStack.pop());
      }
    }
    return this.outStack.length ? this.outStack[this.outStack.length - 1] : null;
  }

  isEmpty() { return !this.inStack.length && !this.outStack.length; }
}

const qs = new QueueUsingStacks();
qs.enqueue("A"); qs.enqueue("B"); qs.enqueue("C");
console.log("Dequeue:", qs.dequeue()); // A
console.log("Dequeue:", qs.dequeue()); // B
qs.enqueue("D");
console.log("Dequeue:", qs.dequeue()); // C
console.log("Dequeue:", qs.dequeue()); // D

// ─────────────────────────────────────────────────────────────
// Q5: Valid Parentheses (Classic Stack Problem)
// Difficulty: Mid | Time: O(N) | Space: O(N)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q5: Valid Parentheses ===");

function validParentheses(s) {
  const stack = [];
  const map = { ')': '(', '}': '{', ']': '[' };
  for (let char of s) {
    if (!map[char]) {
      stack.push(char); // Opening bracket
    } else {
      if (stack.pop() !== map[char]) return false; // Mismatch
    }
  }
  return stack.length === 0;
}

console.log('validParentheses("()"):', validParentheses("()"));           // true
console.log('validParentheses("()[]{}"):', validParentheses("()[]{}")); // true
console.log('validParentheses("(]"):', validParentheses("(]"));           // false
console.log('validParentheses("{[]}"):', validParentheses("{[]}"));       // true

// ─────────────────────────────────────────────────────────────
// Q6: Evaluate Reverse Polish Notation (Stack)
// Difficulty: Mid | Time: O(N) | Space: O(N)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q6: Evaluate Reverse Polish Notation ===");

function evalRPN(tokens) {
  const stack = [];
  const ops = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '*': (a, b) => a * b,
    '/': (a, b) => Math.trunc(a / b),
  };
  for (let token of tokens) {
    if (ops[token]) {
      const b = stack.pop();
      const a = stack.pop();
      stack.push(ops[token](a, b));
    } else {
      stack.push(Number(token));
    }
  }
  return stack[0];
}

console.log('["2","1","+","3","*"] =', evalRPN(["2","1","+","3","*"])); // 9
console.log('["4","13","5","/","+"] =', evalRPN(["4","13","5","/","+"])); // 6

// ─────────────────────────────────────────────────────────────
// Q7: Min Stack — O(1) getMin()
// Difficulty: Mid | Time: O(1) all ops | Space: O(N)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q7: Min Stack ===");

class MinStack {
  constructor() {
    this.stack = [];
    this.minStack = []; // Tracks minimums
  }
  push(val) {
    this.stack.push(val);
    const currentMin = this.minStack.length
      ? Math.min(val, this.minStack[this.minStack.length - 1])
      : val;
    this.minStack.push(currentMin);
  }
  pop() {
    this.minStack.pop();
    return this.stack.pop();
  }
  top()    { return this.stack[this.stack.length - 1]; }
  getMin() { return this.minStack[this.minStack.length - 1]; }
}

const minStack = new MinStack();
minStack.push(-2);
minStack.push(0);
minStack.push(-3);
console.log("Min:", minStack.getMin()); // -3
minStack.pop();
console.log("Top:", minStack.top());    // 0
console.log("Min:", minStack.getMin()); // -2

// ─────────────────────────────────────────────────────────────
// Q8: Largest Rectangle in Histogram (Advanced Stack)
// Difficulty: Senior | Time: O(N) | Space: O(N)
// ─────────────────────────────────────────────────────────────
console.log("\n=== Q8: Largest Rectangle in Histogram ===");

function largestRectangleInHistogram(heights) {
  const stack = []; // Holds indices
  let maxArea = 0;
  const h = [...heights, 0]; // Sentinel 0 to flush remaining bars

  for (let i = 0; i < h.length; i++) {
    while (stack.length && h[i] < h[stack[stack.length - 1]]) {
      const height = h[stack.pop()];
      const width = stack.length ? i - stack[stack.length - 1] - 1 : i;
      maxArea = Math.max(maxArea, height * width);
    }
    stack.push(i);
  }
  return maxArea;
}

console.log("Heights [2,1,5,6,2,3]:", largestRectangleInHistogram([2,1,5,6,2,3])); // 10
console.log("Heights [2,4]:", largestRectangleInHistogram([2,4])); // 4
