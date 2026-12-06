import type { AnimationBlock } from "../types";
import SegmentTreePlayer from "@/features/animations/components/SegmentTreePlayer";

type Props = {
  block: AnimationBlock;
};

export default function AnimationBlockRenderer({ block }: Props) {
  if (block.animationId === "segment-tree-introduction") {
    return <SegmentTreePlayer />;
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <p className="text-sm text-muted-foreground">
        Animation "{block.animationId}" is not available yet.
      </p>
    </div>
  );
}