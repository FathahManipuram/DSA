/**
 * Topic 7: String Manipulation (Reversal, Word Reverse, Character Cleanup)
 */

function reverseString(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}

function reverseStringRec(str) {
  if (str === "") return "";
  return reverseStringRec(str.slice(1)) + str[0];
}

function reverseEachWord(sentence) {
  let words = sentence.split(" ");
  for (let i = 0; i < words.length; i++) {
    words[i] = reverseString(words[i]);
  }
  return words.join(" ");
}

function removeChar(str, targetChar) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== targetChar) {
      result += str[i];
    }
  }
  return result;
}

function removeDuplicateChars(str) {
  let seen = new Set();
  let result = "";
  for (let char of str) {
    if (!seen.has(char)) {
      seen.add(char);
      result += char;
    }
  }
  return result;
}

console.log("=== String Manipulation ===");
console.log("Reverse Iterative 'datastructure':", reverseString("datastructure"));
console.log("Reverse Recursive 'algorithm':", reverseStringRec("algorithm"));
console.log("Reverse Each Word 'hello world':", reverseEachWord("hello world"));
console.log("Remove 'a' from 'banana':", removeChar("banana", "a"));
console.log("Remove Duplicate Chars 'programming':", removeDuplicateChars("programming"));
