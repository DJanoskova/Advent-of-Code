import { DATASET } from "./dataset";

const QUESTIONABLE_COLOR = "?";

const getRowCharacters = (row: string) => {
  const sanitized = row.replaceAll(QUESTIONABLE_COLOR, "");
  const characters = [...new Set(sanitized.split(""))];
  return characters;
};

const getIsValidWordPattern = (word: string, pattern: string) => {
  for (let i = 0; i < word.length; i++) {
    const patternPosition = i % pattern.length;

    if (
      word[i] !== pattern[patternPosition] &&
      word[i] !== QUESTIONABLE_COLOR
    ) {
      return false;
    }
  }

  return true;
};

export const getResult = (input: string = DATASET) => {
  const rows = input.split("\n");

  let totalInstructions = 0;

  rows.forEach((row) => {
    const characters = getRowCharacters(row);

    // cases like ???? or y??? only need 1 instruction
    if (characters.length < 2) {
      totalInstructions++;
      return;
    }

    const maxFontMapSize = Number(
      row
        .split("")
        .map(() => `${row.length}`)
        .join(""),
    );

    for (let i = 12; i < maxFontMapSize; i++) {
      const patternIndexes = String(i).split("");

      const hasInvalidIndexes = patternIndexes.some((index) => {
        const numberedIndex = Number(index);
        if (numberedIndex > characters.length) {
          return true;
        }
        if (numberedIndex === 0) {
          return true;
        }
        return false;
      });

      if (hasInvalidIndexes) {
        continue;
      }

      let pattern = "";

      for (let x = 0; x < patternIndexes.length; x++) {
        const index = patternIndexes[x];
        const character = characters[Number(index) - 1];
        if (character === undefined) {
          break;
        }

        pattern += character;
      }

      if (getIsValidWordPattern(row, pattern)) {
        console.log("Valid pattern", pattern);
        totalInstructions += pattern.length;
        break;
      }
    }
  });

  return totalInstructions;
};
