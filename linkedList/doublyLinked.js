class Node{
	constructor(data){
		this.prev= null
		this.data=data
		this.next= null
	}
}

class DoublyLinkedList{
	constructor(){
		this.head= null
		this.tail= null
		this.length=0
	}


	append(data){
		const newNode= new Node(data)

		if(!this.head){
			this.head= newNode
			this.tail= newNode
		}else{
			this.tail.next= newNode
			newNode.prev= this.tail
			this.tail= newNode 
		}

		this.length++
	}
}

const list= new DoublyLinkedList()
list.append(10)
list.append(30)

console.log(list)