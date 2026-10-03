/**
 * Topic 6: Complete Singly Linked List Implementation
 */

class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class SinglyLinkedList {
  constructor() {
    this.head = null;
    this.length = 0;
  }

  append(data) {
    const newNode = new Node(data);
    if (!this.head) {
      this.head = newNode;
    } else {
      let curr = this.head;
      while (curr.next) curr = curr.next;
      curr.next = newNode;
    }
    this.length++;
  }

  prepend(data) {
    const newNode = new Node(data);
    newNode.next = this.head;
    this.head = newNode;
    this.length++;
  }

  insertAt(index, data) {
    if (index < 0 || index > this.length) return false;
    if (index === 0) { this.prepend(data); return true; }
    
    const newNode = new Node(data);
    let curr = this.head;
    for (let i = 0; i < index - 1; i++) {
      curr = curr.next;
    }
    newNode.next = curr.next;
    curr.next = newNode;
    this.length++;
    return true;
  }

  deleteAt(index) {
    if (index < 0 || index >= this.length || !this.head) return null;
    let removed;
    if (index === 0) {
      removed = this.head;
      this.head = this.head.next;
    } else {
      let curr = this.head;
      for (let i = 0; i < index - 1; i++) {
        curr = curr.next;
      }
      removed = curr.next;
      curr.next = removed.next;
    }
    removed.next = null;
    this.length--;
    return removed.data;
  }

  search(data) {
    let curr = this.head;
    let index = 0;
    while (curr) {
      if (curr.data === data) return index;
      curr = curr.next;
      index++;
    }
    return -1;
  }

  fromArray(arr) {
    for (let val of arr) {
      this.append(val);
    }
  }

  toArray() {
    let result = [];
    let curr = this.head;
    while (curr) {
      result.push(curr.data);
      curr = curr.next;
    }
    return result;
  }
}

console.log("=== Singly Linked List Operations ===");
const sll = new SinglyLinkedList();
sll.fromArray([10, 20, 30, 40]);
console.log("Initial List:", sll.toArray());
sll.prepend(5);
sll.insertAt(3, 25);
console.log("After Prepend & InsertAt:", sll.toArray());
console.log("Delete index 2:", sll.deleteAt(2));
console.log("After Deletion:", sll.toArray());
console.log("Search 30:", sll.search(30));
