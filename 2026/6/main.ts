import fs from "node:fs";

class Node {
  value: number;
  adjacents: Node[];

  constructor(value: number) {
    this.value = value;
    this.adjacents = []; // adjacency list
  }

  addAdjacent(node: Node) {
    this.adjacents.push(node);
  }

  removeAdjacent(node: Node) {
    const index = this.adjacents.indexOf(node);
    if (index > -1) {
      this.adjacents.splice(index, 1);
      return node;
    }
  }

  getAdjacents() {
    return this.adjacents;
  }

  isAdjacent(node: Node) {
    return this.adjacents.indexOf(node) > -1;
  }
}

class Graph {
  nodes: Map<number, Node>;
  constructor() {
    this.nodes = new Map<number, Node>();
  }

  addVertex(value: number): Node {
    if (this.nodes.has(value)) {
      return this.nodes.get(value)!;
    } else {
      const vertex = new Node(value);
      this.nodes.set(value, vertex);
      return vertex;
    }
  }

  addEdge(source: number, destination: number) {
    const sourceNode = this.addVertex(source);
    const destinationNode = this.addVertex(destination);

    if (!sourceNode.isAdjacent(destinationNode)) {
      sourceNode.addAdjacent(destinationNode);
      destinationNode.addAdjacent(sourceNode);
    }

    return [sourceNode, destinationNode];
  }

  bfs(start: Node): Map<number, number> {
    const distances = new Map<number, number>();
    const queue: Node[] = [start];

    distances.set(start.value, 0);

    let head = 0;

    while (head < queue.length) {
      const current = queue[head++];

      for (const neighbour of current.adjacents) {
        if (!distances.has(neighbour.value)) {
          distances.set(neighbour.value, distances.get(current.value)! + 1);

          queue.push(neighbour);
        }
      }
    }

    return distances;
  }
}

function createGraph(data: string[]) {
  const graph = new Graph();
  for (const row of data) {
    const part = row.split("-");
    const num1 = Number(part[0]);
    const nums = part[1].split(",");
    graph.addVertex(num1);

    for (const num of nums) {
      const n = Number(num);
      graph.addVertex(n);
      graph.addEdge(num1, n);
    }
  }
  return graph;
}

function getCenterNode(graph: Graph) {
  let minDistance = Infinity;
  let centerNode: Node | null = null;

  for (const node of graph.nodes.values()) {
    const distances = graph.bfs(node);

    const maxDistance = Math.max(...distances.values());

    if (maxDistance < minDistance) {
      minDistance = maxDistance;
      centerNode = node;
    }
  }

  console.log(`Center: ${centerNode?.value}, Eccentricity: ${minDistance}`);
}

type Ref = {
  1: { x: number; y: number };
  2: { x: number; y: number };
  3: { x: number; y: number };
};

const referenceCoordinates: Ref = {
  1: { x: 47, y: 30 },
  2: { x: 29, y: 59 },
  3: { x: 56, y: 35 },
};

const ref2: Ref = {
  1: { x: 11, y: 20 },
  2: { x: 10, y: 22 },
  3: { x: 12, y: 20 },
};

function getTargetCoordinates(
  graph: Graph,
  targetId: number,
  referenceCoordinates: Ref,
) {
  const distances1 = graph.bfs(graph.nodes.get(1)!);
  const distances2 = graph.bfs(graph.nodes.get(2)!);
  const distances3 = graph.bfs(graph.nodes.get(3)!);

  const d1 = distances1.get(targetId)!;
  const d2 = distances2.get(targetId)!;
  const d3 = distances3.get(targetId)!;

  const p1 = referenceCoordinates[1];
  const p2 = referenceCoordinates[2];
  const p3 = referenceCoordinates[3];

  const matches = [];

  for (let x = p1.x - d1; x <= p1.x + d1; x++) {
    for (let y = p1.y - d1; y <= p1.y + d1; y++) {
      if (
        Math.abs(x - p1.x) + Math.abs(y - p1.y) === d1 &&
        Math.abs(x - p2.x) + Math.abs(y - p2.y) === d2 &&
        Math.abs(x - p3.x) + Math.abs(y - p3.y) === d3
      ) {
        matches.push({ x, y });
      }
    }
  }

  return matches;
}

try {
  const data = fs.readFileSync("input/6.txt", "utf-8").trim().split("\n");
  const graph = createGraph(data);
  //getCenterNode(graph);
  //
} catch (e) {
  console.error(e);
}
