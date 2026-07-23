function countDown(n){
	if(n===0) return "Done"
console.log(n)
	return countDown(n-1)
}
console.log(countDown(5))



function countUp(n){
	if(n===0) return "Ok"
console.log("A",)
	countUp(n-1)
	console.log("B")
}

countUp(3)

function factorial(n){
	if(n===0) return 1

	return n* factorial(n-1)

}

console.log(factorial(3))


function sum(n){
	if(n===0) return 0


	return n+sum(n-1)

}

console.log(sum(5))


function fibnoacci(n){
	if(n===0) return 0
	if(n===1) return 1

	return fibnoacci(n-1) +fibnoacci(n-2)
}

console.log(fibnoacci(3))


/////////////////////////////////////
let arr = [10, 20, 30, 40];
function sumofArr(arr, index){
if(index=== arr.length) return 0 ;

return arr[index]+ sumofArr(arr, index+1)

}


console.log(sumofArr(arr, 0))
let arr1 = [8, 2, 15, 6];

function max(arr, index){
	if(index=== arr.length-1) return arr[index]

	let restMax= max(arr, index+1)

	return Math.max(arr[index], restMax)
}

console.log(max(arr1,0))

let arr2 = [5, 8, 1, 9];
function search(arr, index, target){
	if(index=== arr.length) return false

	if(arr[index]=== target) return true

	return search(arr, index+1, target)
}

console.log(search(arr2, 0, 100))