export type Course = {
  id: string;
  title: string;
  description: string;
  category: string;
  instructor: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  lessons: number;
  featured: boolean;
};
