import type {
  SegmentTreeNode,
  SegmentTreeStep,
} from "../types";

export function buildSegmentTree(
  values: number[],
): SegmentTreeStep[] {
  if (values.length === 0) return [];

  const tree: SegmentTreeNode[] = [];
  const steps: SegmentTreeStep[] = [];

  // Phase 1: Build the complete tree structure.

  function buildStructure(start: number, end: number): number {
    const id = tree.length;

    const node: SegmentTreeNode = {
      id,
      start,
      end,
      sum: null,
    };

    tree.push(node);

    if (start !== end) {
      const mid = Math.floor((start + end) / 2);

      node.left = buildStructure(start, mid);
      node.right = buildStructure(mid + 1, end);
    }

    return id;
  }

  buildStructure(0, values.length - 1);

  // Phase 2: Display the complete tree with empty values.

  steps.push({
    description:
      "The complete Segment Tree structure has been created. All nodes are empty.",
    activeNodes: [],
    completedNodes: [],
    tree: tree.map((node) => ({ ...node })),
  });

  // Phase 3: Calculate values from leaves to root.

  function calculateValues(nodeId: number): number {
    const node = tree[nodeId];

    if (node.start === node.end) {
      node.sum = values[node.start];

      steps.push({
        description: `Leaf [${node.start}, ${node.end}] stores ${node.sum}.`,
        activeNodes: [nodeId],
        completedNodes: tree
          .filter((item) => item.sum !== null)
          .map((item) => item.id),
        tree: tree.map((item) => ({ ...item })),
      });

      return node.sum;
    }

    const leftSum = calculateValues(node.left!);
    const rightSum = calculateValues(node.right!);

    node.sum = leftSum + rightSum;

    steps.push({
      description: `Node [${node.start}, ${node.end}] = ${leftSum} + ${rightSum} = ${node.sum}.`,
      activeNodes: [nodeId],
      completedNodes: tree
        .filter((item) => item.sum !== null)
        .map((item) => item.id),
      tree: tree.map((item) => ({ ...item })),
    });

    return node.sum;
  }

  calculateValues(0);

  return steps;
}

export function buildRangeSumQuerySteps(
  tree: SegmentTreeNode[],
  queryLeft: number,
  queryRight: number,
): SegmentTreeStep[] {
  if (
    tree.length === 0 ||
    queryLeft < 0 ||
    queryRight >= Math.max(...tree.map((node) => node.end)) + 1 ||
    queryLeft > queryRight
  ) {
    return [];
  }

  const steps: SegmentTreeStep[] = [];
  const completedNodes = new Set<number>();
  const skippedNodes = new Set<number>();

  let result = 0;

  const snapshot = () => tree.map((node) => ({ ...node }));

  function query(nodeId: number) {
    const node = tree[nodeId];

    // No overlap
    if (node.end < queryLeft || node.start > queryRight) {
      skippedNodes.add(nodeId);

      steps.push({
        description: `Node [${node.start}, ${node.end}] is outside the query range. Skip it.`,
        activeNodes: [],
        completedNodes: [...completedNodes],
        skippedNodes: [...skippedNodes],
        tree: snapshot(),
        result,
        queryRange: [queryLeft, queryRight],
      });

      return;
    }

    // Complete overlap
    if (queryLeft <= node.start && node.end <= queryRight) {
      result += node.sum ?? 0;
      completedNodes.add(nodeId);

      steps.push({
        description: `Node [${node.start}, ${node.end}] is completely inside the query range. Add ${node.sum} to the answer.`,
        activeNodes: [nodeId],
        completedNodes: [...completedNodes],
        skippedNodes: [...skippedNodes],
        tree: snapshot(),
        result,
        queryRange: [queryLeft, queryRight],
      });

      return;
    }

    // Partial overlap
    steps.push({
      description: `Node [${node.start}, ${node.end}] partially overlaps the query range. Explore its children.`,
      activeNodes: [nodeId],
      completedNodes: [...completedNodes],
      skippedNodes: [...skippedNodes],
      tree: snapshot(),
      result,
      queryRange: [queryLeft, queryRight],
    });

    if (node.left !== undefined) {
      query(node.left);
    }

    if (node.right !== undefined) {
      query(node.right);
    }
  }

  query(0);

  steps.push({
    description: `Query complete! The sum of elements from index ${queryLeft} to ${queryRight} is ${result}.`,
    activeNodes: [],
    completedNodes: [...completedNodes],
    skippedNodes: [...skippedNodes],
    tree: snapshot(),
    result,
    queryRange: [queryLeft, queryRight],
  });

  return steps;
}