// ============================================================
// 10 - Applications of Data Structures: Interview Questions (Coded Solutions)
// ============================================================

// ─────────────────────────────────────────────────────────────
// Problem 1: LRU Cache
// Difficulty: Medium
// Time: O(1) get/put | Space: O(capacity)
// Uses: Doubly Linked List + HashMap
// ─────────────────────────────────────────────────────────────
class LRUNode {
  constructor(key, val) { this.key = key; this.val = val; this.prev = this.next = null; }
}

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map();
    this.head = new LRUNode(0, 0); // MRU sentinel
    this.tail = new LRUNode(0, 0); // LRU sentinel
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }
  _remove(node) { node.prev.next = node.next; node.next.prev = node.prev; }
  _insert(node) { // insert after head (MRU position)
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next.prev = node;
    this.head.next = node;
  }
  get(key) {
    if (!this.map.has(key)) return -1;
    const node = this.map.get(key);
    this._remove(node);
    this._insert(node);
    return node.val;
  }
  put(key, val) {
    if (this.map.has(key)) this._remove(this.map.get(key));
    else if (this.map.size === this.capacity) {
      const lru = this.tail.prev;
      this._remove(lru);
      this.map.delete(lru.key);
    }
    const node = new LRUNode(key, val);
    this._insert(node);
    this.map.set(key, node);
  }
}

// ─────────────────────────────────────────────────────────────
// Problem 2: Min Stack
// Difficulty: Medium
// Time: O(1) push/pop/getMin | Space: O(N)
// ─────────────────────────────────────────────────────────────
class MinStack {
  constructor() {
    this.stack = [];    // [value, currentMin] pairs
  }
  push(val) {
    const min = this.stack.length === 0 ? val : Math.min(val, this.stack[this.stack.length - 1][1]);
    this.stack.push([val, min]);
  }
  pop() { return this.stack.pop()[0]; }
  top() { return this.stack[this.stack.length - 1][0]; }
  getMin() { return this.stack[this.stack.length - 1][1]; }
}

// ─────────────────────────────────────────────────────────────
// Problem 3: Design Hit Counter
// Difficulty: Medium
// Time: O(1) amortized hit, O(300) getHits | Space: O(300) = O(1)
// Counts hits in the past 5 minutes (300 seconds).
// ─────────────────────────────────────────────────────────────
class HitCounter {
  constructor() {
    this.times = new Array(300).fill(0);  // timestamps
    this.hits = new Array(300).fill(0);   // hit counts
  }
  hit(timestamp) {
    const idx = timestamp % 300;
    if (this.times[idx] !== timestamp) {
      // New second — reset slot
      this.times[idx] = timestamp;
      this.hits[idx] = 1;
    } else {
      this.hits[idx]++;
    }
  }
  getHits(timestamp) {
    let total = 0;
    for (let i = 0; i < 300; i++) {
      if (timestamp - this.times[i] < 300) {
        total += this.hits[i];
      }
    }
    return total;
  }
}

// ─────────────────────────────────────────────────────────────
// Problem 4: Implement Queue using Two Stacks
// Difficulty: Easy
// Time: O(1) amortized enqueue/dequeue | Space: O(N)
// ─────────────────────────────────────────────────────────────
class MyQueue {
  constructor() {
    this.inbox = [];   // push here
    this.outbox = [];  // pop from here
  }
  push(x) { this.inbox.push(x); }
  pop() {
    if (!this.outbox.length) this._transfer();
    return this.outbox.pop();
  }
  peek() {
    if (!this.outbox.length) this._transfer();
    return this.outbox[this.outbox.length - 1];
  }
  empty() { return !this.inbox.length && !this.outbox.length; }
  _transfer() {
    while (this.inbox.length) this.outbox.push(this.inbox.pop());
  }
}

// ─────────────────────────────────────────────────────────────
// Problem 5: Implement Stack using Two Queues
// Difficulty: Easy
// Time: O(N) push, O(1) pop/top | Space: O(N)
// ─────────────────────────────────────────────────────────────
class MyStack {
  constructor() { this.queue = []; }
  push(x) {
    this.queue.push(x);
    // Rotate so newest element is at the front
    for (let i = 0; i < this.queue.length - 1; i++) {
      this.queue.push(this.queue.shift());
    }
  }
  pop() { return this.queue.shift(); }
  top() { return this.queue[0]; }
  empty() { return this.queue.length === 0; }
}

// ─────────────────────────────────────────────────────────────
// Problem 6: Implement Circular Buffer (Ring Buffer)
// Difficulty: Medium
// Time: O(1) enqueue/dequeue | Space: O(capacity)
// ─────────────────────────────────────────────────────────────
class CircularBuffer {
  constructor(capacity) {
    this.capacity = capacity;
    this.buffer = new Array(capacity).fill(null);
    this.head = 0;  // read pointer
    this.tail = 0;  // write pointer
    this.size = 0;
  }
  enqueue(val) {
    if (this.size === this.capacity) throw new Error('Buffer is full');
    this.buffer[this.tail] = val;
    this.tail = (this.tail + 1) % this.capacity;
    this.size++;
  }
  dequeue() {
    if (this.size === 0) throw new Error('Buffer is empty');
    const val = this.buffer[this.head];
    this.buffer[this.head] = null;
    this.head = (this.head + 1) % this.capacity;
    this.size--;
    return val;
  }
  isFull() { return this.size === this.capacity; }
  isEmpty() { return this.size === 0; }
  peek() { return this.size === 0 ? null : this.buffer[this.head]; }
}

