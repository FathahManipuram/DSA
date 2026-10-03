/**
 * Topic 6: Circular Linked List Implementation
 */

class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class CircularLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  append(data) {
    const newNode = new Node(data);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
      newNode.next = this.head;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
      this.tail.next = this.head;
    }
    this.size++;
  }

  toArray() {
    if (!this.head) return [];
    let result = [];
    let curr = this.head;
    do {
      result.push(curr.data);
      curr = curr.next;
    } while (curr !== this.head);
    return result;
  }
}

console.log("=== Circular Linked List Operations ===");
const cll = new CircularLinkedList();
cll.append(1);
cll.append(2);
cll.append(3);
console.log("Circular List Elements:", cll.toArray());
