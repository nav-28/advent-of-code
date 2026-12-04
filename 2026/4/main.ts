import fs from "node:fs";

function findMinimumInstructions(codes: string[]) {
  let total = 0;
  for (const str of codes) {
    total += findMinOfString(str);
  }

  return total;
}

function findMinOfString(str: string): number {
  /*
--------------
rgbrgbrgbr // 3 cause rgb
?rv        // 2 cause vr 
o??v???y   // 5 cause ovyvo
??bg?v??   // 4 cause bvbg
??b?????   // 1 cause bbbbb
???        // 1
--------------
Idea:
A pattern of length k will keep repearting so at postion i each character should be the same
So for postion[i % k] should always be the same char
So lets start with pattern of length 1 up till n and keep checking if that position index
is satisfied

For example: ??bg?v??

Let's try a pattern of length 3.
Position Character Position % 3
0        ?           0
1        ?           1
2        b           2
3        g           0
4        ?           1
5        v           2
6        ?           0
7        ?           1
 */

  const n = str.length;

  for (let k = 1; k <= n; k++) {
    const pattern = new Map<number, string>();
    let valid = true;

    for (let i = 0; i < n; i++) {
      const char = str[i];

      if (char === "?") continue;

      const remainder = i % k;

      if (pattern.has(remainder) && pattern.get(remainder) !== char) {
        valid = false;
        break;
      }
      pattern.set(remainder, char);
    }

    if (valid) {
      return k;
    }
  }

  return 1;
}

try {
  //const data = fs.readFileSync("input/4.txt", "utf-8").trim().split("\n");

  const data = fs
    .readFileSync("input/4.txt", "utf-8")
    .trim()
    .replaceAll("\n", "");
  console.log(findMinOfString(data));
} catch (e) {
  console.error(e);
}
