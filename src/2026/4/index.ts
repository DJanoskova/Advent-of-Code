import { DATASET } from "./dataset";

const QUESTIONABLE_COLOR = "?";

const canFoldRow = (row: string, instructions: number) => {
  const noOfRows = Math.ceil(row.length / instructions);

  for (let j = 0; j < instructions; j++) {
    let firstCharacter = row[j];

    for (let i = 0; i < noOfRows; i++) {
      const checkedCharacter = row[i * instructions + j];

      if (checkedCharacter === undefined) {
        return true;
      }

      if (firstCharacter === QUESTIONABLE_COLOR) {
        firstCharacter = checkedCharacter;
      } else {
        if (checkedCharacter === QUESTIONABLE_COLOR) {
          continue;
        }
        if (checkedCharacter !== firstCharacter) {
          return false;
        }
      }
    }
  }

  return true;
};

export const getResult = (input: string = DATASET) => {
  const formattedInput = input.replaceAll("\n", "");

  let totalInstructions = 1;

  for (
    totalInstructions;
    totalInstructions <= formattedInput.length;
    totalInstructions++
  ) {
    if (canFoldRow(formattedInput, totalInstructions)) {
      break;
    }
  }

  return totalInstructions;
};
