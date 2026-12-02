import { DATASET } from "./dataset";

const COLOR_PATTERN = "roygbv";
// ensure each letter is located in the looped pattern in the case of r->r, v->v etc.
const LOOPED_PATTERN = `${COLOR_PATTERN}${COLOR_PATTERN}`;

const findNextWaypointIndex = (
  searchedWaypoint: string,
  currentIndex: number,
) => {
  for (let i = currentIndex + 1; i < LOOPED_PATTERN.length; i++) {
    if (LOOPED_PATTERN[i] === searchedWaypoint) {
      return i;
    }
  }
  return 0;
};

export const getResult = (waypoints: string = DATASET) => {
  let lastWaypoint = "";
  let travelledIndex = 0;

  for (let i = 0; i < waypoints.length; i++) {
    const currentColorIndex = lastWaypoint
      ? LOOPED_PATTERN.indexOf(lastWaypoint)
      : 0;

    const searchedWaypoint = waypoints[i];
    const nextIndex = findNextWaypointIndex(
      searchedWaypoint,
      currentColorIndex,
    );

    lastWaypoint = searchedWaypoint;
    const distanceTravelled = nextIndex - currentColorIndex;
    travelledIndex += distanceTravelled;
  }

  return travelledIndex;
};
