// 1. Find the middle.
// 2. Compare with the target.
// 3. Eliminate half of the search space.
// 4. Repeat until found or the search space is empty.



function binarySearch(arr, tar){
    let left=0
    let right= arr.length-1
    
    while(left<=right){
        let mid=Math.floor((left+right)/2)
    
  if(arr[mid]===tar){
      return mid
  }
  
  if(arr[mid]<tar){
      left=mid+1
  }else{
      right= mid-1
  }
    }
    return -1
}

let arr = [2, 4, 6, 8, 10, 12, 14];

console.log(binarySearch(arr, 100))




//35. Search Insert Position
function binarySearch1(nums, target) {
    let left=0
    let right= nums.length-1

    while(left<=right){
        let mid= Math.floor((left+right)/2)

        if(nums[mid]===target){
            return mid
        }

        if(nums[mid]<target){
            left= mid+1
        }else{
            right= mid-1
        }
    }
return left

};

arr= [1, 3, 5, 6];
target=5

console.log(binarySearch1(arr, target))