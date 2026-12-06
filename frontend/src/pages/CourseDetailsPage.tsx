import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Clock3,
  GraduationCap,
  Play,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

import { useCourse } from "@/features/courses/hooks/useCourse";
import { useCourseLessons } from "@/features/lessons/hooks/useCourseLessons";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function CourseDetailsPage() {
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

  const [expanded, setExpanded] = useState<number[]>([0]);

  const totalLessons = chapters.reduce(
    (sum, chapter) => sum + chapter.lessons.length,
    0,
  );

  const toggleChapter = (index: number) => {
    setExpanded((prev) =>
      prev.includes(index)
        ? prev.filter((item) => item !== index)
        : [...prev, index],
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
        <h1 className="text-2xl font-semibold">Unable to load course</h1>
        <p className="mt-2 text-muted-foreground">
          {courseError || lessonsError}
        </p>
        <Link to="/" className="mt-4 inline-block text-primary hover:underline">
          Back to Discover
        </Link>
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

  return (
    <div className="mx-auto max-w-5xl">
      <Link
        to="/"
        className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft size={16} />
        Back to Discover
      </Link>

      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
          <Badge variant="secondary">{course.category}</Badge>

          <h1 className="mt-4 text-4xl font-bold tracking-tight">
            {course.title}
          </h1>

          <p className="mt-4 text-lg leading-8 text-muted-foreground">
            {course.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-6 text-sm text-muted-foreground">
            <span className="flex items-center gap-2">
              <GraduationCap size={17} />
              {course.level}
            </span>

            <span className="flex items-center gap-2">
              <Clock3 size={17} />
              {course.duration}
            </span>

            <span className="flex items-center gap-2">
              <BookOpen size={17} />
              {totalLessons} lessons
            </span>
          </div>

          <Separator className="my-8" />

          <h2 className="text-2xl font-semibold">Course curriculum</h2>

          <p className="mt-2 text-sm text-muted-foreground">
            Explore the chapters and lessons included in this course.
          </p>

          <div className="mt-6 space-y-3">
            {chapters.length > 0 ? (
              chapters.map((chapter, index) => {
                const isExpanded = expanded.includes(index);

                return (
                  <Card key={chapter.id} className="overflow-hidden">
                    <button
                      onClick={() => toggleChapter(index)}
                      className="flex w-full items-center justify-between p-5 text-left transition-colors hover:bg-accent/50"
                    >
                      <div>
                        <p className="font-semibold">
                          Chapter {index + 1}: {chapter.title}
                        </p>

                        <p className="mt-1 text-sm text-muted-foreground">
                          {chapter.lessons.length} lessons
                        </p>
                      </div>

                      {isExpanded ? (
                        <ChevronDown size={18} />
                      ) : (
                        <ChevronRight size={18} />
                      )}
                    </button>

                    {isExpanded && (
                      <CardContent className="border-t border-border px-5 py-3">
                        {chapter.lessons.map((lesson, lessonIndex) => (
                          <div
                            key={lesson.id}
                            className="flex items-center gap-3 py-3 text-sm"
                          >
                            <Play
                              size={15}
                              className="text-muted-foreground"
                            />

                            <span>{lesson.title}</span>

                            <span className="ml-auto text-xs text-muted-foreground">
                              Lesson {lessonIndex + 1}
                            </span>
                          </div>
                        ))}
                      </CardContent>
                    )}
                  </Card>
                );
              })
            ) : (
              <p className="rounded-lg border border-dashed p-6 text-center text-sm text-muted-foreground">
                No lessons are available for this course yet.
              </p>
            )}
          </div>
        </div>

        <aside>
          <Card className="sticky top-24">
            <CardContent className="p-6">
              <div className="mb-5 flex aspect-video items-center justify-center rounded-xl bg-muted">
                <BookOpen size={48} className="text-muted-foreground" />
              </div>

              <p className="text-sm text-muted-foreground">Instructor</p>
              <p className="mt-1 font-semibold">{course.instructor}</p>

              <Separator className="my-5" />

              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Level</span>
                  <span className="font-medium">{course.level}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration</span>
                  <span className="font-medium">{course.duration}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted-foreground">Lessons</span>
                  <span className="font-medium">{totalLessons}</span>
                </div>
              </div>

              <Link to={`/learn/${course.id}`} className="block">
                <Button className="mt-6 w-full">
                  <CheckCircle2 size={17} />
                  Start Learning
                </Button>
              </Link>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}