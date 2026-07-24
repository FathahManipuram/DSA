
//28. Find the Index of the First Occurrence in a String
function occurance(haystack, needle) {
  let hLen = haystack.length;
  let nLen = needle.length;

  for (let i = 0; i <= hLen - nLen; i++) {
    if (haystack.slice(i, i + nLen) === needle) {
      return i;
    }
  }
  return -1;
};

let haystack = "leetcode"
let needle = "leeto"

console.log(occurance(haystack, needle))
