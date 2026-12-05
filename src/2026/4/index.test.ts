import { describe, expect, test } from "vitest";
import { getResult } from ".";

describe("getResult", () => {
  test(`1`, () => {
    const result = getResult(`rgbrgbrgbr`);
    expect(result).toEqual(3);
  });

  test(`2`, () => {
    const result = getResult(`?rv`);
    expect(result).toEqual(2);
  });

  test(`3`, () => {
    const result = getResult(`o??v???y`);
    expect(result).toEqual(5);
  });

  test(`4`, () => {
    const result = getResult(`??bg?v??`);
    expect(result).toEqual(4);
  });

  test(`5`, () => {
    const result = getResult(`??b?????`);
    expect(result).toEqual(1);
  });

  test(`6`, () => {
    const result = getResult(`???`);
    expect(result).toEqual(1);
  });

  test(`7`, () => {
    const result = getResult(
      `rro???g?g?????r???????g???yy?v?o???vb?g???y??v?or????r?o????????r??v?r`,
    );
    expect(result).toEqual(16);
  });

  // test(`dataset`, () => {
  //   const result = getResult();
  //   expect(result).toEqual(0);
  // });
});
