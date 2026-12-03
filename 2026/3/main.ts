import fs from "node:fs";

function getSquares(path: string[]) {
  // its a square
  const n = path.length;

  let totalSquares = 0;

  for (let i = 0; i < n; i++) {
    // only go till the second last point
    for (let j = 0; j < n - 1; j++) {
      if (path[i][j] === "#") {
        for (let k = j + 1; k < n; k++) {
          if (path[i][k] === "#") {
            // get distance
            const distance = k - j;

            if (i + distance >= n || j + distance >= n) {
              continue;
            }

            // check if other 2 squares exist
            const bottomLeft = path[i + distance][j];
            const bottomRight = path[i + distance][j + distance];

            if (bottomLeft === "#" && bottomRight === "#") {
              totalSquares += 1;
            }
          }
        }
      }
    }
  }

  return totalSquares;
}

function getRotatedSquares(path: string[]) {
  const n = path.length;
  const seen = new Set<string>();
  const trees: [number, number][] = [];
  let totalSquares = 0;

  const isInBounds = (point: number[]) => {
    if (point[0] < 0 || point[0] >= n) {
      return false;
    }
    if (point[1] < 0 || point[1] >= n) {
      return false;
    }

    return true;
  };

  const isTree = (point: number[]) => {
    return path[point[0]][point[1]] === "#";
  };

  const checkBounds = (A: number[], B: number[], C: number[], D: number[]) => {
    if (isInBounds(C) && isInBounds(D) && isTree(C) && isTree(D)) {
      const points = [A, B, C, D];

      // sorting by row first then column
      points.sort((a, b) => {
        if (a[0] !== b[0]) {
          return a[0] - b[0];
        }

        return a[1] - b[1];
      });

      const key = points.map((p) => `${p[0]},${p[1]}`).join("|");

      if (!seen.has(key)) {
        seen.add(key);
        totalSquares++;
      }
    }
  };

  // get all tree position
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < path[i].length; j++) {
      if (path[i][j] === "#") {
        trees.push([i, j]);
      }
    }
  }

  // go over all pairs of trees
  for (let i = 0; i < trees.length; i++) {
    for (let j = i + 1; j < trees.length; j++) {
      const A = trees[i];
      const B = trees[j];
      const vector = [B[0] - A[0], B[1] - A[1]];
      let r90 = [-vector[1], vector[0]];

      let C = [A[0] + r90[0], A[1] + r90[1]];
      let D = [B[0] + r90[0], B[1] + r90[1]];

      checkBounds(A, B, C, D);
      r90 = [vector[1], -vector[0]];
      C = [A[0] + r90[0], A[1] + r90[1]];
      D = [B[0] + r90[0], B[1] + r90[1]];

      checkBounds(A, B, C, D);
    }
  }

  return totalSquares;
}

try {
  const data = fs.readFileSync("input/31.txt", "utf-8").trim().split("\n");

  console.log(getSquares(data));
  console.log(getRotatedSquares(data));
} catch (e) {
  console.log(e);
}
