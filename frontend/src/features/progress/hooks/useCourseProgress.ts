import { useSyncExternalStore } from "react";

import {
  getCourseProgress,
  saveCourseProgress,
  subscribeToProgress,
} from "../api/progressService";

import type { CourseProgress } from "../types";

export function useCourseProgress(courseId?: string) {
  const getSnapshot = () => {
    const progress: CourseProgress = courseId
      ? getCourseProgress(courseId)
      : {
          courseId: "",
          completedLessonIds: [],
        };

    return JSON.stringify(progress);
  };

  const progress = JSON.parse(
    useSyncExternalStore(
      subscribeToProgress,
      getSnapshot,
      getSnapshot,
    ),
  ) as CourseProgress;

  const toggleLessonCompletion = (lessonId: string) => {
    if (!courseId) return;

    const currentProgress = getCourseProgress(courseId);

    const completedLessonIds = currentProgress.completedLessonIds.includes(
      lessonId,
    )
      ? currentProgress.completedLessonIds.filter((id) => id !== lessonId)
      : [...currentProgress.completedLessonIds, lessonId];

    saveCourseProgress({
      courseId,
      completedLessonIds,
    });
  };

  return {
    completedLessonIds: progress.completedLessonIds,
    toggleLessonCompletion,
  };
}
