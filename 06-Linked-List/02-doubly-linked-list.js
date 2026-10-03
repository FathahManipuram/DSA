/**
 * Topic 6: Doubly Linked List Implementation
 */

class Node {
  constructor(data) {
    this.prev = null;
    this.data = data;
    this.next = null;
  }
}

class DoublyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  insertAtEnd(data) {
    const newNode = new Node(data);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      newNode.prev = this.tail;
      this.tail = newNode;
    }
    this.size++;
  }

  insertAtBeginning(data) {
    const newNode = new Node(data);
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head.prev = newNode;
      this.head = newNode;
    }
    this.size++;
  }

  deleteNode(data) {
    if (!this.head) return false;
    let curr = this.head;
    while (curr) {
      if (curr.data === data) {
        if (curr === this.head) {
          this.head = curr.next;
          if (this.head) this.head.prev = null;
          else this.tail = null;
        } else if (curr === this.tail) {
          this.tail = curr.prev;
          this.tail.next = null;
        } else {
          curr.prev.next = curr.next;
          curr.next.prev = curr.prev;
        }
        curr.prev = null;
        curr.next = null;
        this.size--;
        return true;
      }
      curr = curr.next;
    }
    return false;
  }

  toArrayForward() {
    let arr = [];
    let curr = this.head;
    while (curr) {
      arr.push(curr.data);
      curr = curr.next;
    }
    return arr;
  }

  toArrayBackward() {
    let arr = [];
    let curr = this.tail;
    while (curr) {
      arr.push(curr.data);
      curr = curr.prev;
    }
    return arr;
  }
}

console.log("=== Doubly Linked List Operations ===");
const dll = new DoublyLinkedList();
dll.insertAtEnd(100);
dll.insertAtEnd(200);
dll.insertAtBeginning(50);
console.log("Forward Traversal:", dll.toArrayForward());
console.log("Backward Traversal:", dll.toArrayBackward());
dll.deleteNode(100);
console.log("After Deleting 100:", dll.toArrayForward());
