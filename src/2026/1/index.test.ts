import { expect, test } from "vitest";
import { getResult } from ".";

test("getResult", () => {
  const result = getResult(`57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`);
  expect(result).toEqual(186276);
});
