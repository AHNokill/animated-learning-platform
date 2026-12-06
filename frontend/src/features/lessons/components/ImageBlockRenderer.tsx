import type { ImageBlock } from "../types";

type Props = {
  block: ImageBlock;
};

export default function ImageBlockRenderer({ block }: Props) {
  return (
    <figure className="space-y-3">
      <img
        src={block.src}
        alt={block.alt}
        className="mx-auto max-h-125 w-full rounded-xl border border-border object-contain"
      />

      {block.caption && (
        <figcaption className="text-center text-sm text-muted-foreground">
          {block.caption}
        </figcaption>
      )}
    </figure>
  );
}