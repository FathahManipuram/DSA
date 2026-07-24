let numbers = [10, 20, 30, 40, 50];

console.log(numbers[0]);
console.log(numbers[numbers.length - 1]);
console.log(numbers.length);

let fruits = ["Apple", "Orange", "Banana", "Mango", "Grapes"];

for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

let arr = [-1, 12, 25, 18, 40, 55, -20];

let largest = -Infinity;
let smallest = arr[0];

for (let i = 1; i < arr.length; i++) {
  if (arr[i] > largest) {
    largest = arr[i];
  }

  if (arr[i] < smallest) {
    smallest = arr[i];
  }
}
console.log("smallest: ", smallest);
console.log("largest: ", largest);

// print all element
let ar = [2, 4, 6, 8, 10];

for (let i = 0; i < ar.length; i++) {
  console.log(ar[i]);
}

//find sum
let ar1 = [5, 10, 15, 20];
let sum = 0;
for (let a of ar1) {
  sum += a;
}

console.log("sum: ", sum);

// count even numbers
let arr1 = [3, 8, 6, 11, 20, 9];
let count = 0;
for (let i = 0; i < arr1.length; i++) {
  if (arr1[i] % 2 === 0) {
    count++;
  }
}
console.log("count: ", count);

//print evne nubers
let arr2 = [10, 25, 18, 40, 55, 60];

for (let i = 0; i < arr2.length; i++) {
  if (arr2[i] % 2 === 0) {
    console.log(arr2[i]);
  }
}

/////////////////////////

//insert at end
let arr3 = [10, 20, 30];

arr3.push(100);
console.log(arr3);

// insert at begginning
let arr4 = [10, 20, 30];

arr4.unshift(5);

console.log(arr4);

//insert at index2
let arr5 = [10, 20, 30, 40];
arr5.splice(2, 0, 25);

console.log(arr5);

let arr6 = [10, 20, 30, 40];
let index = 2;
let num = 25;

for (let i = arr6.length; i >= index; i--) {
  arr6[i] = arr6[i - 1];
  if (i === index) {
    arr6[i] = num;
  }
}

console.log(arr6);

///////////////////////////////////

// remove from last
let arr7 = [10, 20, 30, 40];

arr7.pop();

console.log(arr7);

// remove from first
let arr8 = [10, 20, 30, 40];
arr8.shift();

console.log(arr8);

// remove at index 2
let arr9 = [10, 20, 30, 40, 50];
arr9.splice(2, 1);
console.log(arr9);

let arr10 = [10, 20, 30, 40, 50];
let ind = 2;
for (let i = ind; i < arr10.length; i++) {
  arr10[i] = arr10[i + 1];
}
arr10.length--;

console.log(arr10);

///////////////////

let arr11 = [10, 25, 30, 40];
let target = 25;

function find() {
  for (let i = 0; i < arr11.length; i++) {
    if (arr11[i] === target) {
      return console.log("found");
    }
  }
  return console.log("not found");
}

find();

// find index
let arr12 = [20, 30, 40, 50, 60];
let trgindex = 60;

function findIndex() {
  for (let i = 0; i < arr12.length; i++) {
    if (arr12[i] === trgindex) {
      return console.log(i);
    }
  }
  return console.log(-1);
}

findIndex();

let arr13 = [5, 2, 5, 7, 5, 8];
let n = 5;
let counts = 0;

for (let i = 0; i < arr13.length; i++) {
  if (arr13[i] === n) {
    counts++;
  }
}

console.log(counts);

// first and last occ
let arr14 = [2, 5, 8, 5, 1, 5];
let firstOcc = null;
let lastOcc = null;
let tar = 5;
for (let i = 0; i < arr14.length; i++) {
  if (firstOcc === null && arr14[i] === tar) {
    firstOcc = i;
  }

  if (arr14[i] === tar) {
    lastOcc = i;
  }
}

console.log("first occ: ", firstOcc);
console.log("lastOcc: ", lastOcc);

/////////////////////

//change  1 element
let arr15 = [10, 20, 30];

