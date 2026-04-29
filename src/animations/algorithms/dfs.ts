import type { AlgorithmAnimation, GraphNode, GraphEdge, Step } from "../types";

interface GraphInput {
  nodes: string[];
  edges: [string, string][];
  startNode: string;
}

export function buildDFSAnimation(graph: GraphInput): AlgorithmAnimation {
  const steps: Step[] = [];
  let stepIdx = 0;

  const visited = new Set<string>();
  const traversedEdges = new Set<string>();
  const edgeKey = (a: string, b: string) => `${a}-${b}`;

  const snapshot = (
    description: string,
    action: Step["action"],
    stack: string[],
    currentNode: string | null,
    codeLines?: number[]
  ): void => {
    const nodes: GraphNode[] = graph.nodes.map((id) => ({
      id,
      label: id,
      role: id === currentNode
        ? "current"
        : visited.has(id)
        ? "visited"
        : stack.includes(id)
        ? "frontier"
        : "default",
    }));

    const edges: GraphEdge[] = graph.edges.map(([from, to]) => ({
      from,
      to,
      role: traversedEdges.has(edgeKey(from, to)) || traversedEdges.has(edgeKey(to, from))
        ? "traversed"
        : "default",
    }));

    steps.push({
      step: stepIdx++,
      description,
      action,
      state: { kind: "graph", nodes, edges, frontier: [...stack] },
      codeLines,
    });
  };

  // Build adjacency list
  const adj: Map<string, string[]> = new Map();
  for (const n of graph.nodes) adj.set(n, []);
  for (const [a, b] of graph.edges) {
    adj.get(a)!.push(b);
    adj.get(b)!.push(a);
  }
  for (const [, neighbors] of adj) neighbors.sort();

  const stack: string[] = [graph.startNode];

  snapshot(
    `Start DFS from node ${graph.startNode}. Push it onto the stack. Stack: [${graph.startNode}].`,
    { kind: "enqueue", targets: [graph.startNode], label: `push ${graph.startNode}` },
    [...stack],
    null,
    [1, 2]
  );

  while (stack.length > 0) {
    const current = stack.pop()!;

    if (visited.has(current)) {
      snapshot(
        `Pop ${current} from stack, but it's already visited — skip. Stack: [${stack.join(", ") || "empty"}].`,
        { kind: "dequeue", targets: [current], label: `skip ${current}` },
        [...stack],
        current,
        [3]
      );
      continue;
    }

    visited.add(current);

    snapshot(
      `Pop ${current} from stack and visit it. Stack: [${stack.join(", ") || "empty"}].`,
      { kind: "visit", targets: [current], label: `visit ${current}` },
      [...stack],
      current,
      [4, 5]
    );

    const neighbors = adj.get(current) ?? [];
    // Push in reverse order so that alphabetically first is processed first
    for (const neighbor of [...neighbors].reverse()) {
      if (!visited.has(neighbor)) {
        stack.push(neighbor);
        traversedEdges.add(edgeKey(current, neighbor));

        snapshot(
          `Push unvisited neighbor ${neighbor} onto stack. Stack: [${stack.join(", ")}].`,
          { kind: "enqueue", targets: [neighbor], label: `push ${neighbor}` },
          [...stack],
          current,
          [6, 7]
        );
      }
    }
  }

  snapshot(
    `DFS complete. Stack empty. All nodes reachable from ${graph.startNode} have been visited.`,
    { kind: "no-op", targets: [] },
    [],
    null,
    [8]
  );

  return {
    id: "dfs",
    name: "Depth-First Search",
    category: "graph",
    description: `Explore as far as possible along each branch from ${graph.startNode} before backtracking, using a stack.`,
    timeComplexity: { best: "O(V+E)", average: "O(V+E)", worst: "O(V+E)" },
    spaceComplexity: "O(V)",
    input: { nodes: graph.nodes, edges: graph.edges },
    steps,
  };
}
