import { useMemo, useState } from "react";
import {
  Search,
  Clock3,
  BookOpen,
  ArrowUpRight,
  Sparkles,
  GraduationCap,
  Layers3,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useCourses } from "@/features/courses/hooks/useCourses";

export default function DiscoverPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { courses, categories, loading, error } = useCourses();

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesCategory =
        selectedCategory === "All" || course.category === selectedCategory;

      const query = search.toLowerCase();

      const matchesSearch =
        course.title.toLowerCase().includes(query) ||
        course.description.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [courses, search, selectedCategory]);

  const featuredCourses = courses.filter((course) => course.featured);

  return (
    <div className="discover-page space-y-16 pb-16">
      {/* HERO */}
      <section className="relative isolate overflow-hidden rounded-[2rem] border border-border bg-card px-6 py-9 shadow-2xl sm:px-10 sm:py-11">
        <div className="pointer-events-none absolute -right-20 -top-28 -z-10 h-72 w-72 rounded-full bg-primary/15 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 -z-10 h-64 w-80 rounded-full bg-accent/30 blur-[90px]" />

        <div className="relative max-w-2xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-[10px] font-medium tracking-wider text-primary">
            <Sparkles size={12} />
            YOUR INTERACTIVE LEARNING SPACE
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
              Learn beyond <span className="text-gradient">the ordinary.</span>
            </h1>

            <p className="max-w-lg text-sm leading-6 text-muted-foreground sm:text-base">
              Explore interactive courses, experiment with visual playgrounds,
              and understand complex concepts by doing.
            </p>
          </div>

          <div className="glass-strong flex h-12 max-w-lg items-center gap-3 rounded-xl px-4 transition-all focus-within:border-primary/50">
            <Search size={17} className="shrink-0 text-primary" />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search courses, topics, or skills..."
              className="h-full min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
            />
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <GraduationCap size={13} className="text-primary" />
              Learn at your own pace
            </span>

            <span className="flex items-center gap-1.5">
              <Layers3 size={13} className="text-accent-foreground" />
              Interactive experiences
            </span>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="space-y-5">
        <div>
          <p className="mb-2 text-xs font-medium tracking-[0.2em] text-primary">
            EXPLORE
          </p>

          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Browse categories
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Find something interesting to learn.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => {
            const active = selectedCategory === category;

            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={active}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                  active
                    ? "border-primary bg-primary text-primary-foreground shadow-md shadow-primary/20"
                    : "border-border bg-card text-foreground hover:border-primary/50 hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* FEATURED COURSES */}
      {!loading && !error && featuredCourses.length > 0 && (
        <section className="space-y-6">
          <div>
            <p className="mb-2 text-xs font-medium tracking-[0.2em] text-accent-foreground">
              HANDPICKED FOR YOU
            </p>

            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Featured courses
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Start with our highlighted learning experiences.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {featuredCourses.map((course, index) => (
              <Link
                key={course.id}
                to={`/courses/${course.id}`}
                className="glass glass-hover group relative isolate overflow-hidden rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className={`pointer-events-none absolute -right-20 -top-24 -z-10 h-64 w-64 rounded-full blur-[90px] ${
                    index % 2 === 0 ? "bg-primary/20" : "bg-accent/30"
                  }`}
                />

                <div className="mb-8 flex items-center justify-between">
                  <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
                    {course.category}
                  </span>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-muted text-muted-foreground transition-all group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:text-primary">
                    <ArrowUpRight size={19} />
                  </div>
                </div>

                <h3 className="mb-3 text-2xl font-semibold tracking-tight text-foreground">
                  {course.title}
                </h3>

                <p className="mb-8 max-w-lg text-sm leading-7 text-muted-foreground">
                  {course.description}
                </p>

                <div className="flex flex-wrap items-center gap-5 border-t border-border pt-5 text-xs text-muted-foreground">
                  <span className="flex items-center gap-2">
                    <BookOpen size={15} className="text-primary" />
                    {course.lessons} lessons
                  </span>

                  <span className="flex items-center gap-2">
                    <Clock3 size={15} className="text-primary" />
                    {course.duration}
                  </span>

                  <span className="rounded-full bg-muted px-3 py-1">
                    {course.level}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ALL COURSES */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-xs font-medium tracking-[0.2em] text-primary">
              THE LIBRARY
            </p>

            <h2 className="text-2xl font-semibold tracking-tight text-foreground">
              Explore all courses
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Your next learning experience starts here.
            </p>
          </div>

          <span className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
            {loading ? "Loading..." : `${filteredCourses.length} courses`}
          </span>
        </div>

        {loading ? (
          <div className="glass rounded-3xl px-6 py-16 text-center">
            <div className="mx-auto mb-4 h-7 w-7 animate-spin rounded-full border-2 border-primary/20 border-t-primary" />

            <p className="font-medium text-foreground">
              Loading courses...
            </p>

            <p className="mt-2 text-sm text-muted-foreground">
              Getting your learning library ready.
            </p>
          </div>
        ) : error ? (
          <div className="glass rounded-3xl border border-destructive/20 px-6 py-16 text-center">
            <p className="font-medium text-destructive">
              Unable to load courses
            </p>

            <p className="mt-2 text-sm text-muted-foreground">{error}</p>
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="glass rounded-3xl border-dashed px-6 py-16 text-center">
            <Search size={28} className="mx-auto mb-4 text-primary/60" />

            <p className="font-medium text-foreground">No courses found</p>

            <p className="mt-2 text-sm text-muted-foreground">
              Try another search or category.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCourses.map((course) => (
              <Link
                key={course.id}
                to={`/courses/${course.id}`}
                className="glass glass-hover group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-xs font-medium text-primary">
                    {course.category}
                  </span>

                  <ArrowUpRight
                    size={17}
                    className="text-muted-foreground transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                  />
                </div>

                <h3 className="mb-2 text-lg font-semibold tracking-tight text-foreground">
                  {course.title}
                </h3>

                <p className="mb-7 line-clamp-2 text-sm leading-6 text-muted-foreground">
                  {course.description}
                </p>

                <div className="flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                  <span className="max-w-[60%] truncate">
                    {course.instructor}
                  </span>

                  <span>{course.duration}</span>
                </div>

                <div className="pointer-events-none absolute -bottom-16 -right-16 h-32 w-32 rounded-full bg-primary/10 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}