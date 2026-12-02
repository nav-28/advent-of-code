import fs from "node:fs";

function getMaxNums(input: number[]) {
  const map = new Map<number, number>();

  for (const num of input) {
    map.set(num, (map.get(num) || 0) + 1);
  }

  // Part 1 was desc, Part 2 is asc
  const arr = Array.from(map).sort((a, b) => a[1] - b[1]);

  return [arr[0], arr[1], arr[2]];
}

try {
  const data = fs
    .readFileSync("1/input.txt", "utf-8")
    .trim()
    .split(/\n/)
    .map(Number);
  const top3 = getMaxNums(data);
  console.log(top3);

  const answer = top3[0][0] * top3[1][0] * top3[2][0];
  console.log(answer);
} catch (e) {
  console.error(e);
}
