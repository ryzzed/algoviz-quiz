import type { AlgorithmAnimation, GraphNode, GraphEdge, Step } from "../types";

export interface NodePosition {
  x: number; // 0-100 percentage
  y: number;
}

export interface GraphInput {
  nodes: string[];
  edges: [string, string][];
  startNode: string;
  /** Optional layout coordinates for each node id. Used by the app adapter. */
  layout?: Record<string, NodePosition>;
}

export function buildBFSAnimation(graph: GraphInput): AlgorithmAnimation {
  const steps: Step[] = [];
  let stepIdx = 0;

  const visited = new Set<string>();
  const traversedEdges = new Set<string>();
  const edgeKey = (a: string, b: string) => `${a}-${b}`;

  const snapshot = (
    description: string,
    action: Step["action"],
    queue: string[],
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
        : queue.includes(id)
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
      state: { kind: "graph", nodes, edges, frontier: [...queue] },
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
  // Sort neighbors for deterministic order
  for (const [, neighbors] of adj) neighbors.sort();

  const queue: string[] = [graph.startNode];
  visited.add(graph.startNode);

  snapshot(
    `Start BFS from node ${graph.startNode}. Enqueue it and mark as visited. Queue: [${graph.startNode}].`,
    { kind: "enqueue", targets: [graph.startNode], label: `enqueue ${graph.startNode}` },
    [...queue],
    null,
    [1, 2]
  );

  while (queue.length > 0) {
    const current = queue.shift()!;

    snapshot(
      `Dequeue ${current}. Visit it. Queue: [${queue.join(", ") || "empty"}].`,
      { kind: "dequeue", targets: [current], label: `dequeue ${current}` },
      [...queue],
      current,
      [3, 4]
    );

    const neighbors = adj.get(current) ?? [];
    for (const neighbor of neighbors) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
        traversedEdges.add(edgeKey(current, neighbor));

        snapshot(
          `Neighbor ${neighbor} of ${current} is unvisited. Enqueue it. Queue: [${queue.join(", ")}].`,
          { kind: "enqueue", targets: [neighbor], label: `enqueue ${neighbor}` },
          [...queue],
          current,
          [5, 6]
        );
      } else {
        snapshot(
          `Neighbor ${neighbor} of ${current} is already visited — skip.`,
          { kind: "visit", targets: [neighbor], label: `${neighbor} visited` },
          [...queue],
          current,
          [7]
        );
      }
    }
  }

  snapshot(
    `BFS complete. Queue empty. Nodes visited in order from ${graph.startNode}.`,
    { kind: "no-op", targets: [] },
    [],
    null,
    [8]
  );

  return {
    id: "bfs",
    name: "Breadth-First Search",
    category: "graph",
    description: `Explore all nodes reachable from ${graph.startNode} level by level, using a queue.`,
    timeComplexity: { best: "O(V+E)", average: "O(V+E)", worst: "O(V+E)" },
    spaceComplexity: "O(V)",
    input: { nodes: graph.nodes, edges: graph.edges },
    steps,
  };
}
