export default class LinkedList {
  constructor() {
    this.headNode = null;
    this.tailNode = null;
    this.itemCount = 0;
  }

  head() {
    if (this.headNode) return this.headNode;
  }

  tail() {
    if (this.tailNode) return this.tailNode;
  }

  append(value) {
    const currentTail = this.tail();
    const newTail = new Node(value);

    if (currentTail) {
      currentTail.next = newTail;
      this.tailNode = newTail;
    } else {
      // In case the list was empty
      this.headNode = newTail;
      this.tailNode = newTail;
    }

    this.itemCount++;
  }

  prepend(value) {
    const currentHead = this.headNode;
    const newHead = new Node(value);

    this.headNode = newHead;
    this.headNode.next = currentHead;
    this.itemCount++;
  }

  size() {
    return this.itemCount;
  }

  at(index) {
    let currentNode = this.headNode;

    while (index > 0) {
      currentNode = currentNode.next;
      index--;
    }

    return currentNode ? currentNode : undefined;
  }

  pop() {
    let deletedNode;

    if (this.headNode) {
      deletedNode = this.headNode;
      this.headNode = deletedNode.next;
      this.itemCount--;
    }

    return deletedNode;
  }

  contains(value) {
    let currentNode = this.headNode;

    while (currentNode) {
      if (currentNode.value === value) return true;
      currentNode = currentNode.next;
    }

    return false;
  }

  findIndex(value) {
    let currentNode = this.headNode;
    if (currentNode) {
      let index = 0;

      while (currentNode) {
        if (currentNode.value === value) return index;
        currentNode = currentNode.next;
        index++;
      }
    }

    return -1;
  }

  toString() {
    const values = [];
    let currentNode = this.headNode;
    if (!currentNode) return "";

    while (currentNode) {
      values.push(`( ${currentNode.value} )`);
      currentNode = currentNode.next;
    }

    // Include the last null pointer
    if (currentNode === null) values.push("null");

    return values.join(" -> ");
  }

  insertAt(index, ...values) {
    if (index < 0 || index > this.size()) {
      throw new RangeError("your index is out of range!");
    } else if (index === 0) {
      values.toReversed().forEach((v) => this.prepend(v));
    } else if (index === this.size) {
      values.toReversed().forEach((v) => this.append(v));
    } else {
      let prevNode = this.at(index - 1);
      const nextNode = prevNode.next;

      values.forEach((value) => {
        const newNode = new Node(value);
        prevNode.next = newNode;
        prevNode = newNode;
        this.itemCount++;
      });

      prevNode.next = nextNode;
    }
  }

  removeAt(index) {
    if (index < 0 || index >= this.size()) {
      throw new RangeError("your index is out of range!");
    } else if (index === 0) {
      return this.pop();
    } else {
      const previousNode = this.at(index - 1);
      const deletedNode = this.at(index);

      previousNode.next = deletedNode.next;
      this.itemCount--;
      return deletedNode;
    }
  }
}

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}
