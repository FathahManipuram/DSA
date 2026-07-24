class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  append(data) {
    const newNode = new Node(data);

    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
    this.length++;
  }

  toArray() {
    const arr = [];
    let current = this.head;

    while (current) {
      arr.push(current.data);
      current = current.next;
    }
    return arr;
  }

  sum() {
    let sum = 0;
    let current = this.head;

    while (current) {
      sum += current.data;
      current = current.next;
    }

    return sum;
  }

  findMax() {
    let max = -Infinity;
    let current = this.head;

    while (current) {
      max = Math.max(current.data, max);
      current = current.next;
    }

    return max;
  }

  findMin() {
    let min = Infinity;
    let current = this.head;
    while (current) {
      min = Math.min(min, current.data);
      current = current.next;
    }

    return min;
  }

  contains(data) {
    let current = this.head;

    while (current) {
      if (current.data === data) {
        return true;
      }
      current = current.next;
    }
    return false;
  }

count(){
	let current= this.head
	let length=0
	while(current){
length++

current= current.next
	}

	return length
}




reverseList(){
	let previous= null
	let current= this.head


	while(current){
		let next= current.next
		current.next= previous

		previous= current
		current= next
	}
	this.head= previous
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

list.append(10);
list.append(20);
list.append(30);

list.print();

console.log(list.length);

console.log(list.toArray());
console.log(list.sum());
console.log(list.findMax());
console.log(list.findMin());
console.log(list.contains(20));

console.log(list.count())
list.reverseList()
list.print()