// ─────────────────────────────────────────────────────────────
// Problem 7: Trie (Prefix Tree)
// Difficulty: Medium
// Time: O(L) insert/search | Space: O(N * Σ)
// ─────────────────────────────────────────────────────────────
class TrieNode {
  constructor() { this.children = {}; this.isEnd = false; }
}

class Trie {
  constructor() { this.root = new TrieNode(); }
  insert(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children[ch]) node.children[ch] = new TrieNode();
      node = node.children[ch];
    }
    node.isEnd = true;
  }
  search(word) {
    let node = this.root;
    for (const ch of word) {
      if (!node.children[ch]) return false;
      node = node.children[ch];
    }
    return node.isEnd;
  }
  startsWith(prefix) {
    let node = this.root;
    for (const ch of prefix) {
      if (!node.children[ch]) return false;
      node = node.children[ch];
    }
    return true;
  }
  autocomplete(prefix) {
    let node = this.root;
    for (const ch of prefix) {
      if (!node.children[ch]) return [];
      node = node.children[ch];
    }
    const results = [];
    function dfs(n, current) {
      if (n.isEnd) results.push(current);
      for (const [ch, child] of Object.entries(n.children)) dfs(child, current + ch);
    }
    dfs(node, prefix);
    return results;
  }
}

// ─────────────────────────────────────────────────────────────
// Problem 8: Browser History (Doubly Linked List simulation)
// Difficulty: Medium
// Time: O(1) visit/back/forward | Space: O(N)
// ─────────────────────────────────────────────────────────────
class BrowserHistory {
  constructor(homepage) {
    this.pages = [homepage];
    this.current = 0;
  }
  visit(url) {
    // Truncate forward history
    this.pages = this.pages.slice(0, this.current + 1);
    this.pages.push(url);
    this.current++;
  }
  back(steps) {
    this.current = Math.max(0, this.current - steps);
    return this.pages[this.current];
  }
  forward(steps) {
    this.current = Math.min(this.pages.length - 1, this.current + steps);
    return this.pages[this.current];
  }
}

// ─────────────────────────────────────────────────────────────
// ✅ TEST RUNNER
// ─────────────────────────────────────────────────────────────
console.log("=== Applications of Data Structures Interview Questions ===\n");

// Test 1: LRU Cache
console.log("1. LRU Cache (capacity=2):");
const lru = new LRUCache(2);
lru.put(1, 1); lru.put(2, 2);
console.log("   get(1):", lru.get(1));   // 1
lru.put(3, 3);
console.log("   get(2):", lru.get(2));   // -1 (evicted)
lru.put(4, 4);
console.log("   get(1):", lru.get(1));   // -1 (evicted)
console.log("   get(3):", lru.get(3));   // 3
console.log("   get(4):", lru.get(4));   // 4

// Test 2: Min Stack
console.log("\n2. Min Stack:");
const ms = new MinStack();
ms.push(-2); ms.push(0); ms.push(-3);
console.log("   getMin():", ms.getMin()); // -3
ms.pop();
console.log("   top():", ms.top());       // 0
console.log("   getMin():", ms.getMin()); // -2

// Test 3: Hit Counter
console.log("\n3. Hit Counter:");
const hc = new HitCounter();
hc.hit(1); hc.hit(2); hc.hit(3);
console.log("   getHits(4):", hc.getHits(4));   // 3
hc.hit(300);
console.log("   getHits(300):", hc.getHits(300)); // 4
console.log("   getHits(301):", hc.getHits(301)); // 3 (hit at t=1 expired)

// Test 4: Queue with Two Stacks
console.log("\n4. Queue using Two Stacks:");
const q = new MyQueue();
q.push(1); q.push(2); q.push(3);
console.log("   peek():", q.peek());  // 1
console.log("   pop():", q.pop());    // 1
console.log("   empty():", q.empty()); // false

// Test 5: Stack using Two Queues
console.log("\n5. Stack using Queue:");
const st = new MyStack();
st.push(1); st.push(2); st.push(3);
console.log("   top():", st.top());   // 3
console.log("   pop():", st.pop());   // 3
console.log("   top():", st.top());   // 2

// Test 6: Circular Buffer
console.log("\n6. Circular Buffer (capacity=3):");
const cb = new CircularBuffer(3);
cb.enqueue(10); cb.enqueue(20); cb.enqueue(30);
console.log("   isFull():", cb.isFull());     // true
console.log("   dequeue():", cb.dequeue());   // 10
console.log("   peek():", cb.peek());         // 20
cb.enqueue(40);
console.log("   dequeue():", cb.dequeue());   // 20
console.log("   dequeue():", cb.dequeue());   // 30
console.log("   dequeue():", cb.dequeue());   // 40

// Test 7: Trie
console.log("\n7. Trie:");
const trie = new Trie();
['apple', 'app', 'application', 'apply', 'banana'].forEach(w => trie.insert(w));
console.log("   search('apple'):", trie.search('apple'));     // true
console.log("   search('appl'):", trie.search('appl'));       // false
console.log("   startsWith('app'):", trie.startsWith('app')); // true
console.log("   autocomplete('app'):", trie.autocomplete('app'));

// Test 8: Browser History
console.log("\n8. Browser History:");
const bh = new BrowserHistory("google.com");
bh.visit("youtube.com");
bh.visit("twitter.com");
console.log("   back(1):", bh.back(1));     // youtube.com
console.log("   back(1):", bh.back(1));     // google.com
console.log("   forward(1):", bh.forward(1)); // youtube.com
bh.visit("github.com");
console.log("   forward(2):", bh.forward(2)); // github.com (forward truncated)
console.log("   back(2):", bh.back(2));       // google.com
