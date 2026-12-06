import { mockCourses } from "../data/mockCourses";
import type { Course } from "../types";

// This is the only layer that should know where course data comes from.
// Later, we can replace mockCourses with requests to the FastAPI backend.

export async function getCourses(): Promise<Course[]> {
  return mockCourses;
}

export async function getCourseById(
  courseId: string
): Promise<Course | undefined> {
  return mockCourses.find((course) => course.id === courseId);
}
