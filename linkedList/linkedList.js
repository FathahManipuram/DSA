class Node{
	constructor(data){
		this.data= data
		this.next= null
	}
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  append(data) {
    const newNode = new Node(data);

    if (this.head === null) {
      this.head = newNode;
      return;
    }

    let current = this.head;

    while (current.next !== null) {
      current = current.next;
    }
    current.next = newNode;
  }

  prepend(data) {
    const newNode = new Node(data);

    newNode.next = this.head;
    this.head = newNode;
  }

  print() {
    let current = this.head;

    while (current) {
      console.log(current.data);
      current = current.next;
    }
  }

  insert(data, index) {
    if (index === 0) {
      this.prepend(data);
      return;
    }
    const newNode = new Node(data);
    let current = this.head;
    let i = 0;

    while (i < index - 1 && current) {
      current = current.next;
      i++;
    }

    if (!current) {
      console.log("invalid index");
      return;
    }
    newNode.next = current.next;
    current.next = newNode;
  }

  delete(index) {
    if (!this.head) {
      console.log("List is empty");
      return;
    }

    if (index === 0) {
      this.head = this.head.next;
      return;
    }
    let current = this.head;
    let i = 0;
    while (i < index - 1 && current.next) {
      current = current.next;
      i++;
    }

    if (!current.next) {
      console.log("invalid");
      return;
    }
    current.next = current.next.next;
  }

  contains(value) {
    let current = this.head;

    while (current) {
      if (current.data === value) {
        return true;
      }
      current = current.next;
    }

    return false;
  }

  find(value) {
    let current = this.head;
    let index = 0;

    while (current) {
      if (current.data === value) {
        return index;
      }
      current = current.next;
      index++;
    }

    return -1;
  }

  reverse() {
    let prev = null;
    let current = this.head;

    while (current) {
      let next = current.next;
      current.next = prev;
      prev = current;
      current = next;
    }

    this.head = prev;
  }

  findMiddle() {
    let slow = this.head;
    let fast = this.head;

    while (fast && fast.next) {
      slow = slow.next;
      fast = fast.next.next;
    }

    return slow;
  }

  hasCycle() {
    let slow = this.head;
    let fast = this.head;

    while (fast && fast.next) {
      slow = slow.next;
      fast = fast.next.next;

      if (slow === fast) {
        return true;
      }
    }
    return false;
  }

  fromArray(arr){
    if(arr.length===0) return

    this.head= new Node(arr[0])

    let current= this.head
    for(let i=1; i<arr.length; i++){
      current.next= new Node(arr[i])
      current= current.next
    }

  }
}



// const list= new LinkedList()
// list.append(10)
// list.append(20)
// list.append(30)
// list.append(40);

// const node1= new Node(120)
// const node2= new Node(130)
// const node3= new Node(140)
// const node4= new Node(150)
// const node5= new Node(160)

// node1.next= node2
// node2.next= node3
// node3.next = node4
// node4.next = node5;
// node5.next= node2

const list1= new LinkedList()
list1.head= node1 

//list.prepend(5)
// list.insert(100, 1)
// list.delete(2)

// list.reverse()
//  list1.print()

// console.log(list.contains(300));

// console.log(list.find(30))
// console.log(list.findMiddle().data)
console.log(list1.hasCycle())



function merge(list1, list2){
  let dummy= new Node(0)
  let tail= dummy

  while(list1 && list2){
    if(list1.data < list2.data){
      tail.next= list1
      list1= list1.next
    }else{
      tail.next= list2
      list2= list1.next
    }

    tail= tail.next
  }

  if(list1){
    tail.next= list1
  }

}