// ============================================================
// 07 - String: Interview Questions (Coded Solutions)
// ============================================================

// ─────────────────────────────────────────────────────────────
// Problem 1: Valid Anagram
// Difficulty: Easy
// Time: O(N) | Space: O(1) — fixed 26-char alphabet
// ─────────────────────────────────────────────────────────────
function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const count = new Array(26).fill(0);
  const a = 'a'.charCodeAt(0);
  for (let i = 0; i < s.length; i++) {
    count[s.charCodeAt(i) - a]++;
    count[t.charCodeAt(i) - a]--;
  }
  return count.every(c => c === 0);
}

// ─────────────────────────────────────────────────────────────
// Problem 2: Valid Palindrome II (allow at most one deletion)
// Difficulty: Easy
// Time: O(N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
function validPalindrome(s) {
  function isPalin(str, l, r) {
    while (l < r) {
      if (str[l] !== str[r]) return false;
      l++; r--;
    }
    return true;
  }

  let l = 0, r = s.length - 1;
  while (l < r) {
    if (s[l] !== s[r]) {
      // Try skipping either left or right character
      return isPalin(s, l + 1, r) || isPalin(s, l, r - 1);
    }
    l++; r--;
  }
  return true;
}

// ─────────────────────────────────────────────────────────────
// Problem 3: Longest Common Prefix
// Difficulty: Easy
// Time: O(N * M) | Space: O(1)  — N strings, M = shortest length
// ─────────────────────────────────────────────────────────────
function longestCommonPrefix(strs) {
  if (!strs.length) return "";
  let prefix = strs[0];
  for (let i = 1; i < strs.length; i++) {
    // Shrink prefix until strs[i] starts with it
    while (!strs[i].startsWith(prefix)) {
      prefix = prefix.slice(0, -1);
      if (!prefix) return "";
    }
  }
  return prefix;
}

// ─────────────────────────────────────────────────────────────
// Problem 4: String Compression
// Difficulty: Easy
// Time: O(N) | Space: O(N)
// ─────────────────────────────────────────────────────────────
function compressString(s) {
  if (!s.length) return s;
  const result = [];
  let count = 1;
  for (let i = 1; i <= s.length; i++) {
    if (i < s.length && s[i] === s[i - 1]) {
      count++;
    } else {
      result.push(s[i - 1]);
      if (count > 1) result.push(count);
      count = 1;
    }
  }
  const compressed = result.join('');
  return compressed.length < s.length ? compressed : s;
}

// ─────────────────────────────────────────────────────────────
// Problem 5: Count and Say
// Difficulty: Medium
// Time: O(N * L) where L = length of nth term | Space: O(L)
// ─────────────────────────────────────────────────────────────
function countAndSay(n) {
  let result = "1";
  for (let i = 1; i < n; i++) {
    let next = "";
    let count = 1;
    for (let j = 1; j <= result.length; j++) {
      if (j < result.length && result[j] === result[j - 1]) {
        count++;
      } else {
        next += count + result[j - 1];
        count = 1;
      }
    }
    result = next;
  }
  return result;
}

// ─────────────────────────────────────────────────────────────
// Problem 6: Valid Parentheses
// Difficulty: Easy
// Time: O(N) | Space: O(N)
// ─────────────────────────────────────────────────────────────
function isValidParentheses(s) {
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };
  for (const ch of s) {
    if ('([{'.includes(ch)) {
      stack.push(ch);
    } else {
      if (stack.pop() !== pairs[ch]) return false;
    }
  }
  return stack.length === 0;
}

// ─────────────────────────────────────────────────────────────
// Problem 7: Roman to Integer
// Difficulty: Easy
// Time: O(N) | Space: O(1)
// ─────────────────────────────────────────────────────────────
function romanToInt(s) {
  const values = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
  let result = 0;
  for (let i = 0; i < s.length; i++) {
    const curr = values[s[i]];
    const next = values[s[i + 1]] || 0;
    // Subtract if current value is less than next (e.g., IV = 4)
    result += curr < next ? -curr : curr;
  }
  return result;
}

// ─────────────────────────────────────────────────────────────
// Problem 8: Reverse Words in a String
// Difficulty: Medium
// Time: O(N) | Space: O(N)
// ─────────────────────────────────────────────────────────────
function reverseWords(s) {
  // Split by whitespace, filter empty strings, reverse, rejoin
  return s.trim().split(/\s+/).reverse().join(' ');
}

// ─────────────────────────────────────────────────────────────
// Problem 9: Longest Substring Without Repeating Characters
// Difficulty: Medium
// Time: O(N) | Space: O(min(N, Σ))
// ─────────────────────────────────────────────────────────────
function lengthOfLongestSubstring(s) {
  const seen = new Map(); // char -> last seen index
  let maxLen = 0;
  let left = 0;
  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (seen.has(ch) && seen.get(ch) >= left) {
      left = seen.get(ch) + 1; // shrink window
    }
    seen.set(ch, right);
    maxLen = Math.max(maxLen, right - left + 1);
  }
  return maxLen;
}

// ─────────────────────────────────────────────────────────────
// Problem 10: Group Anagrams
// Difficulty: Medium
// Time: O(N * K log K) — N strings of max length K | Space: O(N * K)
// ─────────────────────────────────────────────────────────────
function groupAnagrams(strs) {
  const map = new Map();
  for (const str of strs) {
    const key = str.split('').sort().join('');
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(str);
  }
  return Array.from(map.values());
}

// ─────────────────────────────────────────────────────────────
// ✅ TEST RUNNER
// ─────────────────────────────────────────────────────────────
console.log("=== String Interview Questions ===\n");

console.log("1. isAnagram('anagram','nagaram'):", isAnagram('anagram', 'nagaram'));
console.log("   isAnagram('rat','car'):", isAnagram('rat', 'car'));

console.log("2. validPalindrome('aba'):", validPalindrome('aba'));
console.log("   validPalindrome('abca'):", validPalindrome('abca'));
console.log("   validPalindrome('abc'):", validPalindrome('abc'));

console.log("3. longestCommonPrefix(['flower','flow','flight']):", longestCommonPrefix(['flower', 'flow', 'flight']));
console.log("   longestCommonPrefix(['dog','racecar','car']):", longestCommonPrefix(['dog', 'racecar', 'car']));

console.log("4. compressString('aabcccdddd'):", compressString('aabcccdddd'));
console.log("   compressString('abc'):", compressString('abc'));

console.log("5. countAndSay(1):", countAndSay(1));
console.log("   countAndSay(4):", countAndSay(4));
console.log("   countAndSay(6):", countAndSay(6));

console.log("6. isValidParentheses('()[]{}'):", isValidParentheses('()[]{}'));
console.log("   isValidParentheses('(]'):", isValidParentheses('(]'));

console.log("7. romanToInt('III'):", romanToInt('III'));
console.log("   romanToInt('LVIII'):", romanToInt('LVIII'));
console.log("   romanToInt('MCMXCIV'):", romanToInt('MCMXCIV'));

console.log("8. reverseWords('  hello world  '):", reverseWords('  hello world  '));
console.log("   reverseWords('the sky is blue'):", reverseWords('the sky is blue'));

console.log("9. lengthOfLongestSubstring('abcabcbb'):", lengthOfLongestSubstring('abcabcbb'));
console.log("   lengthOfLongestSubstring('bbbbb'):", lengthOfLongestSubstring('bbbbb'));

console.log("10. groupAnagrams(['eat','tea','tan','ate','nat','bat']):",
  JSON.stringify(groupAnagrams(['eat', 'tea', 'tan', 'ate', 'nat', 'bat'])));
