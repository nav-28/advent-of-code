import fs from "node:fs";

type Button = {
  raw: string;
  apply: (num: number) => number;
};

function parseButton(input: string): Button {
  // Get the [XXX]
  const part = input.slice(1, input.length - 1);

  if (part === "bksp") {
    return {
      raw: input,
      apply: (num) => {
        return Math.floor(num / 10);
      },
    };
  } else if (part === "oct") {
    return {
      raw: input,
      apply: (num) => {
        return Number(num.toString(8));
      },
    };
  } else if (part[0].startsWith("*")) {
    const a = parseInt(part.slice(1));
    return {
      raw: input,
      apply: (num) => {
        return num * a;
      },
    };
  } else if (part[0].startsWith("/")) {
    const a = parseInt(part.slice(1));
    return {
      raw: input,
      apply: (num) => {
        return Math.floor(num / a);
      },
    };
  } else if (part.includes("->")) {
    const [a, b] = part.split("->");

    return {
      raw: input,
      apply: (num) => {
        let str = String(num);
        str = str.replaceAll(String(a), String(b));
        return Number(str);
      },
    };
  } else {
    const A = Number(part);
    return {
      raw: input,
      apply: (num) => {
        if (num === 0) return A;
        let str = String(num) + String(A);
        return Number(str);
      },
    };
  }
}

function parseButtons(input: string[]): Button[] {
  const result: Button[] = [];

  for (const button of input) {
    result.push(parseButton(button));
  }

  return result;
}

function sumOfReachableNumbers(buttons: Button[]) {
  const reachable = new Set<number>([0]);

  function backtrack(currentValue: number, presses: number) {
    if (presses === 3) return;

    for (const button of buttons) {
      const nextValue = button.apply(currentValue);

      // Record every number we can reach.
      reachable.add(nextValue);

      // Continue pressing buttons.
      backtrack(nextValue, presses + 1);
    }
  }

  backtrack(0, 0);

  let sum = 0;

  for (const value of reachable) {
    sum += value;
  }

  return sum;
}

function sumOfAllReachableNumbers(buttons: Button[]) {
  const visited = new Set<number>([0]);
  const queue: number[] = [0];

  let head = 0;

  while (head < queue.length) {
    const currentValue = queue[head++];

    for (const button of buttons) {
      let nextValue = button.apply(currentValue);

      if (nextValue > 9999) {
        nextValue = currentValue;
      }

      // Don't explore states we've already visited.
      if (visited.has(nextValue)) continue;

      visited.add(nextValue);
      queue.push(nextValue);
    }
  }

  let sum = 0;

  for (const value of visited) {
    sum += value;
  }

  return sum;
}

try {
  const data = fs.readFileSync("input/5.txt", "utf-8").trim().split(" ");
  const buttons = parseButtons(data);
  const sum = sumOfReachableNumbers(buttons);
  const sum2 = sumOfAllReachableNumbers(buttons);

  console.log(sum);
  console.log(sum2);
} catch (e) {
  console.error(e);
}
