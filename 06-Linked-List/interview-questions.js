// ============================================================
// 06 - Linked List: Interview Questions (Coded Solutions)
// ============================================================

class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

// Helper: build a linked list from an array
function buildList(arr) {
  if (!arr.length) return null;
  const head = new ListNode(arr[0]);
  let cur = head;
  for (let i = 1; i < arr.length; i++) {
    cur.next = new ListNode(arr[i]);
    cur = cur.next;
  }
  return head;
}

// Helper: convert linked list to array (for display)
function listToArray(head) {
  const result = [];
  while (head) {
    result.push(head.val);
    head = head.next;
  }
  return result;
}

// ─────────────────────────────────────────────────────────────
// Problem 1: Reverse Linked List
// Difficulty: Easy
// Time: O(N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
function reverseList(head) {
  let prev = null;
  let curr = head;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }
  return prev; // new head
}

// ─────────────────────────────────────────────────────────────
// Problem 2: Detect Cycle (Floyd's Tortoise & Hare)
// Difficulty: Medium
// Time: O(N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
function hasCycle(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}

function detectCycleStart(head) {
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) {
      // Reset one pointer to head
      slow = head;
      while (slow !== fast) {
        slow = slow.next;
        fast = fast.next;
      }
      return slow; // cycle start node
    }
  }
  return null; // no cycle
}

// ─────────────────────────────────────────────────────────────
// Problem 3: Find Middle of Linked List (Floyd)
// Difficulty: Easy
// Time: O(N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
function findMiddle(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow; // middle node
}

// ─────────────────────────────────────────────────────────────
// Problem 4: Merge Two Sorted Linked Lists
// Difficulty: Easy
// Time: O(M + N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
function mergeTwoLists(l1, l2) {
  const dummy = new ListNode(0);
  let cur = dummy;
  while (l1 && l2) {
    if (l1.val <= l2.val) {
      cur.next = l1;
      l1 = l1.next;
    } else {
      cur.next = l2;
      l2 = l2.next;
    }
    cur = cur.next;
  }
  cur.next = l1 || l2; // attach the remaining list
  return dummy.next;
}

// ─────────────────────────────────────────────────────────────
// Problem 5: Remove Nth Node From End of List
// Difficulty: Medium
// Time: O(N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
function removeNthFromEnd(head, n) {
  const dummy = new ListNode(0);
  dummy.next = head;
  let fast = dummy;
  let slow = dummy;

  // Advance fast by n+1 steps
  for (let i = 0; i <= n; i++) {
    fast = fast.next;
  }

  // Move both until fast reaches end
  while (fast) {
    slow = slow.next;
    fast = fast.next;
  }

  slow.next = slow.next.next; // skip the target node
  return dummy.next;
}

// ─────────────────────────────────────────────────────────────
// Problem 6: Palindrome Linked List
// Difficulty: Easy
// Time: O(N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
function isPalindrome(head) {
  // Step 1: Find middle
  let slow = head, fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }

  // Step 2: Reverse second half
  let prev = null, curr = slow;
  while (curr) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }

  // Step 3: Compare first half and reversed second half
  let left = head, right = prev;
  while (right) {
    if (left.val !== right.val) return false;
    left = left.next;
    right = right.next;
  }
  return true;
}

// ─────────────────────────────────────────────────────────────
// Problem 7: Intersection of Two Linked Lists
// Difficulty: Easy
// Time: O(M + N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
function getIntersectionNode(headA, headB) {
  if (!headA || !headB) return null;
  let a = headA, b = headB;
  // When a pointer reaches end, redirect to the other list's head
  while (a !== b) {
    a = a ? a.next : headB;
    b = b ? b.next : headA;
  }
  return a; // null if no intersection, otherwise the meeting node
}

// ─────────────────────────────────────────────────────────────
// Problem 8: LRU Cache (Doubly Linked List + HashMap)
// Difficulty: Medium
// Time: O(1) per get/put | Space: O(capacity)
// ─────────────────────────────────────────────────────────────
class DLLNode {
  constructor(key, val) {
    this.key = key;
    this.val = val;
    this.prev = null;
    this.next = null;
  }
}

