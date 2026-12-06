import type { SegmentTreeStep } from "../types";

type Props = {
  step: SegmentTreeStep;
};

const NODE_WIDTH = 64;
const NODE_HEIGHT = 56;
const LEVEL_HEIGHT = 100;
const HORIZONTAL_SPACING = 72;

export default function SegmentTreeVisualizer({ step }: Props) {
  const nodes = step.tree;

  if (nodes.length === 0) {
    return (
      <div className="flex min-h-75 items-center justify-center rounded-xl border border-border bg-card">
        <div className="text-center">
          <div className="mx-auto mb-3 h-12 w-12 rounded-full border-2 border-dashed border-muted-foreground/30" />
          <p className="text-sm font-medium">Empty Segment Tree</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Start the animation to build the tree.
          </p>
        </div>
      </div>
    );
  }

  const nodeMap = new Map(
    nodes.map((node) => [node.id, node]),
  );

  const positions = new Map<
    number,
    { x: number; y: number }
  >();

  let nextLeafPosition = 0;

  function calculatePositions(nodeId: number, depth: number): number {
    const node = nodeMap.get(nodeId);

    if (!node) return 0;

    const leftNode = node.left;
    const rightNode = node.right;

    let x: number;

    if (leftNode === undefined && rightNode === undefined) {
      x = nextLeafPosition * HORIZONTAL_SPACING + HORIZONTAL_SPACING / 2;
      nextLeafPosition++;
    } else {
      const leftX =
        leftNode !== undefined
          ? calculatePositions(leftNode, depth + 1)
          : 0;

      const rightX =
        rightNode !== undefined
          ? calculatePositions(rightNode, depth + 1)
          : leftX;

      x = (leftX + rightX) / 2;
    }

    positions.set(nodeId, {
      x,
      y: depth * LEVEL_HEIGHT + 45,
    });

    return x;
  }

  calculatePositions(0, 0);

  const activeNodes = new Set(step.activeNodes);
  const completedNodes = new Set(step.completedNodes);

  const width = Math.max(
        nextLeafPosition * HORIZONTAL_SPACING,
        HORIZONTAL_SPACING,
    );
  const height =
    Math.max(...Array.from(positions.values()).map((p) => p.y)) +
    NODE_HEIGHT +
    45;

  return (
    <div className="flex min-h-87.5 w-full items-center justify-center overflow-hidden rounded-xl border border-border bg-card p-4 sm:p-6">
        <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        style={{
            width: `min(100%, ${width}px)`,
            height: "auto",
        }}
        className="block shrink-0"
        >
        {/* Parent-child connections */}
        {nodes.map((node) => {
          const parent = positions.get(node.id);

          if (!parent) return null;

          return [node.left, node.right].map((childId) => {
            if (childId === undefined) return null;

            const child = positions.get(childId);

            if (!child) return null;

            return (
              <line
                key={`${node.id}-${childId}`}
                x1={parent.x}
                y1={parent.y + NODE_HEIGHT / 2}
                x2={child.x}
                y2={child.y - NODE_HEIGHT / 2}
                stroke="currentColor"
                strokeOpacity="0.35"
                strokeWidth="2"
              />
            );
          });
        })}

        {/* Tree nodes */}
        {nodes.map((node) => {
          const position = positions.get(node.id);

          if (!position) return null;

          const isActive = activeNodes.has(node.id);
          const isCompleted = completedNodes.has(node.id);

          const isSkipped = step.skippedNodes?.includes(node.id);

          const fill = isActive
            ? "var(--primary)"
            : isCompleted
                ? "var(--chart-2)"
                : isSkipped
                ? "var(--muted)"
                : "var(--card)";

          const textColor =
            isActive || isCompleted
              ? "var(--primary-foreground)"
              : "var(--foreground)";

          return (
            <g
              key={node.id}
              transform={`translate(${position.x - NODE_WIDTH / 2}, ${position.y - NODE_HEIGHT / 2})`}
            >
              <rect
                width={NODE_WIDTH}
                height={NODE_HEIGHT}
                rx="12"
                fill={fill}
                stroke={
                  isActive
                    ? "var(--primary)"
                    : "var(--border)"
                }
                strokeWidth="2"
              />

              <text
                x={NODE_WIDTH / 2}
                y="20"
                textAnchor="middle"
                fontSize="10"
                fill={textColor}
                opacity="0.8"
              >
                [{node.start}, {node.end}]
              </text>

              <text
                x={NODE_WIDTH / 2}
                y="42"
                textAnchor="middle"
                fontSize="16"
                fontWeight="600"
                fill={textColor}
              >
                {node.sum === null ? "" : node.sum}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}