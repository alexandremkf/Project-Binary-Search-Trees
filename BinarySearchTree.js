// === Binary Search Tree Implementation (EXACTLY as The Odin Project requires) ===
// No extras, no helpers, no extras beyond the assignment.

// Node class
class Node {
  constructor(data) {
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

// Tree class
class Tree {
  constructor(array) {
    this.root = this.buildTree(array);
  }

  // Build balanced BST
  buildTree(array) {
    const cleanArray = [...new Set(array)].sort((a, b) => a - b);
    return this.#buildRecursive(cleanArray, 0, cleanArray.length - 1);
  }

  #buildRecursive(arr, start, end) {
    if (start > end) return null;

    const mid = Math.floor((start + end) / 2);
    const node = new Node(arr[mid]);

    node.left = this.#buildRecursive(arr, start, mid - 1);
    node.right = this.#buildRecursive(arr, mid + 1, end);

    return node;
  }

  // Insert value
  insert(value, node = this.root) {
    if (node === null) return new Node(value);

    if (value < node.data) {
      node.left = this.insert(value, node.left);
    } else if (value > node.data) {
      node.right = this.insert(value, node.right);
    }

    return node;
  }

  // Delete value
  deleteItem(value, node = this.root) {
    if (node === null) return null;

    if (value < node.data) {
      node.left = this.deleteItem(value, node.left);
    } else if (value > node.data) {
      node.right = this.deleteItem(value, node.right);
    } else {
      if (!node.left) return node.right;
      if (!node.right) return node.left;

      let successor = node.right;
      while (successor.left) successor = successor.left;

      node.data = successor.data;
      node.right = this.deleteItem(successor.data, node.right);
    }

    return node;
  }

  // Find value
  find(value, node = this.root) {
    if (node === null) return null;
    if (node.data === value) return node;
    return value < node.data
      ? this.find(value, node.left)
      : this.find(value, node.right);
  }

  // Level Order
  levelOrderForEach(callback) {
    if (!callback) throw new Error("Callback required");

    const queue = [this.root];

    while (queue.length) {
      const node = queue.shift();
      callback(node);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }

  // In Order
  inOrderForEach(callback, node = this.root) {
    if (!callback) throw new Error("Callback required");
    if (node === null) return;
    this.inOrderForEach(callback, node.left);
    callback(node);
    this.inOrderForEach(callback, node.right);
  }

  // Pre Order
  preOrderForEach(callback, node = this.root) {
    if (!callback) throw new Error("Callback required");
    if (node === null) return;
    callback(node);
    this.preOrderForEach(callback, node.left);
    this.preOrderForEach(callback, node.right);
  }

  // Post Order
  postOrderForEach(callback, node = this.root) {
    if (!callback) throw new Error("Callback required");
    if (node === null) return;
    this.postOrderForEach(callback, node.left);
    this.postOrderForEach(callback, node.right);
    callback(node);
  }

  // Height
  height(value) {
    const node = this.find(value);
    if (!node) return null;
    return this.#heightRecursive(node);
  }

  #heightRecursive(node) {
    if (node === null) return -1;
    return (
      1 + Math.max(
        this.#heightRecursive(node.left),
        this.#heightRecursive(node.right)
      )
    );
  }

  // Depth
  depth(value) {
    return this.#depthRecursive(value, this.root, 0);
  }

  #depthRecursive(value, node, depth) {
    if (node === null) return null;
    if (node.data === value) return depth;
    return value < node.data
      ? this.#depthRecursive(value, node.left, depth + 1)
      : this.#depthRecursive(value, node.right, depth + 1);
  }

  // Check Balance
  isBalanced(node = this.root) {
    if (node === null) return true;

    const leftHeight = this.#heightRecursive(node.left);
    const rightHeight = this.#heightRecursive(node.right);

    if (Math.abs(leftHeight - rightHeight) > 1) return false;

    return this.isBalanced(node.left) && this.isBalanced(node.right);
  }

  // Rebalance
  rebalance() {
    const values = [];
    this.inOrderForEach((node) => values.push(node.data));
    this.root = this.buildTree(values);
  }
}

// Pretty Print (from the assignment)
const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null) return;
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  }
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
  }
};

// === Driver Script ===
function randomArray() {
  return Array.from({ length: 15 }, () => Math.floor(Math.random() * 100));
}

const tree = new Tree(randomArray());
console.log("Balanced?", tree.isBalanced());

console.log("Level Order:");
tree.levelOrderForEach((n) => console.log(n.data));

console.log("Pre Order:");
tree.preOrderForEach((n) => console.log(n.data));

console.log("Post Order:");
tree.postOrderForEach((n) => console.log(n.data));

console.log("In Order:");
tree.inOrderForEach((n) => console.log(n.data));

// Unbalance
for (let i = 0; i < 5; i++) tree.insert(200 + i);
console.log("Balanced?", tree.isBalanced());

// Rebalance
tree.rebalance();
console.log("Balanced?", tree.isBalanced());

console.log("Level Order:");
tree.levelOrderForEach((n) => console.log(n.data));

console.log("Pre Order:");
tree.preOrderForEach((n) => console.log(n.data));

console.log("Post Order:");
tree.postOrderForEach((n) => console.log(n.data));

console.log("In Order:");
tree.inOrderForEach((n) => console.log(n.data));