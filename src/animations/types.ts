/**
 * Animation format for AlgoViz Quiz.
 *
 * An AlgorithmAnimation is a self-contained, serialisable description of an
 * algorithm's step-by-step execution on a fixed input. The player renders each
 * Step frame-by-frame; the quiz engine picks a random step and asks "what
 * happens next?" with multiple-choice options drawn from other steps.
 */

// ─── Core element types ──────────────────────────────────────────────────────

/** A single value in an array or node. */
export type ElementValue = number | string;

/** Visual role of an element at a given step. */
export type ElementRole =
  | "default"    // not involved this step
  | "active"     // being read / currently considered
  | "comparing"  // one of the two elements being compared
  | "swapping"   // being moved (swap/insert operation)
  | "pivot"      // chosen pivot (quicksort)
  | "sorted"     // confirmed in final position
  | "found"      // search target located
  | "target"     // element being searched for
  | "visited"    // graph node already processed
  | "frontier"   // graph node in queue / stack
  | "path"       // on the final result path
  | "current";   // pointer / cursor position

/** Visual role of a graph edge at a given step. */
export type EdgeRole =
  | "default"
  | "traversed"  // edge that was followed
  | "tree";      // part of the spanning tree / shortest path

// ─── Array / list state ──────────────────────────────────────────────────────

export interface ArrayElement {
  value: ElementValue;
  role: ElementRole;
  /** Index in the current logical state (may differ from original index). */
  index: number;
}

export interface ArrayState {
  kind: "array";
  elements: ArrayElement[];
  /** Indices of the current comparison pointer(s), if any. */
  pointers?: { label: string; index: number }[];
  /** For divide-and-conquer: [lo, hi] of the active subarray. */
  activeRange?: [number, number];
}

// ─── Graph state ─────────────────────────────────────────────────────────────

export interface GraphNode {
  id: string;
  label: string;
  role: ElementRole;
  /** BFS/Dijkstra discovered distance, displayed on node if set. */
  distance?: number;
}

export interface GraphEdge {
  from: string;
  to: string;
  role: EdgeRole;
  weight?: number;
}

export interface GraphState {
  kind: "graph";
  nodes: GraphNode[];
  edges: GraphEdge[];
  /** Ordered contents of the frontier (queue for BFS, stack for DFS). */
  frontier: string[];
}

export type AlgorithmState = ArrayState | GraphState;

// ─── Action types ────────────────────────────────────────────────────────────

export type ActionKind =
  | "compare"      // compare two elements
  | "swap"         // exchange positions
  | "insert"       // shift and insert (insertion sort)
  | "merge"        // merge two sub-arrays
  | "partition"    // quicksort partition step
  | "enqueue"      // push node onto BFS queue / DFS stack
  | "dequeue"      // pop node from BFS queue / DFS stack
  | "visit"        // mark node as visited
  | "found"        // target located
  | "no-op"        // initial or terminal state — nothing changes
  | "mark-sorted"; // confirm element in final position

export interface Action {
  kind: ActionKind;
  /** Indices / node ids involved, for highlighting. */
  targets: (number | string)[];
  /** Optional human-readable label shown in the diff chip (e.g. "swap 4 ↔ 7"). */
  label?: string;
}

// ─── Step ────────────────────────────────────────────────────────────────────

export interface Step {
  /** 0-based frame index. */
  step: number;
  /** Plain-English explanation shown as a caption ("Compare 4 and 7; since 4 < 7, no swap needed."). */
  description: string;
  /** The action that produces this state transition from the previous step. */
  action: Action;
  /** Complete data-structure state after the action. */
  state: AlgorithmState;
  /** Optional code-line references for a syntax-highlighted pseudocode view. */
  codeLines?: number[];
}

// ─── Quiz metadata ───────────────────────────────────────────────────────────

export interface QuizQuestion {
  /** Human-readable stem ("After this step, what happens next?"). */
  prompt: string;
  /** Index into `steps` of the correct next step. */
  correctStepIndex: number;
  /** Indices of plausible wrong steps used as distractors. */
  distractorStepIndices: number[];
}

// ─── Top-level animation ─────────────────────────────────────────────────────

export type AlgorithmCategory = "sorting" | "searching" | "graph";

export interface AlgorithmAnimation {
  /** Stable slug used as file name / URL segment. */
  id: string;
  /** Display name shown in the UI. */
  name: string;
  category: AlgorithmCategory;
  /** One-sentence description. */
  description: string;
  timeComplexity: { best: string; average: string; worst: string };
  spaceComplexity: string;
  /** The input used to generate this animation. */
  input: ElementValue[] | { nodes: string[]; edges: [string, string][] };
  /** Ordered animation frames. step[0] is the initial state before any work. */
  steps: Step[];
  /** Pre-generated quiz questions (optional; can be generated at runtime). */
  quizQuestions?: QuizQuestion[];
}
