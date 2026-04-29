import type { AlgorithmAnimation, ArrayElement, Step } from "../types";

export function buildMergeSortAnimation(input: number[]): AlgorithmAnimation {
  const steps: Step[] = [];
  const arr = [...input];
  let stepIdx = 0;
  // Track which indices are "sorted" (in final position) — filled after last merge
  const finalSorted = new Set<number>();

  const snapshot = (
    description: string,
    action: Step["action"],
    activeRange: [number, number] | undefined,
    comparing: number[] = [],
    merging: number[] = [],
    codeLines?: number[]
  ): void => {
    const elements: ArrayElement[] = arr.map((value, i) => ({
      value,
      index: i,
      role: finalSorted.has(i)
        ? "sorted"
        : merging.includes(i)
        ? "swapping"
        : comparing.includes(i)
        ? "comparing"
        : "default",
    }));
    const state: ArrayElement[] = elements;
    steps.push({
      step: stepIdx++,
      description,
      action,
      state: { kind: "array", elements: state, activeRange },
      codeLines,
    });
  };

  snapshot(
    `Starting merge sort on [${arr.join(", ")}]. We recursively split the array in half then merge sorted halves.`,
    { kind: "no-op", targets: [] },
    undefined,
    [],
    [],
    [1]
  );

  function mergeSort(lo: number, hi: number): void {
    if (hi - lo <= 0) return;

    const mid = Math.floor((lo + hi) / 2);

    snapshot(
      `Split [${arr.slice(lo, hi + 1).join(", ")}] (indices ${lo}–${hi}) into [${arr.slice(lo, mid + 1).join(", ")}] and [${arr.slice(mid + 1, hi + 1).join(", ")}].`,
      { kind: "no-op", targets: [lo, hi], label: `split at ${mid}` },
      [lo, hi],
      [],
      [],
      [2, 3]
    );

    mergeSort(lo, mid);
    mergeSort(mid + 1, hi);

    // Merge
    const left = arr.slice(lo, mid + 1);
    const right = arr.slice(mid + 1, hi + 1);
    let i = 0, j = 0, k = lo;

    snapshot(
      `Merging [${left.join(", ")}] and [${right.join(", ")}] into positions ${lo}–${hi}.`,
      { kind: "merge", targets: [lo, hi], label: `merge ${lo}–${mid} + ${mid + 1}–${hi}` },
      [lo, hi],
      [],
      [],
      [4]
    );

    while (i < left.length && j < right.length) {
      const li = lo + i, ri = mid + 1 + j;

      snapshot(
        `Compare ${left[i]} and ${right[j]}.`,
        { kind: "compare", targets: [li, ri], label: `${left[i]} vs ${right[j]}` },
        [lo, hi],
        [lo + i, mid + 1 + j],
        [],
        [5]
      );

      if (left[i] <= right[j]) {
        arr[k] = left[i];
        snapshot(
          `${left[i]} ≤ ${right[j]}, place ${left[i]} at position ${k}.`,
          { kind: "merge", targets: [k], label: `place ${left[i]}` },
          [lo, hi],
          [],
          [k],
          [6]
        );
        i++;
      } else {
        arr[k] = right[j];
        snapshot(
          `${right[j]} < ${left[i]}, place ${right[j]} at position ${k}.`,
          { kind: "merge", targets: [k], label: `place ${right[j]}` },
          [lo, hi],
          [],
          [k],
          [7]
        );
        j++;
      }
      k++;
    }

    while (i < left.length) {
      arr[k] = left[i];
      snapshot(
        `Copy remaining ${left[i]} from left half to position ${k}.`,
        { kind: "merge", targets: [k], label: `copy ${left[i]}` },
        [lo, hi],
        [],
        [k],
        [8]
      );
      i++; k++;
    }

    while (j < right.length) {
      arr[k] = right[j];
      snapshot(
        `Copy remaining ${right[j]} from right half to position ${k}.`,
        { kind: "merge", targets: [k], label: `copy ${right[j]}` },
        [lo, hi],
        [],
        [k],
        [8]
      );
      j++; k++;
    }

    // If this is the top-level merge, mark everything sorted
    if (lo === 0 && hi === arr.length - 1) {
      for (let x = lo; x <= hi; x++) finalSorted.add(x);
    }
  }

  mergeSort(0, arr.length - 1);

  // Ensure all marked sorted in final snapshot
  for (let i = 0; i < arr.length; i++) finalSorted.add(i);
  snapshot(
    `Merge sort complete. Sorted array: [${arr.join(", ")}].`,
    { kind: "no-op", targets: [] },
    undefined,
    [],
    [],
    [9]
  );

  return {
    id: "merge-sort",
    name: "Merge Sort",
    category: "sorting",
    description:
      "Recursively divide the array in half, sort each half, then merge the two sorted halves together.",
    timeComplexity: { best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)" },
    spaceComplexity: "O(n)",
    input,
    steps,
  };
}
