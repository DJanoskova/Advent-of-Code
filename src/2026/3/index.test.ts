import { describe, expect, test } from "vitest";
import { getResult } from ".";

describe("getResult", () => {
  test(`1`, () => {
    const result = getResult(`#...#
.....
.....
.....
#...#`);
    expect(result).toEqual(1);
  });

  test(`2`, () => {
    const result = getResult(`.#..#
.....
.....
.#..#
.....`);
    expect(result).toEqual(1);
  });

  test(`3`, () => {
    const result = getResult(`.....
.....
.##..
.##..
.....`);
    expect(result).toEqual(1);
  });

  test(`4`, () => {
    const result = getResult(`#.###
.##.#
##.##
.#.#.
.##.#`);
    expect(result).toEqual(1);
  });

  test(`5`, () => {
    const result = getResult(`#..#
.##.
.##.
#..#`);
    expect(result).toEqual(2);
  });

  test(`6`, () => {
    const result = getResult(`#...#
.....
..#.#
.....
#.#.#`);
    expect(result).toEqual(2);
  });

  test(`7`, () => {
    const result = getResult(`#...#..
.......
..#...#
.......
#...#..
.......
..#...#`);
    expect(result).toEqual(2);
  });

  test(`8`, () => {
    const result = getResult(`.##..
.##.#
.....
#.##.
..##.`);
    expect(result).toEqual(2);
  });

  test(`9`, () => {
    const result = getResult(`#.#.#
.....
#.#.#
.....
#.#.#`);
    expect(result).toEqual(5);
  });

  test(`10`, () => {
    const result = getResult(`#####
#####
#####
#####
#####`);
    expect(result).toEqual(30);
  });

  // test(`dataset`, () => {
  //   const result = getResult();
  //   expect(result).toEqual(0);
  // });
});
