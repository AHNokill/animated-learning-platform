import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CirclePlay,
  Compass,
  GraduationCap,
  Sparkles,
  Trophy,
} from "lucide-react";

import { useCourses } from "@/features/courses/hooks/useCourses";
import { getCourseLessons } from "@/features/lessons/api/lessonService";
import {
  getCourseProgress,
  subscribeToProgress,
} from "@/features/progress/api/progressService";
import type { CourseProgress } from "@/features/progress/types";

type CourseLearningStats = {
  courseId: string;
  totalLessons: number;
  completedLessons: number;
  percentage: number;
};

export default function DashboardPage() {
  const { courses, loading, error } = useCourses();
  const [lessonIdsByCourse, setLessonIdsByCourse] = useState<
    Record<string, string[]>
  >({});

  const progressSnapshot = useSyncExternalStore(
    subscribeToProgress,
    () =>
      JSON.stringify(
        courses.map((course) => getCourseProgress(course.id)),
      ),
    () =>
      JSON.stringify(
        courses.map((course) => getCourseProgress(course.id)),
      ),
  );

  const progressByCourse = useMemo(() => {
    const progress = JSON.parse(progressSnapshot) as CourseProgress[];

    return new Map(
      progress.map((item) => [item.courseId, item.completedLessonIds]),
    );
  }, [progressSnapshot]);

  useEffect(() => {
    let cancelled = false;

    async function loadLessonIds() {
      try {
        const results = await Promise.all(
          courses.map(async (course) => {
            const chapters = await getCourseLessons(course.id);
            const lessonIds = chapters.flatMap((chapter) =>
              chapter.lessons.map((lesson) => lesson.id),
            );

            return [course.id, lessonIds] as const;
          }),
        );

        if (!cancelled) {
          setLessonIdsByCourse(Object.fromEntries(results));
        }
      } catch {
        if (!cancelled) {
          setLessonIdsByCourse({});
        }
      }
    }

    if (courses.length > 0) {
      loadLessonIds();
    }

    return () => {
      cancelled = true;
    };
  }, [courses]);

  const courseStats = useMemo<CourseLearningStats[]>(() => {
    return courses.map((course) => {
      const lessonIds = lessonIdsByCourse[course.id] ?? [];
      const completedIds = progressByCourse.get(course.id) ?? [];

      const totalLessons = lessonIds.length || course.lessons;

      const completedLessons = lessonIds.length
        ? lessonIds.filter((id) => completedIds.includes(id)).length
        : Math.min(completedIds.length, totalLessons);

      return {
        courseId: course.id,
        totalLessons,
        completedLessons,
        percentage: totalLessons
          ? Math.round((completedLessons / totalLessons) * 100)
          : 0,
      };
    });
  }, [courses, lessonIdsByCourse, progressByCourse]);

  const courseStatsById = useMemo(
    () => new Map(courseStats.map((stats) => [stats.courseId, stats])),
    [courseStats],
  );

  const activeCourses = courses.filter((course) => {
    const stats = courseStatsById.get(course.id);

    return (
      stats &&
      stats.completedLessons > 0 &&
      stats.completedLessons < stats.totalLessons
    );
  });

  const completedCourses = courses.filter((course) => {
    const stats = courseStatsById.get(course.id);

    return stats && stats.percentage === 100;
  });

  const totalCompletedLessons = courseStats.reduce(
    (total, stats) => total + stats.completedLessons,
    0,
  );

  const totalStartedLessons = courseStats.reduce(
    (total, stats) =>
      total +
      (stats.completedLessons > 0 ? stats.totalLessons : 0),
    0,
  );

  const overallProgress = totalStartedLessons
    ? Math.round((totalCompletedLessons / totalStartedLessons) * 100)
    : 0;

  const isLoading = loading || (courses.length > 0 && Object.keys(lessonIdsByCourse).length === 0);

  return (
    <div className="space-y-10 pb-12">
      {/* Welcome */}
      <section className="relative overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm sm:p-10">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-accent/40 blur-3xl" />

        <div className="relative z-10 max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary">
            <Sparkles size={14} />
            YOUR LEARNING SPACE
          </div>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Welcome back.
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
            Keep building your knowledge, explore interactive lessons, and
            make progress at your own pace.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
            >
              <Compass size={17} />
              Explore courses
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/profile"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-background/70 px-5 py-3 text-sm font-medium transition-colors hover:bg-accent"
            >
              View profile
            </Link>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-5">
          <h2 className="text-xl font-semibold tracking-tight">
            Your overview
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            A snapshot of your learning progress.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            icon={BookOpen}
            label="Courses in progress"
            value={activeCourses.length}
            description="Courses you've started"
          />

          <StatCard
            icon={CheckCircle2}
            label="Completed lessons"
            value={totalCompletedLessons}
            description="Lessons marked as complete"
          />

          <StatCard
            icon={Trophy}
            label="Completed courses"
            value={completedCourses.length}
            description="Courses finished"
          />

          <StatCard
            icon={GraduationCap}
            label="Overall progress"
            value={`${overallProgress}%`}
            description="Across your started courses"
          />
        </div>
      </section>

      {/* Overall progress */}
      <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-semibold">Learning progress</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Your progress across courses you've started.
            </p>
          </div>

          <span className="text-2xl font-semibold tracking-tight text-primary">
            {overallProgress}%
          </span>
        </div>

        <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500"
            style={{ width: `${overallProgress}%` }}
          />
        </div>

        <div className="mt-3 flex justify-between text-xs text-muted-foreground">
          <span>{totalCompletedLessons} lessons completed</span>
          <span>{totalStartedLessons} lessons in started courses</span>
        </div>
      </section>

      {/* Courses in progress */}
      <section>
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              Continue learning
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Pick up where you left off.
            </p>
          </div>

          <Link
            to="/"
            className="hidden items-center gap-1 text-sm font-medium text-primary transition-colors hover:opacity-75 sm:inline-flex"
          >
            Explore more
            <ArrowRight size={16} />
          </Link>
        </div>

        {error ? (
          <div className="rounded-2xl border border-destructive/20 bg-destructive/5 p-6 text-sm text-destructive">
            {error}
          </div>
        ) : isLoading ? (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="h-48 animate-pulse rounded-2xl bg-muted" />
            <div className="h-48 animate-pulse rounded-2xl bg-muted" />
          </div>
        ) : activeCourses.length > 0 ? (
          <div className="grid gap-4 lg:grid-cols-2">
            {activeCourses.map((course) => {
              const stats = courseStatsById.get(course.id);

              if (!stats) return null;

              return (
                <article
                  key={course.id}
                  className="group rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <span className="text-xs font-medium text-primary">
                        {course.category}
                      </span>

                      <h3 className="mt-2 text-lg font-semibold tracking-tight">
                        {course.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
                        {course.description}
                      </p>
                    </div>

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                      <BookOpen size={21} />
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="mb-2 flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">
                        {stats.completedLessons} of {stats.totalLessons} lessons
                      </span>

                      <span className="font-semibold text-foreground">
                        {stats.percentage}%
                      </span>
                    </div>

                    <div className="h-2 overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary transition-all"
                        style={{ width: `${stats.percentage}%` }}
                      />
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3">
                    <span className="text-xs text-muted-foreground">
                      {course.level} · {course.duration}
                    </span>

                    <Link
                      to={`/learn/${course.id}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary/15"
                    >
                      <CirclePlay size={16} />
                      Continue
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-card/60 px-6 py-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <GraduationCap size={26} />
            </div>

            <h3 className="mt-5 text-lg font-semibold">
              Your learning journey starts here
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
              You haven't completed any lessons yet. Explore the course
              collection and start learning something new.
            </p>

            <Link
              to="/"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              Discover courses
              <ArrowRight size={16} />
            </Link>
          </div>
        )}
      </section>

      {/* Completed courses */}
      {completedCourses.length > 0 && (
        <section>
          <div className="mb-5">
            <h2 className="text-xl font-semibold tracking-tight">
              Completed courses
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Courses you've successfully finished.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {completedCourses.map((course) => (
              <div
                key={course.id}
                className="flex items-center gap-4 rounded-2xl border border-border bg-card p-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                  <Trophy size={20} />
                </div>

                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold">
                    {course.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    All lessons completed
                  </p>
                </div>

                <CheckCircle2
                  size={18}
                  className="ml-auto shrink-0 text-primary"
                />
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

type StatCardProps = {
  icon: React.ElementType;
  label: string;
  value: string | number;
  description: string;
};

function StatCard({
  icon: Icon,
  label,
  value,
  description,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm transition-colors hover:border-primary/25">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-muted-foreground">{label}</span>

        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon size={18} />
        </div>
      </div>

      <p className="mt-4 text-3xl font-semibold tracking-tight">{value}</p>

      <p className="mt-1 text-xs text-muted-foreground">{description}</p>
    </div>
  );
}