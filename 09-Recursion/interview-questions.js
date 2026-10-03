// ============================================================
// 09 - Recursion: Interview Questions (Coded Solutions)
// ============================================================

// ─────────────────────────────────────────────────────────────
// Problem 1: Tower of Hanoi
// Difficulty: Easy/Medium
// Time: O(2^N) | Space: O(N) — call stack depth
// ─────────────────────────────────────────────────────────────
function towerOfHanoi(n, source, destination, auxiliary, moves = []) {
  if (n === 0) return moves;
  towerOfHanoi(n - 1, source, auxiliary, destination, moves);
  moves.push(`Move disk ${n} from ${source} to ${destination}`);
  towerOfHanoi(n - 1, auxiliary, destination, source, moves);
  return moves;
}

// ─────────────────────────────────────────────────────────────
// Problem 2: Flood Fill
// Difficulty: Easy
// Time: O(M * N) | Space: O(M * N) — recursion depth
// ─────────────────────────────────────────────────────────────
function floodFill(image, sr, sc, color) {
  const originalColor = image[sr][sc];
  if (originalColor === color) return image; // avoid infinite loop

  function dfs(r, c) {
    if (r < 0 || r >= image.length || c < 0 || c >= image[0].length) return;
    if (image[r][c] !== originalColor) return;
    image[r][c] = color;
    dfs(r + 1, c);
    dfs(r - 1, c);
    dfs(r, c + 1);
    dfs(r, c - 1);
  }

  dfs(sr, sc);
  return image;
}

// ─────────────────────────────────────────────────────────────
// Problem 3: Letter Combinations of a Phone Number
// Difficulty: Medium
// Time: O(4^N * N) | Space: O(N)
// ─────────────────────────────────────────────────────────────
function letterCombinations(digits) {
  if (!digits) return [];
  const phoneMap = {
    '2': 'abc', '3': 'def', '4': 'ghi', '5': 'jkl',
    '6': 'mno', '7': 'pqrs', '8': 'tuv', '9': 'wxyz'
  };
  const result = [];

  function backtrack(index, current) {
    if (index === digits.length) {
      result.push(current);
      return;
    }
    const letters = phoneMap[digits[index]];
    for (const letter of letters) {
      backtrack(index + 1, current + letter);
    }
  }

  backtrack(0, '');
  return result;
}

// ─────────────────────────────────────────────────────────────
// Problem 4: Generate Parentheses
// Difficulty: Medium
// Time: O(4^N / sqrt(N)) — Catalan number | Space: O(N)
// ─────────────────────────────────────────────────────────────
function generateParentheses(n) {
  const result = [];

  function backtrack(current, open, close) {
    if (current.length === 2 * n) {
      result.push(current);
      return;
    }
    if (open < n) backtrack(current + '(', open + 1, close);
    if (close < open) backtrack(current + ')', open, close + 1);
  }

  backtrack('', 0, 0);
  return result;
}

// ─────────────────────────────────────────────────────────────
// Problem 5: Word Search in Grid
// Difficulty: Medium
// Time: O(M * N * 4^L) — L = word length | Space: O(L)
// ─────────────────────────────────────────────────────────────
function exist(board, word) {
  const rows = board.length;
  const cols = board[0].length;

  function dfs(r, c, index) {
    if (index === word.length) return true;
    if (r < 0 || r >= rows || c < 0 || c >= cols) return false;
    if (board[r][c] !== word[index]) return false;

    const temp = board[r][c];
    board[r][c] = '#'; // mark as visited

    const found = dfs(r + 1, c, index + 1) ||
                  dfs(r - 1, c, index + 1) ||
                  dfs(r, c + 1, index + 1) ||
                  dfs(r, c - 1, index + 1);

    board[r][c] = temp; // restore
    return found;
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (dfs(r, c, 0)) return true;
    }
  }
  return false;
}

