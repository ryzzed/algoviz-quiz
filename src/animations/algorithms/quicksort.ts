import type { AlgorithmAnimation, ArrayElement, Step } from "../types";

export function buildQuicksortAnimation(input: number[]): AlgorithmAnimation {
  const steps: Step[] = [];
  const arr = [...input];
  const sortedIndices = new Set<number>();
  let stepIdx = 0;

  const snapshot = (
    description: string,
    action: Step["action"],
    activeRange: [number, number] | undefined,
    pivotIdx: number | null = null,
    comparing: number[] = [],
    swapping: number[] = [],
    codeLines?: number[]
  ): void => {
    const elements: ArrayElement[] = arr.map((value, i) => ({
      value,
      index: i,
      role: sortedIndices.has(i)
        ? "sorted"
        : swapping.includes(i)
        ? "swapping"
        : i === pivotIdx
        ? "pivot"
        : comparing.includes(i)
        ? "comparing"
        : "default",
    }));
    steps.push({
      step: stepIdx++,
      description,
      action,
      state: { kind: "array", elements, activeRange },
      codeLines,
    });
  };

  snapshot(
    `Starting quicksort on [${arr.join(", ")}]. We pick a pivot, partition the array around it, then recurse.`,
    { kind: "no-op", targets: [] },
    undefined,
    null,
    [],
    [],
    [1]
  );

  function partition(lo: number, hi: number): number {
    const pivotVal = arr[hi];
    let i = lo - 1;

    snapshot(
      `Partition [${arr.slice(lo, hi + 1).join(", ")}] (indices ${lo}–${hi}). Pivot = ${pivotVal} (last element).`,
      { kind: "partition", targets: [hi], label: `pivot = ${pivotVal}` },
      [lo, hi],
      hi,
      [],
      [],
      [3]
    );

    for (let j = lo; j < hi; j++) {
      snapshot(
        `Compare ${arr[j]} at index ${j} with pivot ${pivotVal}.`,
        { kind: "compare", targets: [j, hi], label: `${arr[j]} vs pivot ${pivotVal}` },
        [lo, hi],
        hi,
        [j],
        [],
        [4]
      );

      if (arr[j] <= pivotVal) {
        i++;
        if (i !== j) {
          const a = arr[i], b = arr[j];
          [arr[i], arr[j]] = [arr[j], arr[i]];
          snapshot(
            `${b} ≤ ${pivotVal}, swap ${a} (index ${i}) and ${b} (index ${j}).`,
            { kind: "swap", targets: [i, j], label: `swap ${a} ↔ ${b}` },
            [lo, hi],
            hi,
            [],
            [i, j],
            [5, 6]
          );
        } else {
          snapshot(
            `${arr[j]} ≤ ${pivotVal}, extend left partition to index ${i} (no swap needed).`,
            { kind: "partition", targets: [i], label: `extend left` },
            [lo, hi],
            hi,
            [i],
            [],
            [5]
          );
        }
      }
    }

    // Place pivot
    const pivotFinalIdx = i + 1;
    if (pivotFinalIdx !== hi) {
      [arr[pivotFinalIdx], arr[hi]] = [arr[hi], arr[pivotFinalIdx]];
      snapshot(
        `Place pivot ${pivotVal} in its final position ${pivotFinalIdx}. Elements to its left are ≤ ${pivotVal}; to its right are > ${pivotVal}.`,
        { kind: "swap", targets: [pivotFinalIdx, hi], label: `pivot → index ${pivotFinalIdx}` },
        [lo, hi],
        pivotFinalIdx,
        [],
        [pivotFinalIdx, hi],
        [7]
      );
    }

    sortedIndices.add(pivotFinalIdx);
    snapshot(
      `Pivot ${pivotVal} is now at index ${pivotFinalIdx} — its final sorted position.`,
      { kind: "mark-sorted", targets: [pivotFinalIdx] },
      [lo, hi],
      pivotFinalIdx,
      [],
      [],
      [8]
    );

    return pivotFinalIdx;
  }

  function quicksort(lo: number, hi: number): void {
    if (lo >= hi) {
      if (lo === hi) sortedIndices.add(lo);
      return;
    }

    const p = partition(lo, hi);
    quicksort(lo, p - 1);
    quicksort(p + 1, hi);
  }

  quicksort(0, arr.length - 1);

  for (let i = 0; i < arr.length; i++) sortedIndices.add(i);
  snapshot(
    `Quicksort complete. Sorted array: [${arr.join(", ")}].`,
    { kind: "no-op", targets: [] },
    undefined,
    null,
    [],
    [],
    [9]
  );

  return {
    id: "quicksort",
    name: "Quicksort",
    category: "sorting",
    description:
      "Choose a pivot, partition the array so everything smaller is left and everything larger is right, then recursively sort each partition.",
    timeComplexity: { best: "O(n log n)", average: "O(n log n)", worst: "O(n²)" },
    spaceComplexity: "O(log n)",
    input,
    steps,
  };
}
