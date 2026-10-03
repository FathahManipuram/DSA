# Topic 2: Complexity Analysis

## 1. Overview
Complexity Analysis evaluates the resource consumption of an algorithm relative to the size of its input ($N$).
It measures:
- **Time Complexity**: Amount of time (or operations) taken by an algorithm to execute as input size grows.
- **Space Complexity**: Total amount of memory space required by the algorithm, including input space and auxiliary space.

## 2. Types of Complexity Analysis
- **Best Case** ($\Omega$): Minimum time/space required (optimistic scenario).
- **Average Case** ($\Theta$): Expected time/space over random valid inputs.
- **Worst Case** ($O$): Maximum time/space required (guaranteed upper bound).

## 3. Auxiliary Space vs Total Space
Total Space = Input Space + Auxiliary Space
- **Auxiliary Space**: Temporary or extra memory used by an algorithm during execution (e.g. recursion stack, temp arrays).
- **In-place Algorithms**: Algorithms that require $O(1)$ auxiliary space (e.g. Bubble Sort, In-place Array Reverse).

## 4. File Inventory
- `01-time-complexity-examples.js`: Code examples of O(1), O(log N), O(N), O(N log N), O(N^2), O(2^N) time complexities with step counters.
- `02-space-complexity-examples.js`: Comparison of O(1) auxiliary space vs O(N) space in recursion and array copying.
