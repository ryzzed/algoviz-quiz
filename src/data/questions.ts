import type { QuizQuestion } from '../types'

export const QUESTIONS: QuizQuestion[] = [
  // ─── Bubble Sort ────────────────────────────────────────────────────────────
  {
    id: 'bubble-sort-swap',
    category: 'sorting',
    algorithmName: 'Bubble Sort',
    question: 'Watch the animation. What will happen to elements 3 and 8 in the NEXT step?',
    frames: [
      {
        caption: 'Starting array — begin first pass',
        array: [
          { value: 5, state: 'default' },
          { value: 3, state: 'default' },
          { value: 8, state: 'default' },
          { value: 1, state: 'default' },
          { value: 6, state: 'default' },
        ],
      },
      {
        caption: 'Compare index 0 and 1: 5 > 3 → swap',
        array: [
          { value: 5, state: 'comparing' },
          { value: 3, state: 'comparing' },
          { value: 8, state: 'default' },
          { value: 1, state: 'default' },
          { value: 6, state: 'default' },
        ],
        message: '5 > 3 → swap!',
      },
      {
        caption: 'After swap: [3, 5, 8, 1, 6] — compare 5 and 8',
        array: [
          { value: 3, state: 'default' },
          { value: 5, state: 'comparing' },
          { value: 8, state: 'comparing' },
          { value: 1, state: 'default' },
          { value: 6, state: 'default' },
        ],
        message: '5 < 8 → no swap',
      },
      {
        caption: 'Compare index 2 and 3: 8 and 1',
        array: [
          { value: 3, state: 'default' },
          { value: 5, state: 'default' },
          { value: 8, state: 'comparing' },
          { value: 1, state: 'comparing' },
          { value: 6, state: 'default' },
        ],
      },
    ],
    options: [
      'They stay in place — 8 < 1 is false',
      '8 and 1 swap because 8 > 1',
      '3 moves to the front',
      'All elements are sorted already',
    ],
    correctIndex: 1,
    explanation:
      'Bubble sort compares adjacent elements and swaps them if they are out of order. Here 8 > 1, so they swap, moving 8 one step closer to its sorted position at the end.',
  },

  // ─── Binary Search ──────────────────────────────────────────────────────────
  {
    id: 'binary-search-mid',
    category: 'searching',
    algorithmName: 'Binary Search',
    question: 'The algorithm is searching for 7. Which element will be checked NEXT?',
    frames: [
      {
        caption: 'Sorted array — searching for 7',
        array: [
          { value: 1, state: 'default' },
          { value: 3, state: 'default' },
          { value: 5, state: 'default' },
          { value: 7, state: 'default' },
          { value: 9, state: 'default' },
          { value: 11, state: 'default' },
          { value: 15, state: 'default' },
        ],
        pointers: { low: 0, high: 6 },
      },
      {
        caption: 'mid = (0+6)/2 = 3 → check arr[3] = 7?  No: 7 == 7… wait, mid = 3',
        array: [
          { value: 1, state: 'default' },
          { value: 3, state: 'default' },
          { value: 5, state: 'default' },
          { value: 7, state: 'comparing' },
          { value: 9, state: 'default' },
          { value: 11, state: 'default' },
          { value: 15, state: 'default' },
        ],
        pointers: { low: 0, mid: 3, high: 6 },
        message: 'arr[3] = 7. Target = 7 — found!',
      },
    ],
    options: [
      'arr[3] = 7 (the midpoint) — target found immediately',
      'arr[0] = 1 — linear scan from left',
      'arr[6] = 15 — start from the end',
      'arr[1] = 3 — second element',
    ],
    correctIndex: 0,
    explanation:
      'Binary search calculates mid = floor((low + high) / 2). With low=0 and high=6, mid = 3. arr[3] = 7 matches the target, so the search terminates immediately.',
  },

  // ─── Quick Sort ─────────────────────────────────────────────────────────────
  {
    id: 'quick-sort-pivot',
    category: 'sorting',
    algorithmName: 'Quick Sort',
    question: 'The pivot is 6. Which of these correctly describes what happens during the partition step?',
    frames: [
      {
        caption: 'Quick sort — pivot chosen: 6 (last element)',
        array: [
          { value: 3, state: 'default' },
          { value: 8, state: 'default' },
          { value: 2, state: 'default' },
          { value: 5, state: 'default' },
          { value: 9, state: 'default' },
          { value: 6, state: 'pivot' },
        ],
        pointers: { i: -1, j: 0 },
      },
      {
        caption: 'j=0: 3 < 6 → i++ (i=0), swap arr[0] with arr[0] (no-op)',
        array: [
          { value: 3, state: 'comparing' },
          { value: 8, state: 'default' },
          { value: 2, state: 'default' },
          { value: 5, state: 'default' },
          { value: 9, state: 'default' },
          { value: 6, state: 'pivot' },
        ],
        pointers: { i: 0, j: 0 },
        message: '3 < 6 → 3 stays left',
      },
      {
        caption: 'j=1: 8 > 6 → skip (8 goes right)',
        array: [
          { value: 3, state: 'default' },
          { value: 8, state: 'comparing' },
          { value: 2, state: 'default' },
          { value: 5, state: 'default' },
          { value: 9, state: 'default' },
          { value: 6, state: 'pivot' },
        ],
        pointers: { i: 0, j: 1 },
        message: '8 > 6 → stays right',
      },
      {
        caption: 'j=2: 2 < 6 → i++ (i=1), swap arr[1]=8 with arr[2]=2',
        array: [
          { value: 3, state: 'default' },
          { value: 8, state: 'swapping' },
          { value: 2, state: 'swapping' },
          { value: 5, state: 'default' },
          { value: 9, state: 'default' },
          { value: 6, state: 'pivot' },
        ],
        pointers: { i: 1, j: 2 },
        message: '2 < 6 → swap 8 and 2',
      },
    ],
    options: [
      'All elements smaller than 6 move left; all larger move right',
      '6 is placed at index 0 regardless of other elements',
      'Elements are sorted in-place without moving the pivot',
      'The array is split into equal halves at index 3',
    ],
    correctIndex: 0,
    explanation:
      "Quick sort's partition step scans the array with pointer j. When arr[j] < pivot, i is incremented and arr[i] is swapped with arr[j]. This guarantees all elements left of the final pivot position are ≤ pivot, and all to the right are ≥ pivot.",
  },

  // ─── BFS ────────────────────────────────────────────────────────────────────
  {
    id: 'bfs-order',
    category: 'graph',
    algorithmName: 'Breadth-First Search',
    question: 'BFS starts at node A. In what order will nodes be visited?',
    frames: [
      {
        caption: 'Graph — BFS starts at A',
        nodes: [
          { id: 'A', label: 'A', x: 50, y: 10, state: 'current' },
          { id: 'B', label: 'B', x: 20, y: 50, state: 'default' },
          { id: 'C', label: 'C', x: 80, y: 50, state: 'default' },
          { id: 'D', label: 'D', x: 10, y: 85, state: 'default' },
          { id: 'E', label: 'E', x: 40, y: 85, state: 'default' },
        ],
        edges: [
          { from: 'A', to: 'B' },
          { from: 'A', to: 'C' },
          { from: 'B', to: 'D' },
          { from: 'B', to: 'E' },
        ],
        message: 'Queue: [A]',
      },
      {
        caption: 'Visit A → enqueue neighbors B, C',
        nodes: [
          { id: 'A', label: 'A', x: 50, y: 10, state: 'visited' },
          { id: 'B', label: 'B', x: 20, y: 50, state: 'frontier' },
          { id: 'C', label: 'C', x: 80, y: 50, state: 'frontier' },
          { id: 'D', label: 'D', x: 10, y: 85, state: 'default' },
          { id: 'E', label: 'E', x: 40, y: 85, state: 'default' },
        ],
        edges: [
          { from: 'A', to: 'B', highlighted: true },
          { from: 'A', to: 'C', highlighted: true },
          { from: 'B', to: 'D' },
          { from: 'B', to: 'E' },
        ],
        message: 'Queue: [B, C]',
      },
      {
        caption: 'Visit B → enqueue D, E',
        nodes: [
          { id: 'A', label: 'A', x: 50, y: 10, state: 'visited' },
          { id: 'B', label: 'B', x: 20, y: 50, state: 'visited' },
          { id: 'C', label: 'C', x: 80, y: 50, state: 'frontier' },
          { id: 'D', label: 'D', x: 10, y: 85, state: 'frontier' },
          { id: 'E', label: 'E', x: 40, y: 85, state: 'frontier' },
        ],
        edges: [
          { from: 'A', to: 'B' },
          { from: 'A', to: 'C', highlighted: true },
          { from: 'B', to: 'D', highlighted: true },
          { from: 'B', to: 'E', highlighted: true },
        ],
        message: 'Queue: [C, D, E]',
      },
    ],
    options: [
      'A → B → C → D → E',
      'A → B → D → E → C',
      'A → C → B → E → D',
      'A → D → E → B → C',
    ],
    correctIndex: 0,
    explanation:
      'BFS uses a queue (FIFO). It visits A first, then enqueues its neighbors B and C. B is dequeued next (before C), its neighbors D and E are enqueued. Then C is visited, then D, then E. Visit order: A → B → C → D → E.',
  },

  // ─── Selection Sort ─────────────────────────────────────────────────────────
  {
    id: 'selection-sort-min',
    category: 'sorting',
    algorithmName: 'Selection Sort',
    question: 'After the first pass, which element will be placed in position 0?',
    frames: [
      {
        caption: 'Selection sort — find minimum in full array',
        array: [
          { value: 7, state: 'default' },
          { value: 2, state: 'default' },
          { value: 9, state: 'default' },
          { value: 4, state: 'default' },
          { value: 1, state: 'default' },
        ],
        pointers: { scan: 0 },
      },
      {
        caption: 'Current min = 7. Check 2: 2 < 7 → new min',
        array: [
          { value: 7, state: 'default' },
          { value: 2, state: 'found' },
          { value: 9, state: 'default' },
          { value: 4, state: 'default' },
          { value: 1, state: 'default' },
        ],
        pointers: { scan: 2, min: 1 },
        message: 'min = 2 at index 1',
      },
      {
        caption: 'Check 9: 9 > 2 → skip',
        array: [
          { value: 7, state: 'default' },
          { value: 2, state: 'found' },
          { value: 9, state: 'comparing' },
          { value: 4, state: 'default' },
          { value: 1, state: 'default' },
        ],
        pointers: { scan: 3, min: 1 },
      },
      {
        caption: 'Check 4: 4 > 2 → skip',
        array: [
          { value: 7, state: 'default' },
          { value: 2, state: 'found' },
          { value: 9, state: 'default' },
          { value: 4, state: 'comparing' },
          { value: 1, state: 'default' },
        ],
        pointers: { scan: 4, min: 1 },
      },
      {
        caption: 'Check 1: 1 < 2 → new min!',
        array: [
          { value: 7, state: 'default' },
          { value: 2, state: 'default' },
          { value: 9, state: 'default' },
          { value: 4, state: 'default' },
          { value: 1, state: 'found' },
        ],
        pointers: { scan: 4, min: 4 },
        message: 'min = 1 at index 4',
      },
    ],
    options: [
      '1 — the global minimum',
      '2 — the second element',
      '7 — it was already at position 0',
      '4 — midpoint of the array',
    ],
    correctIndex: 0,
    explanation:
      'Selection sort scans the entire unsorted portion to find the minimum, then swaps it into the first position. The minimum of [7,2,9,4,1] is 1 (at index 4), so 1 swaps with 7 and lands at position 0.',
  },

  // ─── DFS ────────────────────────────────────────────────────────────────────
  {
    id: 'dfs-stack',
    category: 'graph',
    algorithmName: 'Depth-First Search',
    question: 'DFS starts at node A (iterative with a stack). Which node is visited THIRD?',
    frames: [
      {
        caption: 'Push A onto stack',
        nodes: [
          { id: 'A', label: 'A', x: 50, y: 10, state: 'frontier' },
          { id: 'B', label: 'B', x: 20, y: 55, state: 'default' },
          { id: 'C', label: 'C', x: 80, y: 55, state: 'default' },
          { id: 'D', label: 'D', x: 50, y: 90, state: 'default' },
        ],
        edges: [
          { from: 'A', to: 'B' },
          { from: 'A', to: 'C' },
          { from: 'C', to: 'D' },
        ],
        message: 'Stack: [A]',
      },
      {
        caption: 'Pop A → visit A → push neighbors C, B (right-to-left)',
        nodes: [
          { id: 'A', label: 'A', x: 50, y: 10, state: 'visited' },
          { id: 'B', label: 'B', x: 20, y: 55, state: 'frontier' },
          { id: 'C', label: 'C', x: 80, y: 55, state: 'frontier' },
          { id: 'D', label: 'D', x: 50, y: 90, state: 'default' },
        ],
        edges: [
          { from: 'A', to: 'B', highlighted: true },
          { from: 'A', to: 'C', highlighted: true },
          { from: 'C', to: 'D' },
        ],
        message: 'Stack: [C, B]  (B on top)',
      },
      {
        caption: 'Pop B → visit B → no unvisited neighbors',
        nodes: [
          { id: 'A', label: 'A', x: 50, y: 10, state: 'visited' },
          { id: 'B', label: 'B', x: 20, y: 55, state: 'visiting' },
          { id: 'C', label: 'C', x: 80, y: 55, state: 'frontier' },
          { id: 'D', label: 'D', x: 50, y: 90, state: 'default' },
        ],
        edges: [
          { from: 'A', to: 'B' },
          { from: 'A', to: 'C' },
          { from: 'C', to: 'D' },
        ],
        message: 'Stack: [C]',
      },
      {
        caption: 'Pop C → visit C → push D',
        nodes: [
          { id: 'A', label: 'A', x: 50, y: 10, state: 'visited' },
          { id: 'B', label: 'B', x: 20, y: 55, state: 'visited' },
          { id: 'C', label: 'C', x: 80, y: 55, state: 'visiting' },
          { id: 'D', label: 'D', x: 50, y: 90, state: 'frontier' },
        ],
        edges: [
          { from: 'A', to: 'B' },
          { from: 'A', to: 'C' },
          { from: 'C', to: 'D', highlighted: true },
        ],
        message: 'Stack: [D]',
      },
    ],
    options: ['C', 'B', 'D', 'A'],
    correctIndex: 0,
    explanation:
      'Iterative DFS uses a stack. Pop A → push C, B (B on top). Pop B (2nd visit) → no neighbors. Pop C (3rd visit). Visit order: A → B → C → D.',
  },
]
