import { useEffect, useState } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Shuffle,
  Network,
  Search,
  Hammer,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  buildSegmentTree,
  buildRangeSumQuerySteps,
} from "../engines/segmentTree";
import type { SegmentTreeStep, SegmentTreeNode } from "../types";
import SegmentTreeVisualizer from "./SegmentTreeVisualizer";

const initialValues = [2, 4, 1, 7, 3, 8, 5, 6];

type AnimationMode = "build" | "query";

export default function SegmentTreePlayer() {
  const [values, setValues] = useState(initialValues);
  const [elementCount, setElementCount] = useState(8);

  const [tree, setTree] = useState<SegmentTreeNode[]>([]);
  const [hasBuiltTree, setHasBuiltTree] = useState(false);

  // Construction animation state
  const [buildSteps, setBuildSteps] = useState<SegmentTreeStep[]>([]);
  const [buildCurrentStep, setBuildCurrentStep] = useState(0);

  // Query animation state
  const [querySteps, setQuerySteps] = useState<SegmentTreeStep[]>([]);
  const [queryCurrentStep, setQueryCurrentStep] = useState(0);

  // Current page
  const [mode, setMode] = useState<AnimationMode>("build");

  // Playback
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(800);

  // Query input
  const [queryLeft, setQueryLeft] = useState(2);
  const [queryRight, setQueryRight] = useState(5);
  const [queryError, setQueryError] = useState("");

  const activeSteps = mode === "build" ? buildSteps : querySteps;

  const currentStep =
    mode === "build" ? buildCurrentStep : queryCurrentStep;

  const step =
    mode === "build"
      ? buildSteps[buildCurrentStep]
      : querySteps.length > 0
        ? querySteps[queryCurrentStep]
        : buildSteps[buildSteps.length - 1];

  const validQuery =
    Number.isInteger(queryLeft) &&
    Number.isInteger(queryRight) &&
    queryLeft >= 0 &&
    queryRight < values.length &&
    queryLeft <= queryRight;

  // Playback: one timeout per step.
  // Changing the current step schedules exactly one new timeout.
  useEffect(() => {
    if (!isPlaying || activeSteps.length === 0) return;

    const timer = window.setTimeout(() => {
      const nextStep = currentStep + 1;

      if (nextStep >= activeSteps.length) {
        setIsPlaying(false);
        return;
      }

      if (mode === "build") {
        setBuildCurrentStep(nextStep);
      } else {
        setQueryCurrentStep(nextStep);
      }

      if (nextStep === activeSteps.length - 1) {
        setIsPlaying(false);
      }
    }, speed);

    return () => window.clearTimeout(timer);
  }, [isPlaying, currentStep, activeSteps.length, mode, speed]);

  // Stop playback and clear both animations when the input changes.
  const clearTree = () => {
    setIsPlaying(false);

    setTree([]);

    setBuildSteps([]);
    setBuildCurrentStep(0);

    setQuerySteps([]);
    setQueryCurrentStep(0);

    setHasBuiltTree(false);
    setMode("build");

    setQueryError("");
  };

  const updateElementCount = (count: number) => {
    const safeCount = Math.max(1, Math.min(16, count));

    setElementCount(safeCount);

    setValues((previous) => {
      const updated = [...previous];

      while (updated.length < safeCount) {
        updated.push(0);
      }

      return updated.slice(0, safeCount);
    });

    setQueryLeft(0);
    setQueryRight(Math.min(5, safeCount - 1));

    clearTree();
  };

  const updateValue = (index: number, value: string) => {
    const parsed = Number(value);

    setValues((previous) =>
      previous.map((item, i) =>
        i === index
          ? value === "" || !Number.isFinite(parsed)
            ? 0
            : parsed
          : item,
      ),
    );

    clearTree();
  };

  const generateRandomArray = () => {
    const randomValues = Array.from(
      { length: elementCount },
      () => Math.floor(Math.random() * 20) + 1,
    );

    setValues(randomValues);
    clearTree();
  };

  // Build the tree and prepare the construction animation.
  const buildTree = () => {
    const generatedSteps = buildSegmentTree(values);
    const finalTree = generatedSteps[generatedSteps.length - 1]?.tree ?? [];

    setIsPlaying(false);

    setTree(finalTree);

    setBuildSteps(generatedSteps);
    setBuildCurrentStep(0);

    setQuerySteps([]);
    setQueryCurrentStep(0);

    setMode("build");
    setHasBuiltTree(true);
    setQueryError("");
  };

  // Run a query on the existing tree.
  const runQuery = () => {
    if (!hasBuiltTree || !validQuery) return;

    const generatedQuerySteps = buildRangeSumQuerySteps(
      tree,
      queryLeft,
      queryRight,
    );

    if (generatedQuerySteps.length === 0) {
      setQueryError("Unable to execute this query.");
      return;
    }

    setIsPlaying(false);

    setQuerySteps(generatedQuerySteps);
    setQueryCurrentStep(0);

    setQueryError("");
  };

  // Switch pages without resetting either animation.
  const changeMode = (newMode: AnimationMode) => {
    setIsPlaying(false);
    setMode(newMode);
    setQueryError("");
  };

  const nextStep = () => {
    if (mode === "build") {
      setBuildCurrentStep((current) =>
        Math.min(current + 1, buildSteps.length - 1),
      );
    } else {
      setQueryCurrentStep((current) =>
        Math.min(current + 1, querySteps.length - 1),
      );
    }
  };

  const previousStep = () => {
    if (mode === "build") {
      setBuildCurrentStep((current) => Math.max(current - 1, 0));
    } else {
      setQueryCurrentStep((current) => Math.max(current - 1, 0));
    }
  };

  const reset = () => {
    setIsPlaying(false);

    if (mode === "build") {
      setBuildCurrentStep(0);
    } else {
      setQueryCurrentStep(0);
    }
  };

  const togglePlayback = () => {
    if (activeSteps.length === 0) return;

    if (isPlaying) {
      setIsPlaying(false);
      return;
    }

    // Restart from the beginning if the animation has finished.
    if (currentStep >= activeSteps.length - 1) {
      if (mode === "build") {
        setBuildCurrentStep(0);
      } else {
        setQueryCurrentStep(0);
      }
    }

    setIsPlaying(true);
  };

  const renderArray = (highlightRange: boolean) => (
    <div className="flex flex-wrap gap-1.5">
      {values.map((value, index) => {
        const isInRange =
          highlightRange && index >= queryLeft && index <= queryRight;

        return (
          <div
            key={index}
            className={`flex h-11 w-11 flex-col items-center justify-center rounded-lg border transition-colors ${
              isInRange
                ? "border-primary bg-primary/10"
                : "border-border bg-background"
            }`}
          >
            <span className="text-sm font-semibold">{value}</span>
            <span className="text-[9px] text-muted-foreground">{index}</span>
          </div>
        );
      })}
    </div>
  );

  const renderPlayback = () => {
    if (activeSteps.length === 0) return null;

    return (
      <div className="space-y-3 rounded-lg border border-border bg-muted/20 p-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium">Animation Progress</span>

          <span className="text-muted-foreground">
            {currentStep + 1} / {activeSteps.length}
          </span>
        </div>

        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all"
            style={{
              width: `${((currentStep + 1) / activeSteps.length) * 100}%`,
            }}
          />
        </div>

        <div className="flex items-center justify-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={reset}
            title="Reset"
          >
            <RotateCcw size={15} />
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={previousStep}
            disabled={currentStep === 0}
            title="Previous step"
          >
            <SkipBack size={15} />
          </Button>

          <Button
            size="icon"
            onClick={togglePlayback}
            title={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? <Pause size={16} /> : <Play size={16} />}
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={nextStep}
            disabled={currentStep === activeSteps.length - 1}
            title="Next step"
          >
            <SkipForward size={15} />
          </Button>
        </div>

        <div className="space-y-2 border-t border-border pt-3">
          <div className="flex items-center justify-between">
            <label
              htmlFor="animation-speed"
              className="text-xs text-muted-foreground"
            >
              Playback speed
            </label>

            <span className="text-xs font-medium">
              {(speed / 1000).toFixed(1)}s
            </span>
          </div>

          <input
            id="animation-speed"
            type="range"
            min={200}
            max={2000}
            step={100}
            value={speed}
            onChange={(event) => setSpeed(Number(event.target.value))}
            className="w-full accent-primary"
          />
        </div>
      </div>
    );
  };

  return (
    <section className="space-y-5 rounded-xl border border-border bg-card p-4 sm:p-5 [overflow-anchor:none]">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Network size={20} className="text-primary" />
            <h2 className="text-lg font-semibold">Segment Tree Visualizer</h2>
          </div>

          <p className="mt-1 text-sm text-muted-foreground">
            Build a tree and explore range sum queries.
          </p>
        </div>

        {hasBuiltTree && (
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            Tree built
          </span>
        )}
      </div>

      {/* Page Navigation */}
      <div className="grid grid-cols-2 gap-2 rounded-lg bg-muted/40 p-1">
        <button
          onClick={() => changeMode("build")}
          className={`flex items-center justify-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
            mode === "build"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Hammer size={16} />
          Build Tree
        </button>

        <button
          onClick={() => hasBuiltTree && changeMode("query")}
          disabled={!hasBuiltTree}
          className={`flex items-center justify-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-40 ${
            mode === "query"
              ? "bg-background text-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <Search size={16} />
          Range Query
        </button>
      </div>

      {/* BUILD PAGE */}
      {mode === "build" && (
        <div className="space-y-4">
          {/* Input Configuration */}
          <div className="space-y-3 rounded-lg border border-border bg-muted/20 p-3 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-sm font-semibold">Input Configuration</h3>

              <div className="flex items-center gap-2">
                <label className="text-xs text-muted-foreground">
                  Elements
                </label>

                <input
                  type="number"
                  min={1}
                  max={16}
                  step={1}
                  value={elementCount}
                  onChange={(event) =>
                    updateElementCount(Number(event.target.value) || 1)
                  }
                  className="h-9 w-16 rounded-md border border-border bg-background px-2 text-center text-sm outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">
                  Array elements
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {values.map((value, index) => (
                    <div key={index} className="w-11">
                      <input
                        type="number"
                        value={value}
                        onChange={(event) =>
                          updateValue(index, event.target.value)
                        }
                        aria-label={`Array element ${index}`}
                        className="h-10 w-full rounded-md border border-border bg-background text-center text-sm font-semibold outline-none focus:ring-2 focus:ring-ring"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={generateRandomArray}
                >
                  <Shuffle size={14} />
                  Random
                </Button>

                <Button size="sm" onClick={buildTree}>
                  <Network size={14} />
                  {hasBuiltTree ? "Rebuild Tree" : "Build Tree"}
                </Button>
              </div>
            </div>
          </div>

          {/* Construction Visualization */}
          {hasBuiltTree && step && (
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
              <div className="min-w-0 space-y-3">
                <h3 className="text-sm font-semibold">Tree Visualization</h3>

                {renderArray(false)}

                <SegmentTreeVisualizer step={step} />
              </div>

              <aside className="space-y-3">
                <div className="space-y-2 rounded-lg border border-border bg-muted/20 p-3">
                  <h3 className="text-sm font-semibold">Construction</h3>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>

                {renderPlayback()}
              </aside>
            </div>
          )}

          {!hasBuiltTree && (
            <div className="flex min-h-64 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-muted/10 p-8 text-center">
              <Network size={36} className="mb-4 text-muted-foreground/50" />

              <p className="font-medium">Ready to build your tree?</p>

              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Configure your array and click Build Tree to watch its
                construction. After that, you can explore range sum queries.
              </p>
            </div>
          )}
        </div>
      )}

      {/* QUERY PAGE */}
      {mode === "query" && hasBuiltTree && (
        <div className="space-y-4">
          {/* Query Configuration */}
          <div className="flex flex-wrap items-end gap-3 rounded-lg border border-border bg-muted/20 p-3 sm:p-4">
            <div className="mr-auto">
              <h3 className="text-sm font-semibold">Range Sum Query</h3>

              <p className="mt-0.5 text-xs text-muted-foreground">
                Find the sum of elements in an inclusive index range.
              </p>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-muted-foreground">
                Left
              </label>

              <input
                type="number"
                min={0}
                max={values.length - 1}
                step={1}
                value={queryLeft}
                onChange={(event) => setQueryLeft(Number(event.target.value))}
                className="h-9 w-16 rounded-md border border-border bg-background px-2 text-center text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] text-muted-foreground">
                Right
              </label>

              <input
                type="number"
                min={0}
                max={values.length - 1}
                step={1}
                value={queryRight}
                onChange={(event) =>
                  setQueryRight(Number(event.target.value))
                }
                className="h-9 w-16 rounded-md border border-border bg-background px-2 text-center text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </div>

            <Button size="sm" onClick={runQuery} disabled={!validQuery}>
              <Search size={14} />
              Run Query
            </Button>

            {queryError && (
              <p className="w-full text-xs text-destructive">{queryError}</p>
            )}

            {!validQuery && (
              <p className="w-full text-xs text-destructive">
                Enter a valid range between 0 and {values.length - 1}.
              </p>
            )}
          </div>

          {/* Query Visualization */}
          {step && (
            <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
              <div className="min-w-0 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold">Tree Visualization</h3>

                  <span className="text-xs text-muted-foreground">
                    Query [{queryLeft}, {queryRight}]
                  </span>
                </div>

                {renderArray(true)}

                <SegmentTreeVisualizer step={step} />
              </div>

              <aside className="space-y-3">
                <div className="space-y-2 rounded-lg border border-border bg-muted/20 p-3">
                  <h3 className="text-sm font-semibold">Query Operation</h3>

                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {querySteps.length > 0
                      ? step.description
                      : "Your tree is ready. Enter a range and click Run Query to start exploring the range sum operation."}
                  </p>
                </div>

                {querySteps.length > 0 && (
                  <>
                    <div className="min-h-28 rounded-lg border border-primary/30 bg-primary/5 p-3">
                      <p className="text-xs text-muted-foreground">
                        {queryCurrentStep === querySteps.length - 1
                          ? "Final Range Sum"
                          : "Current Sum"}
                      </p>

                      <p className="mt-1 text-3xl font-bold text-primary">
                        {step.result ?? 0}
                      </p>

                      <p className="mt-1 text-xs text-muted-foreground">
                        Indices [{queryLeft}, {queryRight}]
                      </p>
                    </div>

                    {renderPlayback()}
                  </>
                )}
              </aside>
            </div>
          )}
        </div>
      )}
    </section>
  );
}