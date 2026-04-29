/**
 * Animation library entry point.
 *
 * Exports:
 * - All TypeScript types (`types.ts`)
 * - Algorithm builder functions (generate animations from custom inputs)
 * - Pre-built canonical animations (fixed inputs used by the quiz)
 * - Quiz utilities
 */

// Types
export * from "./types";

// Algorithm builders
export { buildBubbleSortAnimation } from "./algorithms/bubble-sort";
export { buildSelectionSortAnimation } from "./algorithms/selection-sort";
export { buildInsertionSortAnimation } from "./algorithms/insertion-sort";
export { buildMergeSortAnimation } from "./algorithms/merge-sort";
export { buildQuicksortAnimation } from "./algorithms/quicksort";
export { buildLinearSearchAnimation } from "./algorithms/linear-search";
export { buildBinarySearchAnimation } from "./algorithms/binary-search";
export { buildBFSAnimation } from "./algorithms/bfs";
export { buildDFSAnimation } from "./algorithms/dfs";

// Quiz utilities
export { generateQuizQuestion, generateAllQuizQuestions, buildChoices } from "./quiz";

// ─── Canonical quiz inputs ────────────────────────────────────────────────────
// These are the fixed datasets rendered in the web app and used for quiz
// question generation. Keeping them small (≤8 elements / ≤6 nodes) keeps
// animations under ~50 steps so the player stays snappy.

import { buildBubbleSortAnimation } from "./algorithms/bubble-sort";
import { buildSelectionSortAnimation } from "./algorithms/selection-sort";
import { buildInsertionSortAnimation } from "./algorithms/insertion-sort";
import { buildMergeSortAnimation } from "./algorithms/merge-sort";
import { buildQuicksortAnimation } from "./algorithms/quicksort";
import { buildLinearSearchAnimation } from "./algorithms/linear-search";
import { buildBinarySearchAnimation } from "./algorithms/binary-search";
import { buildBFSAnimation } from "./algorithms/bfs";
import { buildDFSAnimation } from "./algorithms/dfs";
import type { AlgorithmAnimation } from "./types";

/** Sorting input: small, has early-termination and clear swap moments. */
const SORT_INPUT = [5, 3, 8, 4, 2];

/**
 * Graph for BFS/DFS:
 *
 * A -- B -- D
 * |    |
 * C -- E -- F
 */
const GRAPH = {
  nodes: ["A", "B", "C", "D", "E", "F"],
  edges: [
    ["A", "B"],
    ["A", "C"],
    ["B", "D"],
    ["B", "E"],
    ["C", "E"],
    ["E", "F"],
  ] as [string, string][],
  startNode: "A",
};

/** All canonical animations, keyed by algorithm id. */
export const ANIMATIONS: Record<string, AlgorithmAnimation> = {
  "bubble-sort": buildBubbleSortAnimation(SORT_INPUT),
  "selection-sort": buildSelectionSortAnimation(SORT_INPUT),
  "insertion-sort": buildInsertionSortAnimation(SORT_INPUT),
  "merge-sort": buildMergeSortAnimation(SORT_INPUT),
  quicksort: buildQuicksortAnimation(SORT_INPUT),
  "linear-search": buildLinearSearchAnimation([3, 7, 1, 9, 4, 6], 9),
  "binary-search": buildBinarySearchAnimation([1, 3, 5, 7, 9, 11, 13], 7),
  bfs: buildBFSAnimation(GRAPH),
  dfs: buildDFSAnimation(GRAPH),
};

/** Ordered list for the UI sidebar / category navigation. */
export const ANIMATION_LIST: AlgorithmAnimation[] = [
  ANIMATIONS["bubble-sort"],
  ANIMATIONS["selection-sort"],
  ANIMATIONS["insertion-sort"],
  ANIMATIONS["merge-sort"],
  ANIMATIONS["quicksort"],
  ANIMATIONS["linear-search"],
  ANIMATIONS["binary-search"],
  ANIMATIONS["bfs"],
  ANIMATIONS["dfs"],
];
