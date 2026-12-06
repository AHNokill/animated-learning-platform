import type { TextBlock } from "../types";

type Props = {
  block: TextBlock;
};

export default function TextBlockRenderer({ block }: Props) {
  return (
    <section className="space-y-3">
      {block.heading && (
        <h2 className="text-xl font-semibold tracking-tight">
          {block.heading}
        </h2>
      )}

      <p className="whitespace-pre-line text-base leading-7 text-muted-foreground">
        {block.content}
      </p>
    </section>
  );
}