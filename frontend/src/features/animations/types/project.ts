export type AnimationObjectType =
  | "text"
  | "rectangle"
  | "circle"
  | "line"
  | "arrow";

export type AnimationAction =
  | "appear"
  | "disappear"
  | "move"
  | "rotate"
  | "scale"
  | "fade";

export type EasingType =
  | "linear"
  | "easeIn"
  | "easeOut"
  | "easeInOut";

export type AnimationObjectBase = {
  id: string;
  name: string;
  type: AnimationObjectType;

  // Position represents the object's center.
  x: number;
  y: number;

  width: number;
  height: number;

  rotation: number;
  opacity: number;

  visible: boolean;
  locked: boolean;
  zIndex: number;
};

export type TextObject = AnimationObjectBase & {
  type: "text";
  text: string;
  fontSize: number;
  fontFamily: string;
  fontWeight: "normal" | "bold";
  color: string;
  align: "left" | "center" | "right";
};

export type RectangleObject = AnimationObjectBase & {
  type: "rectangle";
  fill: string;
  stroke: string;
  strokeWidth: number;
  cornerRadius: number;
};

export type CircleObject = AnimationObjectBase & {
  type: "circle";
  fill: string;
  stroke: string;
  strokeWidth: number;
};

export type LineObject = AnimationObjectBase & {
  type: "line";
  points: number[];
  stroke: string;
  strokeWidth: number;
};

export type ArrowObject = AnimationObjectBase & {
  type: "arrow";
  points: number[];
  stroke: string;
  strokeWidth: number;
  pointerLength: number;
  pointerWidth: number;
};

export type AnimationObject =
  | TextObject
  | RectangleObject
  | CircleObject
  | LineObject
  | ArrowObject;

export type AnimationClip = {
  id: string;
  objectId: string;

  action: AnimationAction;

  startTime: number;
  duration: number;

  easing: EasingType;

  // Target values for actions such as move, rotate, scale and fade.
  properties?: {
    x?: number;
    y?: number;
    rotation?: number;
    scaleX?: number;
    scaleY?: number;
    opacity?: number;
  };
};

export type AnimationScene = {
  id: string;
  name: string;

  width: number;
  height: number;

  background: string;

  objects: AnimationObject[];
  clips: AnimationClip[];
};

export type AnimationProject = {
  id: string;
  title: string;
  description: string;

  version: 1;

  createdAt: string;
  updatedAt: string;

  scenes: AnimationScene[];
};
