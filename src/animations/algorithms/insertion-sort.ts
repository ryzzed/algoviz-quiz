import type { AlgorithmAnimation, ArrayElement, Step } from "../types";

export function buildInsertionSortAnimation(input: number[]): AlgorithmAnimation {
  const steps: Step[] = [];
  const arr = [...input];
  const n = arr.length;
  let stepIdx = 0;

  const snapshot = (
    description: string,
    action: Step["action"],
    sortedBoundary: number,
    active: number[] = [],
    inserting: number[] = [],
    codeLines?: number[]
  ): void => {
    const elements: ArrayElement[] = arr.map((value, i) => ({
      value,
      index: i,
      role: inserting.includes(i)
        ? "swapping"
        : active.includes(i)
        ? "comparing"
        : i < sortedBoundary
        ? "sorted"
        : "default",
    }));
    steps.push({
      step: stepIdx++,
      description,
      action,
      state: { kind: "array", elements },
      codeLines,
    });
  };

  snapshot(
    `Starting insertion sort on [${arr.join(", ")}]. The first element [${arr[0]}] is trivially sorted.`,
    { kind: "no-op", targets: [] },
    1,
    [],
    [],
    [1]
  );

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    snapshot(
      `Pick element ${key} at index ${i} to insert into the sorted prefix [${arr.slice(0, i).join(", ")}].`,
      { kind: "compare", targets: [i], label: `key = ${key}` },
      i,
      [i],
      [],
      [2, 3]
    );

    while (j >= 0 && arr[j] > key) {
      snapshot(
        `${arr[j]} > ${key}, shift ${arr[j]} one position right.`,
        { kind: "insert", targets: [j, j + 1], label: `shift ${arr[j]} →` },
        i,
        [j],
        [j + 1],
        [4, 5]
      );
      arr[j + 1] = arr[j];
      j--;
    }

    arr[j + 1] = key;
    snapshot(
      `Insert ${key} at position ${j + 1}. Sorted prefix is now [${arr.slice(0, i + 1).join(", ")}].`,
      { kind: "insert", targets: [j + 1], label: `insert ${key}` },
      i + 1,
      [],
      [j + 1],
      [6]
    );
  }

  snapshot(
    `Insertion sort complete. Sorted array: [${arr.join(", ")}].`,
    { kind: "no-op", targets: [] },
    n,
    [],
    [],
    [7]
  );

  return {
    id: "insertion-sort",
    name: "Insertion Sort",
    category: "sorting",
    description:
      "Build a sorted prefix by taking each element and inserting it into the correct position within the already-sorted left section.",
    timeComplexity: { best: "O(n)", average: "O(n²)", worst: "O(n²)" },
    spaceComplexity: "O(1)",
    input,
    steps,
  };
}
