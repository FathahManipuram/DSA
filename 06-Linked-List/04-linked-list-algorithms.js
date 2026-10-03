/**
 * Topic 6: Key Linked List Algorithms (Reverse, Cycle Detect, Fast/Slow Pointers)
 */

class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

function reverseList(head) {
  let prev = null;
  let curr = head;
  while (curr) {
    let nextNode = curr.next;
    curr.next = prev;
    prev = curr;
    curr = nextNode;
  }
  return prev;
}

function findMiddle(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
  }
  return slow ? slow.data : null;
}

function detectCycle(head) {
  let slow = head;
  let fast = head;
  while (fast && fast.next) {
    slow = slow.next;
    fast = fast.next.next;
    if (slow === fast) return true;
  }
  return false;
}

function createLinkedList(arr) {
  if (arr.length === 0) return null;
  let head = new Node(arr[0]);
  let curr = head;
  for (let i = 1; i < arr.length; i++) {
    curr.next = new Node(arr[i]);
    curr = curr.next;
  }
  return head;
}

function toArray(head) {
  let arr = [];
  let curr = head;
  while (curr) {
    arr.push(curr.data);
    curr = curr.next;
  }
  return arr;
}

console.log("=== Linked List Algorithms ===");
let head = createLinkedList([10, 20, 30, 40, 50]);
console.log("Original List:", toArray(head));

let reversedHead = reverseList(head);
console.log("Reversed Iterative:", toArray(reversedHead));

let middleVal = findMiddle(reversedHead);
console.log("Middle Node Value:", middleVal);

let cyclicList = new Node(1);
cyclicList.next = new Node(2);
cyclicList.next.next = cyclicList;
console.log("Has Cycle:", detectCycle(cyclicList));
