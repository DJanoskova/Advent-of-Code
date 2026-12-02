import { DATASET } from "./dataset";

const COLOR_PATTERN = "roygbv";
// ensure each letter is located in the looped pattern in the case of r->r, v->v etc.
const LOOPED_PATTERN = `${COLOR_PATTERN}${COLOR_PATTERN}`;

const findNextWaypointIndex = (
  searchedWaypoint: string,
  currentIndex: number,
  searchedPattern: string = LOOPED_PATTERN,
) => {
  for (let i = currentIndex + 1; i < searchedPattern.length; i++) {
    if (searchedPattern[i] === searchedWaypoint) {
      return i;
    }
  }
  return -1;
};

const arrangeWaypoints = (waypoints: string) => {
  const arrayWaypoints = [...waypoints];
  let result = "";
  let furthestLetter = COLOR_PATTERN[0];

  for (let i = 0; i < waypoints.length - 1; i++) {
    const furthestLetterIndex = LOOPED_PATTERN.indexOf(furthestLetter);
    const sortedWaypoints = [...LOOPED_PATTERN]
      .slice(
        furthestLetterIndex + 1,
        furthestLetterIndex + COLOR_PATTERN.length + 1,
      )
      .reverse()
      .join();

    for (let j = 0; j < sortedWaypoints.length; j++) {
      const letter = sortedWaypoints[j];
      const index = arrayWaypoints.indexOf(letter);

      if (index > -1) {
        arrayWaypoints.splice(index, 1);
        result += letter;
        furthestLetter = letter;

        if (arrayWaypoints.length === 1) {
          result += arrayWaypoints[0];
        }

        break;
      }
    }
  }

  return result;
};

export const getResult = (waypoints: string = DATASET) => {
  let lastWaypoint = "";
  let travelledIndex = 0;

  const arrangedWaypoints = arrangeWaypoints(waypoints);

  for (let i = 0; i < arrangedWaypoints.length; i++) {
    const currentColorIndex = lastWaypoint
      ? LOOPED_PATTERN.indexOf(lastWaypoint)
      : 0;

    const searchedWaypoint = arrangedWaypoints[i];
    const nextIndex = findNextWaypointIndex(
      searchedWaypoint,
      currentColorIndex,
    );

    lastWaypoint = searchedWaypoint;
    const distanceTravelled = nextIndex - currentColorIndex;
    travelledIndex += distanceTravelled;
  }

  return { waypoints: arrangedWaypoints, index: travelledIndex };
};
