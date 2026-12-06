import type { LessonBlock } from "../types";

import TextBlockRenderer from "./TextBlockRenderer";
import ImageBlockRenderer from "./ImageBlockRenderer";
import QuizBlockRenderer from "./QuizBlockRenderer";
import AnimationBlockRenderer from "./AnimationBlockRenderer";
import PlaygroundBlockRenderer from "./PlaygroundBlockRenderer";

type Props = {
  blocks: LessonBlock[];
};

function renderBlock(block: LessonBlock) {
  switch (block.type) {
    case "text":
      return <TextBlockRenderer block={block} />;

    case "image":
      return <ImageBlockRenderer block={block} />;

    case "quiz":
      return <QuizBlockRenderer block={block} />;

    case "animation":
      return <AnimationBlockRenderer block={block} />;

    case "playground":
      return <PlaygroundBlockRenderer block={block} />;

    default: {
      const exhaustiveCheck: never = block;
      return exhaustiveCheck;
    }
  }
}

export default function LessonContentRenderer({ blocks }: Props) {
  return (
    <div className="space-y-10">
      {blocks.map((block) => (
        <div key={block.id}>{renderBlock(block)}</div>
      ))}
    </div>
  );
}