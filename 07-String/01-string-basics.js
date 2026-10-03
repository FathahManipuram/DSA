/**
 * Topic 7: String Basics, Length & Character Extraction
 */

function findLength(str) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    count++;
  }
  return count;
}

function lengthRec(str, i = 0) {
  if (str[i] === undefined) return 0;
  return 1 + lengthRec(str, i + 1);
}

function charFrequency(str) {
  let freq = {};
  for (let char of str) {
    freq[char] = (freq[char] || 0) + 1;
  }
  return freq;
}

function extractDigitsWithoutRegex(str) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] >= '0' && str[i] <= '9') {
      result += str[i];
    }
  }
  return result;
}

function titleCase(str) {
  let words = str.split(" ");
  for (let i = 0; i < words.length; i++) {
    if (words[i].length > 0) {
      words[i] = words[i][0].toUpperCase() + words[i].slice(1).toLowerCase();
    }
  }
  return words.join(" ");
}

console.log("=== String Basics ===");
console.log("Length Iterative 'hello':", findLength("hello"));
console.log("Length Recursive 'world':", lengthRec("world"));
console.log("Char Frequency 'banana':", charFrequency("banana"));
console.log("Extract Digits 'abc123def45':", extractDigitsWithoutRegex("abc123def45"));
console.log("Title Case 'hello world dsa':", titleCase("hello world dsa"));
