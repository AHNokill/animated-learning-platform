import { mockLessonContent } from "../data/mockLessonContent";
import type { Chapter } from "../types";

// This is the only layer that knows where lesson content comes from.
// Later, replace the mock data with requests to the FastAPI backend.

export async function getCourseLessons(
  courseId: string
): Promise<Chapter[]> {
  return mockLessonContent[courseId] ?? [];
}
