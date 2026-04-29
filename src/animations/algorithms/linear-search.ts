import type { AlgorithmAnimation, ArrayElement, Step } from "../types";

export function buildLinearSearchAnimation(
  input: number[],
  target: number
): AlgorithmAnimation {
  const steps: Step[] = [];
  let stepIdx = 0;
  let foundIdx: number | null = null;

  const snapshot = (
    description: string,
    action: Step["action"],
    currentIdx: number | null,
    codeLines?: number[]
  ): void => {
    const elements: ArrayElement[] = input.map((value, i) => ({
      value,
      index: i,
      role:
        i === foundIdx
          ? "found"
          : i === currentIdx
          ? value === target
            ? "found"
            : "comparing"
          : i < (currentIdx ?? 0)
          ? "visited"
          : "default",
    }));
    steps.push({
      step: stepIdx++,
      description,
      action,
      state: {
        kind: "array",
        elements,
        pointers: currentIdx !== null ? [{ label: "i", index: currentIdx }] : [],
      },
      codeLines,
    });
  };

  snapshot(
    `Linear search for target ${target} in [${input.join(", ")}]. We'll check each element one by one.`,
    { kind: "no-op", targets: [] },
    null,
    [1]
  );

  for (let i = 0; i < input.length; i++) {
    snapshot(
      `Check index ${i}: is ${input[i]} equal to target ${target}?`,
      { kind: "compare", targets: [i], label: `${input[i]} === ${target}?` },
      i,
      [2, 3]
    );

    if (input[i] === target) {
      foundIdx = i;
      snapshot(
        `Found! ${target} is at index ${i}.`,
        { kind: "found", targets: [i], label: `found at ${i}` },
        i,
        [4]
      );
      break;
    }
  }

  if (foundIdx === null) {
    snapshot(
      `${target} was not found in the array after checking all ${input.length} elements.`,
      { kind: "no-op", targets: [] },
      null,
      [5]
    );
  }

  return {
    id: "linear-search",
    name: "Linear Search",
    category: "searching",
    description: `Search for ${target} by checking each element sequentially until found or the array is exhausted.`,
    timeComplexity: { best: "O(1)", average: "O(n)", worst: "O(n)" },
    spaceComplexity: "O(1)",
    input,
    steps,
  };
}
