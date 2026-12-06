import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Plus,
  Search,
  Clock3,
  Layers3,
  MoreHorizontal,
  Play,
  Sparkles,
} from "lucide-react";

import {
  mockAnimationLibrary,
  type AnimationLibraryItem,
} from "@/features/animations/data/mockAnimationLibrary";

export default function AnimationLibraryPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(mockAnimationLibrary.map((item) => item.category)),
  ];

  const filteredAnimations = useMemo(() => {
    const query = search.toLowerCase();

    return mockAnimationLibrary.filter((animation) => {
      const matchesSearch =
        animation.title.toLowerCase().includes(query) ||
        animation.description.toLowerCase().includes(query);

      const matchesCategory =
        category === "All" || animation.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <div className="space-y-10 pb-12">
      <section className="relative overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm sm:p-10">
        <div className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 right-1/3 h-64 w-64 rounded-full bg-accent/40 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-7 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary">
              <Sparkles size={14} />
              PROFESSOR WORKSPACE
            </div>

            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              My Animations
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              Create visual explanations, organize your animations, and reuse
              them across your courses and lessons.
            </p>
          </div>

          <Link
            to="/animations/new"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-opacity hover:opacity-90"
          >
            <Plus size={18} />
            Create animation
          </Link>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">
              Your animation library
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage and reuse your educational animations.
            </p>
          </div>

          <span className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground">
            {filteredAnimations.length} animations
          </span>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="flex h-11 flex-1 items-center gap-3 rounded-xl border border-border bg-card px-4 focus-within:border-primary/50">
            <Search size={17} className="shrink-0 text-muted-foreground" />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search animations..."
              className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={category === item}
                className={`rounded-xl border px-4 py-2 text-sm font-medium transition-colors ${
                  category === item
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {filteredAnimations.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {filteredAnimations.map((animation) => (
              <AnimationCard
                key={animation.id}
                animation={animation}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
            <Search
              size={28}
              className="mx-auto mb-4 text-muted-foreground"
            />

            <h3 className="font-semibold">No animations found</h3>

            <p className="mt-2 text-sm text-muted-foreground">
              Try another search or select a different category.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

function AnimationCard({
  animation,
}: {
  animation: AnimationLibraryItem;
}) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-md">
      <div
        className={`relative flex aspect-video items-center justify-center overflow-hidden bg-gradient-to-br ${animation.color}`}
      >
        <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] [background-size:24px_24px]" />

        <AnimationThumbnail id={animation.id} />

        <div className="absolute right-3 top-3 rounded-lg border border-white/10 bg-background/80 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur">
          {animation.duration}
        </div>

        <div className="absolute inset-0 flex items-center justify-center bg-background/10 opacity-0 transition-opacity group-hover:opacity-100">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg">
            <Play size={20} fill="currentColor" />
          </div>
        </div>
      </div>

      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <span className="text-xs font-medium text-primary">
              {animation.category}
            </span>

            <h3 className="mt-1 truncate text-lg font-semibold tracking-tight">
              {animation.title}
            </h3>
          </div>

          <button
            type="button"
            aria-label={`More actions for ${animation.title}`}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <MoreHorizontal size={19} />
          </button>
        </div>

        <p className="line-clamp-2 min-h-10 text-sm leading-5 text-muted-foreground">
          {animation.description}
        </p>

        <div className="flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Layers3 size={14} />
            {animation.objectCount} objects
          </span>

          <span className="flex items-center gap-1.5">
            <Clock3 size={14} />
            {animation.updatedAt}
          </span>
        </div>

        <Link
          to={`/animations/${animation.id}/edit`}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-2.5 text-sm font-medium transition-colors hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
        >
          Open animation
        </Link>
      </div>
    </article>
  );
}

function AnimationThumbnail({ id }: { id: string }) {
  if (id === "binary-search") {
    return (
      <div className="relative z-10 flex items-center gap-1.5">
        {[2, 5, 8, 12, 16, 20, 24].map((value, index) => (
          <div
            key={value}
            className={`flex h-10 w-9 items-center justify-center rounded-md border text-xs font-semibold ${
              index === 3
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border/70 bg-card/80 text-foreground"
            }`}
          >
            {value}
          </div>
        ))}
      </div>
    );
  }

  if (id === "merge-sort") {
    return (
      <div className="relative z-10 flex flex-col items-center gap-4">
        <div className="flex gap-2">
          {[8, 3, 6, 2].map((value) => (
            <div
              key={value}
              className="flex h-9 w-9 items-center justify-center rounded-md border border-border/70 bg-card/80 text-sm font-semibold"
            >
              {value}
            </div>
          ))}
        </div>

        <div className="h-5 w-px bg-primary/70" />

        <div className="flex gap-2">
          {[3, 8, 2, 6].map((value, index) => (
            <div
              key={`${value}-${index}`}
              className="flex h-9 w-9 items-center justify-center rounded-md border border-primary/40 bg-primary/10 text-sm font-semibold"
            >
              {value}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 flex items-center gap-5">
      <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-primary bg-card text-xs font-semibold">
        A
      </div>

      <div className="h-px w-8 bg-primary" />

      <div className="flex flex-col gap-3">
        <div className="flex gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/60 bg-card text-xs font-semibold">
            B
          </div>
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-primary/60 bg-card text-xs font-semibold">
            C
          </div>
        </div>
        <div className="flex gap-3">
          <div className="h-7 w-7 rounded-full border border-border bg-card/80" />
          <div className="h-7 w-7 rounded-full border border-border bg-card/80" />
        </div>
      </div>
    </div>
  );
}
