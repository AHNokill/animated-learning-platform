export type AnimationLibraryItem = {
  id: string;
  title: string;
  description: string;
  category: string;
  duration: string;
  updatedAt: string;
  objectCount: number;
  color: string;
};

export const mockAnimationLibrary: AnimationLibraryItem[] = [
  {
    id: "binary-search",
    title: "Binary Search",
    description: "A visual explanation of binary search on a sorted array.",
    category: "Algorithms",
    duration: "00:24",
    updatedAt: "2026-12-05",
    objectCount: 12,
    color: "from-blue-500/30 to-cyan-500/10",
  },
  {
    id: "merge-sort",
    title: "Merge Sort",
    description: "Visualizing the divide-and-conquer sorting process.",
    category: "Algorithms",
    duration: "00:42",
    updatedAt: "2026-12-03",
    objectCount: 18,
    color: "from-violet-500/30 to-purple-500/10",
  },
  {
    id: "bfs",
    title: "Breadth-First Search",
    description: "How BFS explores a graph level by level.",
    category: "Graph Theory",
    duration: "00:35",
    updatedAt: "2026-11-29",
    objectCount: 15,
    color: "from-teal-500/30 to-emerald-500/10",
  },
];
