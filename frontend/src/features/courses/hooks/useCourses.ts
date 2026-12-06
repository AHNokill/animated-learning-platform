import { useEffect, useState } from "react";
import { getCourses } from "../api/courseService";
import type { Course } from "../types";

type UseCoursesResult = {
  courses: Course[];
  categories: string[];
  loading: boolean;
  error: string | null;
};

export function useCourses(): UseCoursesResult {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadCourses() {
      try {
        setLoading(true);
        setError(null);

        const data = await getCourses();

        if (!cancelled) {
          setCourses(data);
        }
      } catch {
        if (!cancelled) {
          setError("Failed to load courses.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadCourses();

    return () => {
      cancelled = true;
    };
  }, []);

  const categories = [
    "All",
    ...Array.from(new Set(courses.map((course) => course.category))),
  ];

  return {
    courses,
    categories,
    loading,
    error,
  };
}