// ─────────────────────────────────────────────────────────────
// Problem 6: N-Queens (Simplified — count solutions)
// Difficulty: Hard
// Time: O(N!) | Space: O(N)
// ─────────────────────────────────────────────────────────────
function solveNQueens(n) {
  const solutions = [];
  const board = Array.from({ length: n }, () => Array(n).fill('.'));
  const cols = new Set();
  const diag1 = new Set(); // row - col
  const diag2 = new Set(); // row + col

  function backtrack(row) {
    if (row === n) {
      solutions.push(board.map(r => r.join('')));
      return;
    }
    for (let col = 0; col < n; col++) {
      if (cols.has(col) || diag1.has(row - col) || diag2.has(row + col)) continue;
      board[row][col] = 'Q';
      cols.add(col); diag1.add(row - col); diag2.add(row + col);
      backtrack(row + 1);
      board[row][col] = '.';
      cols.delete(col); diag1.delete(row - col); diag2.delete(row + col);
    }
  }

  backtrack(0);
  return solutions;
}

// ─────────────────────────────────────────────────────────────
// Problem 7: Climbing Stairs (Recursion — pure)
// Difficulty: Easy
// Time: O(2^N) | Space: O(N)
// ─────────────────────────────────────────────────────────────
function climbStairsPure(n) {
  if (n <= 1) return 1;
  return climbStairsPure(n - 1) + climbStairsPure(n - 2);
}

// ─────────────────────────────────────────────────────────────
// Problem 8: Climbing Stairs (Memoization / Top-Down DP)
// Difficulty: Easy
// Time: O(N) | Space: O(N)
// ─────────────────────────────────────────────────────────────
function climbStairsMemo(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return 1;
  memo[n] = climbStairsMemo(n - 1, memo) + climbStairsMemo(n - 2, memo);
  return memo[n];
}

// ─────────────────────────────────────────────────────────────
// Problem 9: Power (x^n) — Fast Exponentiation
// Difficulty: Medium
// Time: O(log N) | Space: O(log N)
// ─────────────────────────────────────────────────────────────
function myPow(x, n) {
  if (n === 0) return 1;
  if (n < 0) {
    x = 1 / x;
    n = -n;
  }
  if (n % 2 === 0) {
    const half = myPow(x, n / 2);
    return half * half; // x^n = (x^(n/2))^2
  } else {
    return x * myPow(x, n - 1); // x^n = x * x^(n-1)
  }
}

// ─────────────────────────────────────────────────────────────
// Problem 10: Permutations of an Array
// Difficulty: Medium
// Time: O(N * N!) | Space: O(N)
// ─────────────────────────────────────────────────────────────
function permute(nums) {
  const result = [];

  function backtrack(start) {
    if (start === nums.length) {
      result.push([...nums]);
      return;
    }
    for (let i = start; i < nums.length; i++) {
      [nums[start], nums[i]] = [nums[i], nums[start]]; // swap
      backtrack(start + 1);
      [nums[start], nums[i]] = [nums[i], nums[start]]; // restore
    }
  }

  backtrack(0);
  return result;
}

// ─────────────────────────────────────────────────────────────
// ✅ TEST RUNNER
// ─────────────────────────────────────────────────────────────
console.log("=== Recursion Interview Questions ===\n");

console.log("1. Tower of Hanoi (n=3):");
towerOfHanoi(3, 'A', 'C', 'B').forEach(m => console.log("  ", m));

console.log("\n2. Flood Fill:");
const img = [[1,1,1],[1,1,0],[1,0,1]];
console.log("  Result:", JSON.stringify(floodFill(img, 1, 1, 2)));

console.log("\n3. Letter Combinations ('23'):", letterCombinations('23'));

console.log("\n4. Generate Parentheses (n=3):", generateParentheses(3));

console.log("\n5. Word Search:");
const board = [['A','B','C','E'],['S','F','C','S'],['A','D','E','E']];
console.log("  'ABCCED':", exist(board, 'ABCCED'));
const board2 = [['A','B','C','E'],['S','F','C','S'],['A','D','E','E']];
console.log("  'ABCB':", exist(board2, 'ABCB'));

console.log("\n6. N-Queens (n=4), number of solutions:", solveNQueens(4).length);
console.log("  First solution:", solveNQueens(4)[0]);

console.log("\n7. climbStairs (pure recursion, n=5):", climbStairsPure(5));
console.log("8. climbStairs (memoized, n=10):", climbStairsMemo(10));
console.log("   climbStairs (memoized, n=30):", climbStairsMemo(30));

console.log("\n9. myPow(2, 10):", myPow(2, 10));
console.log("   myPow(2.1, 3):", myPow(2.1, 3).toFixed(4));
console.log("   myPow(2, -2):", myPow(2, -2));

console.log("\n10. permute([1,2,3]):", JSON.stringify(permute([1, 2, 3])));
