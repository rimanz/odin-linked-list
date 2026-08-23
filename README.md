# Odin Linked List

An implementation of a singly linked list created as an exercise for [The Odin Project](https://www.theodinproject.com/lessons/javascript-linked-lists).

## Overview

This repository contains a small, focused implementation of a `LinkedList` class (ES module) and a lightweight test setup using Jest. It's intended for learning data structures and practicing JavaScript.

## Prerequisites

- Node.js (v14+ recommended)
- npm (bundled with Node.js)

## Quick Start

1. Clone the repo:

```bash
git clone https://github.com/rimanz/odin-linked-list.git
cd odin-linked-list
```

2. Install dependencies:

```bash
npm install
```

3. Run the test suite:

```bash
npm test
```

Run tests in watch mode:

```bash
npm test -- --watch
```

Run Jest with coverage:

```bash
npm test -- --coverage
```

## Project Structure

```
babel.config.js
main.js
package.json
src/
	linked-list.js
	linked-list.test.js
```

## Usage

Import the `LinkedList` class and use its methods:

```js
import LinkedList from "./src/linked-list.js";

const list = new LinkedList();
list.append(1);
list.append(2);
list.prepend(0);
console.log(list.size()); // 3
console.log(list.toString()); // ( 0 ) -> ( 1 ) -> ( 2 ) -> null

console.log(list.at(1).value); // 1
console.log(list.contains(2)); // true
console.log(list.findIndex(2)); // 2

list.pop(); // removes head (0)
console.log(list.toString()); // ( 1 ) -> ( 2 ) -> null

// insertAt and removeAt are supported as well
// list.insertAt(1, 'a', 'b');
// list.removeAt(2);
```

Note: `linked-list.js` is exported as an ES module (`export default class LinkedList`).

## API

- `new LinkedList()` — create an empty list
- `head()` — returns the head node (or `undefined` if empty)
- `tail()` — returns the tail node (or `undefined` if empty)
- `append(value)` — add a value to the end
- `prepend(value)` — add a value to the start
- `size()` — returns the number of nodes
- `at(index)` — returns the node at `index` (0-based)
- `pop()` — remove and return the head node
- `contains(value)` — returns `true` if a node with `value` exists
- `findIndex(value)` — returns the index of the node with `value` or `-1`
- `toString()` — returns a string representation like `( 1 ) -> ( 2 ) -> null`
- `insertAt(index, ...values)` — insert one or more values starting at `index`
- `removeAt(index)` — remove and return the node at `index`

## Tests

Tests are run with Jest. See the `test` script in `package.json`.

```bash
npm test
```

## Contributing

Contributions and improvements are welcome. Open an issue or submit a pull request with a clear description and tests for new behavior.

## License

ISC

## Author

Riman Das
