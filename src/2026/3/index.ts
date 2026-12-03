import { DATASET } from "./dataset";

const TREE_CHARACTER = "#";

const hasTreesInSquare = (
  [x1, y1]: number[],
  [x2, y2]: number[],
  { distanceX, distanceY }: { distanceX: number; distanceY: number },
  input: string[],
) => {
  const bottomLeft = input[y1 + distanceX]?.[x1 - distanceY];
  const bottomRight = input[y2 + distanceX]?.[x2 - distanceY];

  return bottomLeft === TREE_CHARACTER && bottomRight === TREE_CHARACTER;
};

export const getResult = (input: string = DATASET) => {
  const formattedInput = input.split("\n");

  let treesCount = 0;

  for (let y1 = 0; y1 < formattedInput.length - 1; y1++) {
    for (let x1 = 0; x1 < formattedInput[y1].length - 1; x1++) {
      for (let y2 = y1; y2 < formattedInput.length; y2++) {
        for (let x2 = x1 + 1; x2 < formattedInput[y2].length; x2++) {
          if (x1 === x2 && y1 === y2) {
            continue;
          }

          const char1 = formattedInput[y1][x1];
          const char2 = formattedInput[y2][x2];

          if (char1 !== TREE_CHARACTER || char2 !== TREE_CHARACTER) {
            continue;
          }

          const distanceX = x2 - x1;
          const distanceY = y2 - y1;

          if (
            hasTreesInSquare(
              [x1, y1],
              [x2, y2],
              { distanceX, distanceY },
              formattedInput,
            )
          ) {
            treesCount++;
          }
        }
      }
    }
  }

  return treesCount;
};
