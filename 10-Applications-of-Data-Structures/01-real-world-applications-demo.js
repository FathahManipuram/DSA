/**
 * Topic 10: Practical Real-World Applications of Arrays, LinkedLists, Strings & Recursion
 */

class HistoryNode {
  constructor(url) {
    this.url = url;
    this.prev = null;
    this.next = null;
  }
}

class BrowserHistory {
  constructor(homepage) {
    this.current = new HistoryNode(homepage);
  }

  visit(url) {
    const newNode = new HistoryNode(url);
    this.current.next = newNode;
    newNode.prev = this.current;
    this.current = newNode;
    console.log(`Visited: ${url}`);
  }

  back() {
    if (this.current.prev) {
      this.current = this.current.prev;
      console.log(`Navigated Back to: ${this.current.url}`);
    } else {
      console.log("Cannot go back. At home page.");
    }
  }

  forward() {
    if (this.current.next) {
      this.current = this.current.next;
      console.log(`Navigated Forward to: ${this.current.url}`);
    } else {
      console.log("Cannot go forward. At newest page.");
    }
  }
}

const fileSystem = {
  name: "root",
  type: "folder",
  children: [
    { name: "index.html", type: "file" },
    {
      name: "src",
      type: "folder",
      children: [
        { name: "app.js", type: "file" },
        { name: "style.css", type: "file" }
      ]
    }
  ]
};

function printDirectoryTree(node, indent = "") {
  console.log(`${indent}${node.type === "folder" ? "📁" : "📄"} ${node.name}`);
  if (node.type === "folder" && node.children) {
    for (let child of node.children) {
      printDirectoryTree(child, indent + "  ");
    }
  }
}

class InvertedIndexSearchEngine {
  constructor() {
    this.index = new Map();
  }

  addDocument(id, text) {
    const words = text.toLowerCase().split(/\W+/);
    for (let word of words) {
      if (word.length === 0) continue;
      if (!this.index.has(word)) {
        this.index.set(word, new Set());
      }
      this.index.get(word).add(id);
    }
  }

  search(query) {
    const word = query.toLowerCase();
    return this.index.has(word) ? Array.from(this.index.get(word)) : [];
  }
}

console.log("=== Real-World Application 1: Browser History ===");
const browser = new BrowserHistory("google.com");
browser.visit("github.com");
browser.visit("leetcode.com");
browser.back();
browser.back();
browser.forward();

console.log("\n=== Real-World Application 2: Directory Tree Traversal ===");
printDirectoryTree(fileSystem);

console.log("\n=== Real-World Application 3: Search Engine Inverted Index ===");
const searchEngine = new InvertedIndexSearchEngine();
searchEngine.addDocument("doc1", "Data structures and algorithms in JavaScript");
searchEngine.addDocument("doc2", "Learn JavaScript recursion and binary search");
console.log("Search for 'javascript':", searchEngine.search("javascript"));
console.log("Search for 'binary':", searchEngine.search("binary"));
