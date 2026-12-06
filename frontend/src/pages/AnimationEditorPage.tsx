import { useParams } from "react-router-dom";
import AnimationStudio from "@/features/animations/components/editor/AnimationStudio";

export default function AnimationEditorPage() {
  const { animationId } = useParams();

  return <AnimationStudio animationId={animationId} />;
}