class LRUCache {
  constructor(capacity) {
    this.capacity = capacity;
    this.map = new Map(); // key -> DLLNode
    // Sentinel nodes to avoid null checks
    this.head = new DLLNode(0, 0); // most recently used side
    this.tail = new DLLNode(0, 0); // least recently used side
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  _remove(node) {
    node.prev.next = node.next;
    node.next.prev = node.prev;
  }

  _insertFront(node) {
    node.next = this.head.next;
    node.prev = this.head;
    this.head.next.prev = node;
    this.head.next = node;
  }

  get(key) {
    if (!this.map.has(key)) return -1;
    const node = this.map.get(key);
    this._remove(node);
    this._insertFront(node);
    return node.val;
  }

  put(key, value) {
    if (this.map.has(key)) {
      this._remove(this.map.get(key));
    } else if (this.map.size === this.capacity) {
      const lru = this.tail.prev;
      this._remove(lru);
      this.map.delete(lru.key);
    }
    const node = new DLLNode(key, value);
    this._insertFront(node);
    this.map.set(key, node);
  }
}

// ─────────────────────────────────────────────────────────────
// ✅ TEST RUNNER
// ─────────────────────────────────────────────────────────────
console.log("=== Linked List Interview Questions ===\n");

// Test 1: Reverse Linked List
const list1 = buildList([1, 2, 3, 4, 5]);
console.log("1. Reverse [1,2,3,4,5]:", listToArray(reverseList(list1)));

// Test 2: Detect Cycle
const cycleList = buildList([3, 2, 0, -4]);
// Manually create a cycle: tail -> node at index 1
let tail = cycleList;
let cycleEntry = cycleList.next;
while (tail.next) tail = tail.next;
tail.next = cycleEntry; // creates cycle
console.log("2. Has Cycle:", hasCycle(cycleList));
console.log("   Cycle Start Value:", detectCycleStart(cycleList).val);

// Test 3: Find Middle
const list3 = buildList([1, 2, 3, 4, 5]);
console.log("3. Middle of [1,2,3,4,5]:", findMiddle(list3).val);
const list3b = buildList([1, 2, 3, 4]);
console.log("   Middle of [1,2,3,4]:", findMiddle(list3b).val);

// Test 4: Merge Two Sorted Lists
const l1 = buildList([1, 2, 4]);
const l2 = buildList([1, 3, 4]);
console.log("4. Merge [1,2,4] + [1,3,4]:", listToArray(mergeTwoLists(l1, l2)));

// Test 5: Remove Nth From End
const list5 = buildList([1, 2, 3, 4, 5]);
console.log("5. Remove 2nd from end of [1,2,3,4,5]:", listToArray(removeNthFromEnd(list5, 2)));

// Test 6: Palindrome
console.log("6. [1,2,2,1] is palindrome:", isPalindrome(buildList([1, 2, 2, 1])));
console.log("   [1,2] is palindrome:", isPalindrome(buildList([1, 2])));

// Test 7: Intersection — build two lists sharing a tail
const shared = buildList([8, 10]);
const headA = buildList([4, 1]);
const headB = buildList([5, 6, 1]);
// Attach shared tail
let curA = headA; while (curA.next) curA = curA.next; curA.next = shared;
let curB = headB; while (curB.next) curB = curB.next; curB.next = shared;
const intersection = getIntersectionNode(headA, headB);
console.log("7. Intersection value:", intersection ? intersection.val : null);

// Test 8: LRU Cache
const lru = new LRUCache(2);
lru.put(1, 1);
lru.put(2, 2);
console.log("8. LRU get(1):", lru.get(1));   // 1
lru.put(3, 3);                                 // evicts key 2
console.log("   LRU get(2):", lru.get(2));   // -1 (evicted)
lru.put(4, 4);                                 // evicts key 1
console.log("   LRU get(1):", lru.get(1));   // -1 (evicted)
console.log("   LRU get(3):", lru.get(3));   // 3
console.log("   LRU get(4):", lru.get(4));   // 4
