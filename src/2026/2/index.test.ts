import { describe, expect, test } from "vitest";
import { getResult } from ".";

describe("getResult", () => {
  test(`obbvb`, () => {
    const result = getResult(`obbvb`);
    expect(result).toEqual(16);
  });

  test(`roygbv`, () => {
    const result = getResult(`roygbv`);
    expect(result).toEqual(11);
  });

  test(`vbgyor`, () => {
    const result = getResult(`vbgyor`);
    expect(result).toEqual(30);
  });

  test(`vvvvvv`, () => {
    const result = getResult(`vvvvvv`);
    expect(result).toEqual(35);
  });

  //   test(`dataset`, () => {
  //     const result = getResult();
  //     expect(result).toEqual(0);
  //   });
});
