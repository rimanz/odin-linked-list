import { describe, expect, test } from "@jest/globals";
import LinkedList from "./linked-list.js";

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");
list.prepend("bear");
list.pop();
list.insertAt(6, "tiger", "lion");
list.removeAt(6);

describe("LinkedList", () => {
  test('class "LinkedList" should exist', () => {
    expect(LinkedList).toBeDefined();
  });

  test('list.head().value should return "dog"', () => {
    const output = list.head().value;
    const expected = "dog";

    expect(output).toBe(expected);
  });

  test('list.tail().value should return "turtle"', () => {
    const output = list.tail().value;
    const expected = "turtle";

    expect(output).toBe(expected);
  });

  test('list.removeAt(6).values should return "lion"', () => {
    const output = list.removeAt(6).value;
    const expected = "lion";

    expect(output).toBe(expected);
  });

  test("list.size() should return 6", () => {
    const output = list.size();
    const expected = 6;

    expect(output).toBe(expected);
  });

  test('list.toString()) should return "( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null"', () => {
    const output = list.toString();
    const expected =
      "( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null";

    expect(output).toBe(expected);
  });
});
