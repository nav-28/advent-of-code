import fs from "node:fs";

type Instruction = Between | From | Exact;
type Point = { x: number; y: number };
type Between = { type: "between"; A: string; B: string };
type From = { type: "from"; A: string; point: Point };
type Exact = { type: "exact"; point: Point };

function createMap(data: string[]) {
  let map: Map<string, Instruction> = new Map();
  for (const line of data) {
    const point = line.split(" ");
    if (map.has(point[0])) {
      console.log("already set for ", point[0]);
    }

    if (line.includes("between")) {
      const A = point[3];
      const B = point[5];

      if (A === "" && B === "") {
        console.log("empty between");
      }

      map.set(point[0].toLowerCase(), { type: "between", A: A, B: B });
    } else if (line.includes("from")) {
      const p = point[2];
      const A = point[4];
      const P = p.split(",");
      if (P.length !== 2) {
        console.log("from point is not 2");
      }

      map.set(point[0].toLowerCase(), {
        type: "from",
        A: A,
        point: { x: Number(P[0]), y: Number(P[1]) },
      });
    } else {
      const p = point[3];
      const P = p.split(",");

      if (P.length !== 2) {
        console.log("exact not 2 points");
      }

      map.set(point[0].toLowerCase(), {
        type: "exact",
        point: { x: Number(P[0]), y: Number(P[1]) },
      });
    }
  }
  return map;
}

type LastInstruction = {
  id: string;
  instruction: Instruction;
};

function evaluatePoint(map: Map<string, Instruction>, point: string): Point {
  let p = map.get(point.toLowerCase());

  if (!p) {
    throw new Error(`Point ${point} not found`);
  }

  const current = {
    id: point.toLowerCase(),
    instruction: p,
  };

  switch (p.type) {
    case "exact":
      return p.point;

    case "from": {
      const A = evaluatePoint(map, p.A);

      return {
        x: A.x + p.point.x,
        y: A.y + p.point.y,
      };
    }

    case "between": {
      const A = evaluatePoint(map, p.A);
      const B = evaluatePoint(map, p.B);

      return {
        x: Math.round((A.x + B.x) / 2),
        y: Math.round((A.y + B.y) / 2),
      };
    }
  }
}
try {
  const data = fs.readFileSync("input/7.txt", "utf-8").trim().split("\n");
  const map = createMap(data);

  const point = evaluatePoint(map, "SHOVEL");
  console.log(point);
} catch (e) {
  console.error(e);
}
