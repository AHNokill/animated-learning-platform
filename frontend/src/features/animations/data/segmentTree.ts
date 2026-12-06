import type { SegmentTreeAnimation } from "../types";
import { buildSegmentTree } from "../engines/segmentTree";

const initialArray = [2, 4, 1, 7, 3, 8, 5, 6];

export const segmentTreeAnimation: SegmentTreeAnimation = {
  id: "segment-tree-introduction",
  initialArray,
  steps: buildSegmentTree(initialArray),
};