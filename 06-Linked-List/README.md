# Topic 6: Linked List Data Structure

## 1. Overview
A Linked List is a linear data structure where elements (Nodes) are not stored in contiguous memory locations. Each node contains data and pointer(s) to neighboring node(s).

## 2. Linked List Types
1. **Singly Linked List**: Nodes store `data` and `next` pointer.
2. **Doubly Linked List**: Nodes store `data`, `prev`, and `next` pointers.
3. **Circular Linked List**: Last node points back to the head node.

## 3. Time Complexities
| Operation | Head | Tail | Search | Insert / Delete at Index |
|-----------|------|------|--------|--------------------------|
| **Singly** | $O(1)$ | $O(N)$ (or $O(1)$ with tail pointer) | $O(N)$ | $O(N)$ |
| **Doubly** | $O(1)$ | $O(1)$ | $O(N)$ | $O(N)$ |

## 4. File Inventory
- `01-singly-linked-list.js`: Node, SinglyLinkedList (append, prepend, insertAt, deleteAt, search, array conversions).
- `02-doubly-linked-list.js`: Node, DoublyLinkedList (insert beginning/end, delete, forward/backward traversal).
- `03-circular-linked-list.js`: Node, CircularLinkedList (append, circular array traversal).
- `04-linked-list-algorithms.js`: Reverse (iterative & recursive), Find Middle (fast/slow pointers), Detect Cycle (Floyd's algorithm).
