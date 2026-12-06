import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock3,
  Menu,
} from "lucide-react";

import { useCourse } from "@/features/courses/hooks/useCourse";
import { useCourseLessons } from "@/features/lessons/hooks/useCourseLessons";
import { useCourseProgress } from "@/features/progress/hooks/useCourseProgress";

import LessonContentRenderer from "@/features/lessons/components/LessonContentRenderer";

import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

export default function LearningPage() {
  const { courseId } = useParams();

  const {
    course,
    loading: courseLoading,
    error: courseError,
  } = useCourse(courseId);

  const {
    chapters,
    loading: lessonsLoading,
    error: lessonsError,
  } = useCourseLessons(courseId);

  const { completedLessonIds, toggleLessonCompletion } =
    useCourseProgress(courseId);

  const completedLessonSet = new Set(completedLessonIds);

  const [activeLesson, setActiveLesson] = useState(0);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expandedChapters, setExpandedChapters] = useState<number[]>([0]);

  const allLessons = chapters.flatMap((chapter) => chapter.lessons);
  const totalLessons = allLessons.length;
  const activeLessonData = allLessons[activeLesson];

  const progress =
    totalLessons > 0
      ? (completedLessonIds.length / totalLessons) * 100
      : 0;

  const getChapterStart = (chapterIndex: number) =>
    chapters
      .slice(0, chapterIndex)
      .reduce((sum, chapter) => sum + chapter.lessons.length, 0);

  const activeChapterIndex = chapters.findIndex((chapter, index) => {
    const start = getChapterStart(index);

    return (
      activeLesson >= start &&
      activeLesson < start + chapter.lessons.length
    );
  });

  const activeChapter = chapters[activeChapterIndex];

  const toggleComplete = () => {
    if (activeLessonData) {
      toggleLessonCompletion(activeLessonData.id);
    }
  };

  const goToLesson = (index: number) => {
    if (index >= 0 && index < totalLessons) {
      setActiveLesson(index);

      const targetChapterIndex = chapters.findIndex((chapter, chapterIndex) => {
        const start = getChapterStart(chapterIndex);

        return index >= start && index < start + chapter.lessons.length;
      });

      if (targetChapterIndex >= 0) {
        setExpandedChapters((prev) =>
          prev.includes(targetChapterIndex)
            ? prev
            : [...prev, targetChapterIndex],
        );
      }
    }
  };

  const toggleChapter = (chapterIndex: number) => {
    setExpandedChapters((prev) =>
      prev.includes(chapterIndex)
        ? prev.filter((index) => index !== chapterIndex)
        : [...prev, chapterIndex],
    );
  };

  if (courseLoading || lessonsLoading) {
    return (
      <div className="py-20 text-center text-muted-foreground">
        Loading course...
      </div>
    );
  }

  if (courseError || lessonsError) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-semibold">Something went wrong</h1>

        <p className="mt-3 text-muted-foreground">
          {courseError || lessonsError}
        </p>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-semibold">Course not found</h1>

        <Link to="/" className="mt-4 inline-block text-primary hover:underline">
          Back to Discover
        </Link>
      </div>
    );
  }

  if (totalLessons === 0) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-semibold">{course.title}</h1>

        <p className="mt-3 text-muted-foreground">
          Course content is coming soon.
        </p>

        <Link
          to={`/courses/${course.id}`}
          className="mt-4 inline-block text-primary hover:underline"
        >
          Back to course overview
        </Link>
      </div>
    );
  }

  return (
    <div className="-mx-6 -my-10 flex min-h-[calc(100vh-4rem)]">
      {/* Course sidebar */}
      <AnimatePresence initial={false}>
        {sidebarOpen && (
          <motion.aside
            key="learning-sidebar"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 320, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="shrink-0 overflow-hidden border-r border-border bg-card"
          >
            <div className="w-80">
              {/* Sidebar heading */}
              <div className="p-5">
                <Link
                  to={`/courses/${course.id}`}
                  className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  <ArrowLeft size={16} />
                  Course overview
                </Link>

                <h2 className="mt-5 text-lg font-semibold">{course.title}</h2>

                {/* Course progress */}
                <div className="mt-5">
                  <div className="mb-2 flex justify-between text-xs">
                    <span className="text-muted-foreground">
                      Your progress
                    </span>

                    <span className="font-medium">
                      {Math.round(progress)}%
                    </span>
                  </div>

                  <Progress value={progress} />

                  <p className="mt-2 text-xs text-muted-foreground">
                    {completedLessonIds.length} of {totalLessons} lessons
                    completed
                  </p>
                </div>
              </div>

              <Separator />

              {/* Course content */}
              <div className="p-3">
                <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Course content
                </p>

                <div className="space-y-2">
                  {chapters.map((chapter, chapterIndex) => {
                    const isExpanded =
                      expandedChapters.includes(chapterIndex);

                    const chapterCompleted = chapter.lessons.every((lesson) =>
                      completedLessonSet.has(lesson.id),
                    );

                    const completedInChapter = chapter.lessons.filter(
                      (lesson) => completedLessonSet.has(lesson.id),
                    ).length;

                    const containsActiveLesson =
                      activeChapterIndex === chapterIndex;

                    const chapterStart = getChapterStart(chapterIndex);

                    return (
                      <div
                        key={chapter.id}
                        className={`overflow-hidden rounded-xl border transition-colors ${
                          containsActiveLesson
                            ? "border-primary/30 bg-accent/30"
                            : "border-transparent"
                        }`}
                      >
                        {/* Chapter dropdown */}
                        <button
                          type="button"
                          onClick={() => toggleChapter(chapterIndex)}
                          aria-expanded={isExpanded}
                          className="flex w-full items-center gap-3 px-3 py-3 text-left transition-colors hover:bg-accent/50"
                        >
                          <motion.span
                            animate={{ rotate: isExpanded ? 0 : -90 }}
                            transition={{ duration: 0.2 }}
                            className="shrink-0 text-muted-foreground"
                          >
                            <ChevronDown size={17} />
                          </motion.span>

                          <div className="min-w-0 flex-1">
                            <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                              Chapter {chapterIndex + 1}
                            </span>

                            <span className="mt-1 block text-sm font-medium text-foreground">
                              {chapter.title}
                            </span>

                            <span className="mt-1 block text-xs text-muted-foreground">
                              {completedInChapter} / {chapter.lessons.length}{" "}
                              lessons
                            </span>
                          </div>

                          {chapterCompleted && (
                            <Check
                              size={16}
                              className="shrink-0 text-green-500"
                            />
                          )}
                        </button>

                        {/* Expandable lessons */}
                        <AnimatePresence initial={false}>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="space-y-1 px-2 pb-2">
                                {chapter.lessons.map((lesson, lessonIndex) => {
                                  const globalIndex =
                                    chapterStart + lessonIndex;

                                  const isActive =
                                    activeLesson === globalIndex;

                                  const isCompleted =
                                    completedLessonSet.has(lesson.id);

                                  return (
                                    <button
                                      key={lesson.id}
                                      type="button"
                                      onClick={() => goToLesson(globalIndex)}
                                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition-colors ${
                                        isActive
                                          ? "bg-primary text-primary-foreground shadow-sm"
                                          : "text-muted-foreground hover:bg-accent hover:text-foreground"
                                      }`}
                                    >
                                      {isCompleted ? (
                                        <Check
                                          size={15}
                                          className={`shrink-0 ${
                                            isActive
                                              ? "text-primary-foreground"
                                              : "text-green-500"
                                          }`}
                                        />
                                      ) : (
                                        <Circle
                                          size={15}
                                          className="shrink-0"
                                        />
                                      )}

                                      <span className="min-w-0 flex-1">
                                        {lesson.title}
                                      </span>

                                      {isActive && (
                                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-current" />
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main learning area */}
      <main className="min-w-0 flex-1">
        {/* Header */}
        <header className="flex h-16 items-center justify-between border-b border-border px-6">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen((prev) => !prev)}
            >
              <Menu size={19} />
            </Button>

            <span className="hidden text-sm text-muted-foreground sm:inline">
              {course.title}
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Clock3 size={16} />
            Learning mode
          </div>
        </header>

        {/* Lesson content */}
        <div className="w-full px-4 py-8 sm:px-6 sm:py-10 lg:px-10 xl:px-12">
          <div className="mb-4 text-sm text-muted-foreground">
            {activeChapter?.title}
          </div>

          <div className="mb-8 text-sm text-muted-foreground">
            Lesson {activeLesson + 1} of {totalLessons}
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {activeLessonData.title}
          </h1>

          <Separator className="my-8" />

          <LessonContentRenderer blocks={activeLessonData.blocks} />

          {/* Lesson navigation */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <Button
              variant="outline"
              onClick={() => goToLesson(activeLesson - 1)}
              disabled={activeLesson === 0}
            >
              <ChevronLeft size={17} />
              Previous
            </Button>

            <Button
              variant={
                completedLessonSet.has(activeLessonData.id)
                  ? "outline"
                  : "secondary"
              }
              onClick={toggleComplete}
            >
              <Check size={17} />

              {completedLessonSet.has(activeLessonData.id)
                ? "Mark as incomplete"
                : "Mark as complete"}
            </Button>

            <Button
              onClick={() => goToLesson(activeLesson + 1)}
              disabled={activeLesson === totalLessons - 1}
            >
              Next lesson
              <ChevronRight size={17} />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}