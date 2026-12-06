import type { Course } from "../types";

export const mockCourses: Course[] = [
  {
    id: "database-fundamentals",
    title: "Database Fundamentals",
    description:
      "Learn relational databases, SQL, database design, and normalization through interactive examples.",
    category: "Databases",
    instructor: "Alex Morgan",
    level: "Beginner",
    duration: "4 hours",
    lessons: 12,
    featured: true,
  },
  {
    id: "segment-trees",
    title: "Understanding Segment Trees",
    description:
      "Master range queries and updates through step-by-step visualizations and interactive animations.",
    category: "Algorithms",
    instructor: "Sarah Chen",
    level: "Advanced",
    duration: "3 hours",
    lessons: 9,
    featured: true,
  },
  {
    id: "python-basics",
    title: "Python for Beginners",
    description:
      "Start programming with Python through practical examples and coding exercises.",
    category: "Programming",
    instructor: "James Wilson",
    level: "Beginner",
    duration: "5 hours",
    lessons: 15,
    featured: false,
  },
  {
    id: "graph-algorithms",
    title: "Graph Algorithms",
    description:
      "Explore graph traversal, shortest paths, and minimum spanning trees.",
    category: "Algorithms",
    instructor: "Emily Davis",
    level: "Intermediate",
    duration: "6 hours",
    lessons: 14,
    featured: false,
  },
  {
    id: "linear-algebra",
    title: "Linear Algebra Essentials",
    description:
      "Understand vectors, matrices, transformations, and their applications.",
    category: "Mathematics",
    instructor: "Daniel Lee",
    level: "Intermediate",
    duration: "7 hours",
    lessons: 18,
    featured: false,
  },
  {
    id: "web-development",
    title: "Modern Web Development",
    description:
      "Learn how modern web applications work, from HTML and CSS to React.",
    category: "Programming",
    instructor: "Olivia Brown",
    level: "Beginner",
    duration: "8 hours",
    lessons: 20,
    featured: false,
  },
];

export const categories = [
  "All",
  "Algorithms",
  "Databases",
  "Programming",
  "Mathematics",
];