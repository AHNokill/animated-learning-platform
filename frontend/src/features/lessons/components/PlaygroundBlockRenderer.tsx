import type { PlaygroundBlock } from "../types";
import SQLPlayground from "@/features/playground/components/SQLPlayground";

type Props = {
  block: PlaygroundBlock;
};

export default function PlaygroundBlockRenderer({ block }: Props) {
  if (block.playgroundId === "intro-sql-playground") {
    return <SQLPlayground />;
  }

  return (
    <div className="rounded-xl border border-border bg-card p-6">
      <p className="text-sm text-muted-foreground">
        Playground "{block.playgroundId}" is not available yet. 
      </p>
    </div>
  );
}