arr15[0] = 100;

console.log(arr15);

// multply
let arr16 = [5, 10, 15];

for (let i = 0; i < arr16.length; i++) {
  arr16[i] *= 2;
}

console.log(arr16);

// negative to 0

let arr17 = [-5, 10, -2, 8, -1];

for (let i = 0; i < arr17.length; i++) {
  if (arr17[i] < 0) {
    arr17[i] = 0;
  }
}

console.log(arr17);

// replace even to square
let arr18 = [10, 20, 30, 40, 50];

for (let i = 0; i < arr18.length; i++) {
  if (arr18[i] % 2 === 0) {
    arr18[i] *= arr18[i];
  }
}

console.log(arr18);

///////////////////////////////////////

//reverse array using another array
let arr20 = [10, 20, 30, 40, 50];
let reversed = [];
let last = arr20.length - 1;

for (let i = 0; i < arr20.length; i++) {
  reversed[i] = arr20[last--];
}

console.log(reversed);

// reverse an array
let arr19 = [10, 20, 30, 40, 50];

let start = 0;
let end = arr19.length - 1;

while (start < end) {
  let temp = arr19[start];
  arr19[start] = arr19[end];
  arr19[end] = temp;

  start++;
  end--;
}

console.log(arr19);

let arr21 = [10, 20, 30, 40, 50];

arr21.reverse();
console.log(arr21);

///////////////////////

//second largest with 2 travesal
let arr23 = [10, 25, 8, 40, 15];
let Flarge = arr23[0];

for (let i = 1; i < arr23.length; i++) {
  if (arr23[i] > Flarge) {
    Flarge = arr23[i];
  }
}
let Slarge = -Infinity;
for (let i = 0; i < arr23.length; i++) {
  if (arr23[i] === Flarge) continue;
  if (arr23[i] > Slarge) {
    Slarge = arr23[i];
  }
}

console.log(Slarge);

// second largest
let arr22 = [10, 25, 8, 40, 15];

let fLarge = -Infinity;
let sLarge = -Infinity;

for (let i = 0; i < arr22.length; i++) {
  if (arr22[i] > fLarge) {
    sLarge = fLarge;
    fLarge = arr22[i];
  } else if (arr22[i] < fLarge && arr22[i] > sLarge) {
    sLarge = arr22[i];
  }
}
console.log(sLarge);

////////////////////////////

let arr24 = [0, 1, 0, 3, 12];
let idx = 0;
for (let i = 0; i < arr24.length; i++) {
  if (arr24[i] !== 0) {
    arr24[idx] = arr24[i];
    idx++;
  }
}
while (idx < arr24.length) {
  arr24[idx] = 0;
  idx++;
}

console.log(arr24);

////////////////////////////
let arr25 = [1, 1, 2, 2, 3, 4, 4, 5];

let j = 0;

for (let i = 1; i < arr25.length; i++) {
  if (arr25[i] !== arr25[j]) {
    j++;
    arr25[j] = arr25[i];
  }
}

arr25.length = j + 1;

console.log(arr25);

////////////////////////////////////

let arr26 = [1, 3, 5, 7];
let arr27 = [2, 4, 6, 8];
let arr28 = [];

const merged = [...arr26, ...arr27];
let a = 0;
for (let i = 0; i < merged.length; i++) {
  if (merged[i] < merged[i + 1]) {
    merged[a] = merged[i];
    a++;
  }
}

console.log(merged);

///////////////////////////
//Find the maximum sum of a subarray of size k.
let nums = [2, 1, 5, 1, 3, 2];
let k = 3;

function maxSubArray(nums, k){
	let maxSum= 0
	let windowSum=0

	for(let i=0; i<k; i++){
		windowSum+=nums[i]
	}

	maxSum= windowSum

	for(let i= k; i<nums.length; i++){
		windowSum+= nums[i]-nums[i-k]
		maxSum= Math.max(maxSum, windowSum)
	}
	return maxSum

}

console.log("MaxSum: ", maxSubArray(nums, k))