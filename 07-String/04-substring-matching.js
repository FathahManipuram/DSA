/**
 * Topic 7: Substring Search, Palindromes & Sliding Window Algorithms
 */

function occurance(haystack, needle) {
  let hLen = haystack.length;
  let nLen = needle.length;
  for (let i = 0; i <= hLen - nLen; i++) {
    if (haystack.slice(i, i + nLen) === needle) return i;
  }
  return -1;
}

function longestSubstringWithoutRepeating(str) {
  let charMap = new Map();
  let left = 0;
  let maxLength = 0;
  for (let right = 0; right < str.length; right++) {
    if (charMap.has(str[right])) {
      left = Math.max(left, charMap.get(str[right]) + 1);
    }
    charMap.set(str[right], right);
    maxLength = Math.max(maxLength, right - left + 1);
  }
  return maxLength;
}

function longestPalindromeSubstring(str) {
  let longest = "";
  function expand(left, right) {
    while (left >= 0 && right < str.length && str[left] === str[right]) {
      if (right - left + 1 > longest.length) {
        longest = str.slice(left, right + 1);
      }
      left--;
      right++;
    }
  }
  for (let i = 0; i < str.length; i++) {
    expand(i, i);
    expand(i, i + 1);
  }
  return longest;
}

function firstNonRepeat(str) {
  let freq = {};
  for (let char of str) freq[char] = (freq[char] || 0) + 1;
  for (let char of str) {
    if (freq[char] === 1) return char;
  }
  return null;
}

console.log("=== Substring & Sliding Window Algorithms ===");
console.log("Needle in Haystack ('sadbutsad', 'sad'):", occurance("sadbutsad", "sad"));
console.log("Longest Substring Without Repeating ('abcabcbb'):", longestSubstringWithoutRepeating("abcabcbb"));
console.log("Longest Palindromic Substring ('babad'):", longestPalindromeSubstring("babad"));
console.log("First Non-Repeating Char ('swiss'):", firstNonRepeat("swiss"));
