# String - Interview Questions

## Beginner Level

**Q1: Are strings mutable or immutable in JavaScript?**
A: Strings in JavaScript are **immutable** — once created, the characters of a string cannot be changed. Operations like `replace()`, `slice()`, or concatenation always return a **new string** rather than modifying the original. This is why reassigning `str[0] = 'X'` has no effect. Under the hood, the JS engine may optimize repeated concatenations with rope data structures, but the language-level contract is immutability.

**Q2: What is the difference between an Anagram and a Palindrome?**
A:
- **Anagram**: Two strings that contain exactly the same characters with the same frequencies, but in a different order. Example: "listen" and "silent".
- **Palindrome**: A single string that reads the same forwards and backwards. Example: "racecar".
Anagrams compare two strings; palindromes are a property of one string.

**Q3: Why does string concatenation inside a loop cost O(N²) time?**
A: In most languages (including JavaScript before engine optimization), each `+` concatenation creates a **new string** by copying all existing characters plus the new ones. Appending N strings of total length N produces copies of size 1, 2, 3, …, N → total work = N(N+1)/2 → **O(N²)**. The fix is to collect parts in an array and call `arr.join('')` once at the end — O(N) total.

**Q4: What is string compression and how would you implement it?**
A: String compression replaces consecutive repeated characters with the character followed by its count. "aabcccdddd" → "a2b1c3d4". Implementation: iterate through the string, count consecutive identical characters, then build the result. If the compressed version is not shorter, return the original. Time: O(N), Space: O(N) for output.

**Q5: How does the two-pointer technique apply to strings?**
A: Two pointers — one at the start, one at the end — move toward each other to solve problems without extra space. Classic uses: checking if a string is a palindrome (compare `str[left]` and `str[right]`, advance both), reversing a string in-place (swap characters at both ends), or removing specific characters while preserving order.

---

## Mid-Level

**Q1: Explain the Sliding Window technique for string problems.**
A: Sliding Window maintains a variable-size (or fixed-size) window over a substring and expands/shrinks it to satisfy a constraint. For example, in "Longest Substring Without Repeating Characters": expand the right pointer, track characters in a `Set`; when a duplicate is found, shrink from the left until the duplicate is removed. The window never resets from scratch — each character is processed at most twice → O(N) time, O(min(N, Σ)) space.

**Q2: What is the KMP (Knuth-Morris-Pratt) algorithm and why is it better than naive string search?**
A: Naive pattern search checks every position in the text and restarts on mismatch → O(N × M). KMP preprocesses the pattern to build a **failure function (LPS array)** — the longest proper prefix that is also a suffix for each prefix of the pattern. On a mismatch, instead of restarting, the algorithm jumps back only to the last valid prefix position. This ensures each character in the text is examined at most once → O(N + M) time, O(M) space.

**Q3: How do you find the Longest Common Prefix among an array of strings?**
A: Sort the array — the common prefix of the whole array equals the common prefix of just the first and last strings (lexicographically). Compare characters of these two strings position by position until they differ. Time: O(N log N) for sorting + O(M) for comparison where M is the shortest string length.

**Q4: What are common approaches to check if two strings are anagrams?**
A:
1. **Sort both strings** and compare — O(N log N).
2. **Frequency count**: count characters in one string, subtract for the other, check all counts are zero — O(N) time, O(1) space (fixed alphabet size 26).
3. **HashMap**: generalized approach for Unicode — O(N) time, O(Σ) space.

**Q5: How do you handle Unicode and multi-byte characters in string problems?**
A: JavaScript strings use UTF-16 encoding. Characters outside the Basic Multilingual Plane (emoji, rare CJK) are represented as **surrogate pairs** (two code units). `str.length` counts code units, not code points. Use `Array.from(str)` or the spread operator `[...str]` to correctly iterate over code points. For interviews, clarify whether input is ASCII only or full Unicode.

---

## Senior Level

**Q1: Compare the time complexity of Rabin-Karp vs KMP for pattern matching.**
A: Both achieve O(N + M) average case. **KMP** is deterministic — O(N + M) worst case with no hash collisions. **Rabin-Karp** uses a rolling hash (O(1) window update) and is O(N + M) average but degrades to O(N × M) worst case if hash collisions are frequent (solved with double hashing). Rabin-Karp excels at **multi-pattern search** — hash the pattern once and scan for any matching hash, then verify. KMP is preferred for single-pattern guaranteed performance.

**Q2: How would you design an autocomplete system at scale?**
A: Use a **Trie** as the core data structure — O(L) insert and prefix search where L is word length. For ranking, store the top-K most frequent completions at each Trie node (cached). For large scale: shard the Trie by prefix, cache hot prefixes in Redis, and use a ranking service combining frequency + recency + personalization signals. Full-text search engines like Elasticsearch use inverted indexes with n-gram tokenization for fuzzier autocomplete.

**Q3: What is the Z-algorithm and how does it compare to KMP?**
A: The Z-algorithm computes a Z-array where `Z[i]` is the length of the longest substring starting at `i` that matches a prefix of the string. Concatenate `pattern + '$' + text`, then scan the Z-array — positions where `Z[i] >= len(pattern)` are match locations. Both are O(N + M) but Z-algorithm is arguably simpler to implement correctly. KMP is more common in interviews; Z-algorithm is preferred in competitive programming.
