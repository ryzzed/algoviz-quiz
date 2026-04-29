import type { AlgorithmAnimation, ArrayElement, Step } from "../types";

export function buildBubbleSortAnimation(input: number[]): AlgorithmAnimation {
  const steps: Step[] = [];
  const arr = [...input];
  const n = arr.length;
  const sorted = new Set<number>();
  let stepIdx = 0;

  const snapshot = (
    description: string,
    action: Step["action"],
    comparing: number[] = [],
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
        : comparing.includes(i)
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

  // Initial state
  snapshot(
    `Starting bubble sort on [${arr.join(", ")}]. We'll make passes through the array, bubbling the largest unsorted element to the end each time.`,
    { kind: "no-op", targets: [] },
    [],
    [],
    [1]
  );

  for (let pass = 0; pass < n - 1; pass++) {
    let swapped = false;
    for (let j = 0; j < n - 1 - pass; j++) {
      // Compare
      snapshot(
        `Pass ${pass + 1}: Compare ${arr[j]} and ${arr[j + 1]} at positions ${j} and ${j + 1}.`,
        { kind: "compare", targets: [j, j + 1], label: `${arr[j]} vs ${arr[j + 1]}` },
        [j, j + 1],
        [],
        [3, 4]
      );

      if (arr[j] > arr[j + 1]) {
        // Swap
        const a = arr[j], b = arr[j + 1];
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swapped = true;
        snapshot(
          `${a} > ${b}, so swap them. Array is now [${arr.join(", ")}].`,
          { kind: "swap", targets: [j, j + 1], label: `swap ${a} ↔ ${b}` },
          [],
          [j, j + 1],
          [5, 6]
        );
      }
    }

    // Mark last element of this pass as sorted
    sorted.add(n - 1 - pass);
    snapshot(
      `End of pass ${pass + 1}. ${arr[n - 1 - pass]} is now in its final sorted position.`,
      { kind: "mark-sorted", targets: [n - 1 - pass] },
      [],
      [],
      [7]
    );

    if (!swapped) {
      // Early termination
      for (let k = 0; k < n - 1 - pass; k++) sorted.add(k);
      snapshot(
        `No swaps were made this pass — the array [${arr.join(", ")}] is fully sorted. Stopping early.`,
        { kind: "no-op", targets: [] },
        [],
        [],
        [8]
      );
      break;
    }
  }

  // If not already fully marked sorted
  for (let i = 0; i < n; i++) sorted.add(i);
  if (steps[steps.length - 1].action.kind !== "no-op") {
    snapshot(
      `Bubble sort complete. Sorted array: [${arr.join(", ")}].`,
      { kind: "no-op", targets: [] },
      [],
      [],
      [9]
    );
  }

  return {
    id: "bubble-sort",
    name: "Bubble Sort",
    category: "sorting",
    description:
      "Repeatedly compare adjacent elements and swap them if out of order, bubbling the largest to the end each pass.",
    timeComplexity: { best: "O(n)", average: "O(n²)", worst: "O(n²)" },
    spaceComplexity: "O(1)",
    input,
    steps,
  };
}
