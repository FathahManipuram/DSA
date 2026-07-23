class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  fromArray(arr) {
    if (arr.length === 0) return;

    this.head = new Node(arr[0]);

    let current = this.head;

    for (let i = 1; i < arr.length; i++) {
      current.next = new Node(arr[i]);
      current = current.next;
    }
  }

  prepend(data) {
    const newNode = new Node(data);

    newNode.next = this.head;
    this.head = newNode;
  }

  append(data) {
    const newNode = new Node(data);
    if (!this.head) {
      this.head = newNode;
      return;
    }

    let current = this.head;

    while (current.next) {
      current = current.next;
    }

    current.next = newNode;
  }

  delete(value) {
    if (!this.head) return;

    if (this.head.data === value) {
      this.head = this.head.next;
      return;
    }
    let current = this.head;

    while (current.next) {
      if (current.next.data === value) {
        current.next = current.next.next;
        return;
      }
      current = current.next;
    }
  }

  insertAfterWith(x, data) {
    let current = this.head;
    while (current) {
      if (current.data === x) {
        const newNode = new Node(data);
        newNode.next = current.next;
        current.next = newNode;
        return;
      }

      current = current.next;
    }
  }

  insertBeforeWith(x, data) {
    const newNode = new Node(data);

    if (!this.head) return;

    if (this.head.data === x) {
      newNode.next = this.head;
      this.head = newNode;
      return;
    }
    let current = this.head;
    while (current.next && current.next.data !== x) {
      current = current.next;
    }

    if (current.next && current.next.data === x) {
      newNode.next = current.next;
      current.next = newNode;
    }
  }

  printReverse(node = this.head) {
    if (!node) return;
    this.printReverse(node.next);
    console.log(node.data);
  }

  removeDuplicateInSorted() {
    let current = this.head;

    while (current && current.next) {
      if (current.data === current.next.data) {
        current.next = current.next.next;
      } else {
        current = current.next;
      }
    }
  }

  print() {
    let current = this.head;

    while (current) {
      console.log(current.data);
      current = current.next;
    }
  }
}

const list = new LinkedList();

list.fromArray([10, 20, 30, 40, 40, 40, 50, 20]);
list.prepend(5);
list.append(100);
list.delete(20);
list.insertAfterWith(5, 1000);
list.insertBeforeWith(100, 2000);
list.print();
list.removeDuplicateInSorted();
console.log("......................................");
list.printReverse();
