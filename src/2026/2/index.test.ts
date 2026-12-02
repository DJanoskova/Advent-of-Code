import { describe, expect, test } from "vitest";
import { getResult } from ".";

describe("getResult", () => {
  test(`rybryb`, () => {
    const result = getResult(`rybryb`);
    expect(result.index).toEqual(32);
    expect(result.waypoints).toEqual("rrbbyy");
  });

  test(`vrvbvg`, () => {
    const result = getResult(`vrvbvg`);
    // expect(result.index).toEqual(33);
    expect(result.waypoints).toEqual("rvvvbg");
  });

  test(`groovyyoyo`, () => {
    const result = getResult(`groovyyoyo`);
    expect(result.index).toEqual(55);
  });

  test(`roygbvroygbvroygbv`, () => {
    const result = getResult(`roygbvroygbvroygbv`);
    expect(result.index).toEqual(103);
  });

  //   test(`dataset`, () => {
  //     const result = getResult();
  //     expect(result.index).toEqual(0);
  //   });
});
