import type { AlgorithmAnimation, ArrayElement, Step } from "../types";

export function buildSelectionSortAnimation(input: number[]): AlgorithmAnimation {
  const steps: Step[] = [];
  const arr = [...input];
  const n = arr.length;
  const sorted = new Set<number>();
  let stepIdx = 0;

  const snapshot = (
    description: string,
    action: Step["action"],
    active: number[] = [],
    swapping: number[] = [],
    codeLines?: number[]
  ): void => {
    const elements: ArrayElement[] = arr.map((value, i) => ({
      value,
      index: i,
      role: sorted.has(i)
        ? "sorted"
        : swapping.includes(i)
        ? "swapping"
        : active.includes(i)
        ? "comparing"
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
    `Starting selection sort on [${arr.join(", ")}]. We find the minimum in the unsorted section and swap it to the front.`,
    { kind: "no-op", targets: [] },
    [],
    [],
    [1]
  );

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;

    for (let j = i + 1; j < n; j++) {
      snapshot(
        `Looking for minimum in positions ${i}–${n - 1}. Current minimum candidate: ${arr[minIdx]} at index ${minIdx}. Comparing with ${arr[j]} at index ${j}.`,
        { kind: "compare", targets: [minIdx, j], label: `${arr[minIdx]} vs ${arr[j]}` },
        [minIdx, j],
        [],
        [3, 4]
      );

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
        snapshot(
          `${arr[minIdx]} is smaller — new minimum candidate at index ${minIdx}.`,
          { kind: "compare", targets: [minIdx], label: `new min: ${arr[minIdx]}` },
          [minIdx],
          [],
          [5]
        );
      }
    }

    if (minIdx !== i) {
      const a = arr[i], b = arr[minIdx];
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      snapshot(
        `Minimum for unsorted section is ${b}. Swap it with ${a} at position ${i}. Array: [${arr.join(", ")}].`,
        { kind: "swap", targets: [i, minIdx], label: `swap ${a} ↔ ${b}` },
        [],
        [i, minIdx],
        [7]
      );
    }

    sorted.add(i);
    snapshot(
      `Position ${i} is finalised with value ${arr[i]}.`,
      { kind: "mark-sorted", targets: [i] },
      [],
      [],
      [8]
    );
  }

  sorted.add(n - 1);
  snapshot(
    `Selection sort complete. Sorted array: [${arr.join(", ")}].`,
    { kind: "mark-sorted", targets: [n - 1] },
    [],
    [],
    [9]
  );

  return {
    id: "selection-sort",
    name: "Selection Sort",
    category: "sorting",
    description:
      "Find the minimum element in the unsorted section and move it to the front, growing the sorted prefix one element at a time.",
    timeComplexity: { best: "O(n²)", average: "O(n²)", worst: "O(n²)" },
    spaceComplexity: "O(1)",
    input,
    steps,
  };
}
