export type TextBlock = {
  id: string;
  type: "text";
  heading?: string;
  content: string;
};

export type ImageBlock = {
  id: string;
  type: "image";
  src: string;
  alt: string;
  caption?: string;
};

export type AnimationBlock = {
  id: string;
  type: "animation";
  animationId: string;
};

export type PlaygroundBlock = {
  id: string;
  type: "playground";
  playgroundId: string;
};

export type QuizBlock = {
  id: string;
  type: "quiz";
  question: string;
  options: string[];
  correctOption: number;
  explanation: string;
};

export type LessonBlock =
  | TextBlock
  | ImageBlock
  | AnimationBlock
  | PlaygroundBlock
  | QuizBlock;

export type Lesson = {
  id: string;
  title: string;
  blocks: LessonBlock[];
};

export type Chapter = {
  id: string;
  title: string;
  lessons: Lesson[];
};