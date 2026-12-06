export type SegmentTreeNode = {
  id: number;
  start: number;
  end: number;
  sum: number | null;
  left?: number;
  right?: number;
};

export type SegmentTreeStep = {
  description: string;
  activeNodes: number[];
  completedNodes: number[];
  skippedNodes?: number[];
  tree: SegmentTreeNode[];
  result?: number;
  queryRange?: [number, number];
};

export type SegmentTreeAnimation = {
  id: string;
  initialArray: number[];
  steps: SegmentTreeStep[];
};