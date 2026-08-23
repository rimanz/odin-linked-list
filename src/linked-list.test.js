import { describe, expect, test } from "@jest/globals";
import LinkedList from "./linked-list.js";

const list = new LinkedList();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

describe("LinkedList", () => {
  test('list.toString()) should return "( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null"', () => {
    const output = list.toString();
    const expected =
      "( dog ) -> ( cat ) -> ( parrot ) -> ( hamster ) -> ( snake ) -> ( turtle ) -> null";

    expect(output).toBe(expected);
  });
});
