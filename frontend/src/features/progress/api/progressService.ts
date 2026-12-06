import type { CourseProgress } from "../types";

const STORAGE_KEY = "learning-platform-progress";
const PROGRESS_EVENT = "learning-platform-progress-updated";

function getAllProgress(): Record<string, CourseProgress> {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

export function getCourseProgress(courseId: string): CourseProgress {
  const allProgress = getAllProgress();

  return (
    allProgress[courseId] ?? {
      courseId,
      completedLessonIds: [],
    }
  );
}

export function saveCourseProgress(progress: CourseProgress): void {
  const allProgress = getAllProgress();

  allProgress[progress.courseId] = progress;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(allProgress));

  window.dispatchEvent(new Event(PROGRESS_EVENT));
}

export function subscribeToProgress(callback: () => void): () => void {
  window.addEventListener(PROGRESS_EVENT, callback);
  window.addEventListener("storage", callback);

  return () => {
    window.removeEventListener(PROGRESS_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}