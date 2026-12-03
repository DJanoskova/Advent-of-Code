import { DATASET } from "./dataset";

const TREE_CHARACTER = "#";

const hasTreesInSquare = (
  [x, y]: number[],
  distance: number,
  input: string[],
) => {
  const bottomLeft = input[y + distance]?.[x];
  const bottomRight = input[y + distance]?.[x + distance];

  return bottomLeft === TREE_CHARACTER && bottomRight === TREE_CHARACTER;
};

export const getResult = (input: string = DATASET) => {
  const formattedInput = input.split("\n");

  let treesCount = 0;

  for (let y = 0; y < formattedInput.length; y++) {
    for (let x = 0; x < formattedInput[y].length - 1; x++) {
      if (formattedInput[y][x] !== TREE_CHARACTER) {
        continue;
      }

      for (let x2 = x + 1; x2 < formattedInput[y].length; x2++) {
        console.log("formattedInput[y][x2]", formattedInput[y][x2]);
        if (formattedInput[y][x2] !== TREE_CHARACTER) {
          continue;
        }

        const distance = x2 - x;
        if (hasTreesInSquare([x, y], distance, formattedInput)) {
          treesCount++;
        }
      }
    }
  }

  return treesCount;
};
