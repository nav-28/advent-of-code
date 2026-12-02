import fs from "node:fs";

const WAYPOINTS = "roygbv";

function findDistance(path: string) {
  let waypointIdx = 0;
  let totalCount = 0;
  let iterationCount = 0;

  for (let i = 0; i < path.length; i++) {
    waypointIdx = (waypointIdx + 1) % WAYPOINTS.length;
    iterationCount++;
    while (WAYPOINTS[waypointIdx] !== path[i]) {
      // console.log(`Seaching waypoint: ${WAYPOINTS[waypointIdx]}`);
      waypointIdx = (waypointIdx + 1) % WAYPOINTS.length;
      iterationCount += 1;
    }
    //console.log(`PATH: ${path[i]}, WAYPOINT: ${WAYPOINTS[waypointIdx]}`);
    totalCount += iterationCount;
    iterationCount = 0;
  }

  return totalCount;
}

// rearrage so that max distanace possible is this : rvbgyo

const TEST1 = "roygbv";
const TEST2 = "vbgyor";
const TEST3 = "vvvvvv";

const BESTPATH = "rvbgyo";

function rearragePath(path: string) {
  const map = new Map();
  let result = "";

  for (const char of path) {
    map.set(char, (map.get(char) || 0) + 1);
  }

  for (const char of BESTPATH) {
    result += char.repeat(map.get(char) || 0);
  }

  return result;
}

try {
  const data = fs.readFileSync("2/input.txt", "utf-8").trim();
  const path = rearragePath(data);

  console.log(findDistance(path));
} catch (e) {
  console.error(e);
}
