import { useEffect, useState } from "react";
import { getCourseLessons } from "../api/lessonService";
import type { Chapter } from "../types";

type UseCourseLessonsResult = {
  chapters: Chapter[];
  loading: boolean;
  error: string | null;
};

export function useCourseLessons(
  courseId: string | undefined
): UseCourseLessonsResult {
  const [chapters, setChapters] = useState<Chapter[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadLessons() {
      if (!courseId) {
        setChapters([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);

        const data = await getCourseLessons(courseId);

        if (!cancelled) {
          setChapters(data);
        }
      } catch {
        if (!cancelled) {
          setError("Failed to load course lessons.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadLessons();

    return () => {
      cancelled = true;
    };
  }, [courseId]);

  return { chapters, loading, error };
}
