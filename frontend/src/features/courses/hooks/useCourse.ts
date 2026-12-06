import { useEffect, useState } from "react";
import { getCourseById } from "../api/courseService";
import type { Course } from "../types";

type UseCourseResult = {
  course: Course | null;
  loading: boolean;
  error: string | null;
};

export function useCourse(courseId: string | undefined): UseCourseResult {
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadCourse() {
      if (!courseId) {
        setCourse(null);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const data = await getCourseById(courseId);

        if (!cancelled) {
          setCourse(data ?? null);
        }
      } catch {
        if (!cancelled) {
          setError("Failed to load course.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadCourse();

    return () => {
      cancelled = true;
    };
  }, [courseId]);

  return { course, loading, error };
}