import type { AlgorithmAnimation, ArrayElement, Step } from "../types";

export function buildBinarySearchAnimation(
  sortedInput: number[],
  target: number
): AlgorithmAnimation {
  const steps: Step[] = [];
  let stepIdx = 0;
  let foundIdx: number | null = null;

  const snapshot = (
    description: string,
    action: Step["action"],
    lo: number,
    hi: number,
    mid: number | null,
    codeLines?: number[]
  ): void => {
    const eliminated = new Set<number>();
    for (let i = 0; i < sortedInput.length; i++) {
      if (i < lo || i > hi) eliminated.add(i);
    }

    const elements: ArrayElement[] = sortedInput.map((value, i) => ({
      value,
      index: i,
      role:
        i === foundIdx
          ? "found"
          : i === mid
          ? "comparing"
          : eliminated.has(i)
          ? "visited"
          : "default",
    }));

    const pointers: { label: string; index: number }[] = [];
    if (lo <= hi) pointers.push({ label: "lo", index: lo });
    if (lo <= hi) pointers.push({ label: "hi", index: hi });
    if (mid !== null) pointers.push({ label: "mid", index: mid });

    steps.push({
      step: stepIdx++,
      description,
      action,
      state: { kind: "array", elements, pointers, activeRange: [lo, hi] },
      codeLines,
    });
  };

  snapshot(
    `Binary search for ${target} in sorted array [${sortedInput.join(", ")}]. lo=0, hi=${sortedInput.length - 1}.`,
    { kind: "no-op", targets: [] },
    0,
    sortedInput.length - 1,
    null,
    [1]
  );

  let lo = 0;
  let hi = sortedInput.length - 1;

  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);

    snapshot(
      `Active range [${lo}, ${hi}]. mid = ⌊(${lo}+${hi})/2⌋ = ${mid}. Is sortedInput[${mid}]=${sortedInput[mid]} equal to target ${target}?`,
      { kind: "compare", targets: [mid], label: `mid=${mid}, val=${sortedInput[mid]}` },
      lo,
      hi,
      mid,
      [2, 3]
    );

    if (sortedInput[mid] === target) {
      foundIdx = mid;
      snapshot(
        `Found! ${target} is at index ${mid}.`,
        { kind: "found", targets: [mid], label: `found at ${mid}` },
        lo,
        hi,
        mid,
        [4]
      );
      break;
    } else if (sortedInput[mid] < target) {
      snapshot(
        `${sortedInput[mid]} < ${target}: target must be to the right. Discard left half. New lo = ${mid + 1}.`,
        { kind: "compare", targets: [mid], label: `too small → lo=${mid + 1}` },
        mid + 1,
        hi,
        null,
        [5, 6]
      );
      lo = mid + 1;
    } else {
      snapshot(
        `${sortedInput[mid]} > ${target}: target must be to the left. Discard right half. New hi = ${mid - 1}.`,
        { kind: "compare", targets: [mid], label: `too large → hi=${mid - 1}` },
        lo,
        mid - 1,
        null,
        [7, 8]
      );
      hi = mid - 1;
    }
  }

  if (foundIdx === null) {
    snapshot(
      `lo (${lo}) > hi (${hi}): search space empty. ${target} is not in the array.`,
      { kind: "no-op", targets: [] },
      lo,
      hi,
      null,
      [9]
    );
  }

  return {
    id: "binary-search",
    name: "Binary Search",
    category: "searching",
    description: `Search for ${target} in a sorted array by repeatedly halving the search space.`,
    timeComplexity: { best: "O(1)", average: "O(log n)", worst: "O(log n)" },
    spaceComplexity: "O(1)",
    input: sortedInput,
    steps,
  };
}
