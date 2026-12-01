import { DATASET } from "./dataset";

const countIds = (ids: string[]) => {
  const counted = new Map<string, number>();

  ids.forEach((id) => {
    const count = counted.get(id);

    if (!count) {
      counted.set(id, 1);
    } else {
      counted.set(id, count + 1);
    }
  });

  return counted;
};

const COUNT_OF_MULTIPLIED_IDS = 3;

export const getResult = (ids: string = DATASET) => {
  const countedIds = countIds(ids.split("\n"));
  const sortedIds = [...countedIds.entries()].sort((a, b) => a[1] - b[1]);
  const toBeMultipliedIds = sortedIds.slice(0, COUNT_OF_MULTIPLIED_IDS);

  let result = 1;

  toBeMultipliedIds.forEach(([id]) => {
    result *= Number(id);
  });

  return result;
};
