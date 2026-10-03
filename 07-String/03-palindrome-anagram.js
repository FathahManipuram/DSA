/**
 * Topic 7: Palindrome and Anagram Verification Algorithms
 */

function checkPalindrome(str) {
  let left = 0, right = str.length - 1;
  while (left < right) {
    if (str[left].toLowerCase() !== str[right].toLowerCase()) return false;
    left++;
    right--;
  }
  return true;
}

function checkPalindromeRec(str, left = 0, right = str.length - 1) {
  if (left >= right) return true;
  if (str[left].toLowerCase() !== str[right].toLowerCase()) return false;
  return checkPalindromeRec(str, left + 1, right - 1);
}

function checkAnagram(str1, str2) {
  if (str1.length !== str2.length) return false;
  let freq = {};
  for (let char of str1) freq[char] = (freq[char] || 0) + 1;
  for (let char of str2) {
    if (!freq[char]) return false;
    freq[char]--;
  }
  return true;
}

function findAllVowelWord(sentence) {
  let words = sentence.split(" ");
  let vowels = new Set(['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U']);
  let result = [];
  for (let word of words) {
    let isVowelOnly = true;
    for (let char of word) {
      if (!vowels.has(char)) {
        isVowelOnly = false;
        break;
      }
    }
    if (isVowelOnly && word.length > 0) result.push(word);
  }
  return result;
}

console.log("=== Palindrome & Anagram Analysis ===");
console.log("Palindrome 'racecar':", checkPalindrome("racecar"));
console.log("Palindrome Recursive 'madam':", checkPalindromeRec("madam"));
console.log("Anagram 'listen' & 'silent':", checkAnagram("listen", "silent"));
console.log("Vowel Only Words 'a ea I hello ou':", findAllVowelWord("a ea I hello ou"));
