import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  Circle as CircleIcon,
  Clock3,
  MousePointer2,
  Play,
  Plus,
  RectangleHorizontal,
  Save,
  Trash2,
  Type,
  Undo2,
  Redo2,
  Layers,
} from "lucide-react";
import {
  Arrow as KonvaArrow,
  Circle,
  Group,
  Layer,
  Rect,
  Stage,
  Text,
} from "react-konva";

import { Button } from "@/components/ui/button";
import type {
  AnimationObject,
  ArrowObject,
  CircleObject,
  RectangleObject,
  TextObject,
} from "@/features/animations/types/project";

const SCENE_WIDTH = 960;
const SCENE_HEIGHT = 540;

const createBaseObject = (name: string, x: number, y: number) => ({
  id: crypto.randomUUID(),
  name,
  x,
  y,
  width: 160,
  height: 80,
  rotation: 0,
  opacity: 1,
  visible: true,
  locked: false,
  zIndex: 0,
});

function createTextObject(): TextObject {
  return {
    ...createBaseObject("Text", 480, 270),
    type: "text",
    text: "Your text",
    fontSize: 36,
    fontFamily: "Geist",
    fontWeight: "bold",
    color: "#183e58",
    align: "center",
  };
}

function createRectangleObject(): RectangleObject {
  return {
    ...createBaseObject("Rectangle", 480, 270),
    type: "rectangle",
    fill: "#168b87",
    stroke: "#11716e",
    strokeWidth: 2,
    cornerRadius: 8,
  };
}

function createCircleObject(): CircleObject {
  return {
    ...createBaseObject("Circle", 480, 270),
    type: "circle",
    fill: "#6366f1",
    stroke: "#4f46e5",
    strokeWidth: 2,
  };
}

function createArrowObject(): ArrowObject {
  return {
    ...createBaseObject("Arrow", 480, 270),
    type: "arrow",
    points: [0, 0, 160, 0],
    stroke: "#183e58",
    strokeWidth: 5,
    pointerLength: 14,
    pointerWidth: 14,
  };
}

type AnimationStudioProps = {
  animationId?: string;
};

export default function AnimationStudio({
  animationId,
}: AnimationStudioProps) {
  const [title, setTitle] = useState("Untitled animation");
  const [objects, setObjects] = useState<AnimationObject[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [canvasWidth, setCanvasWidth] = useState(720);

  const canvasContainerRef = useRef<HTMLDivElement>(null);

  const selectedObject = useMemo(
    () => objects.find((object) => object.id === selectedId),
    [objects, selectedId],
  );

  const scale = canvasWidth / SCENE_WIDTH;

  useEffect(() => {
    const container = canvasContainerRef.current;

    if (!container) return;

    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width;

      if (width) {
        setCanvasWidth(width);
      }
    });

    observer.observe(container);

    return () => observer.disconnect();
  }, []);

  const addObject = (object: AnimationObject) => {
    setObjects((current) => [
      ...current,
      { ...object, zIndex: current.length },
    ]);

    setSelectedId(object.id);
  };

  const updateObject = (
    id: string,
    changes: Partial<AnimationObject>,
  ) => {
    setObjects((current) =>
      current.map((object) =>
        object.id === id
          ? ({ ...object, ...changes } as AnimationObject)
          : object,
      ),
    );
  };

  const updateSelected = (changes: Partial<AnimationObject>) => {
    if (!selectedId) return;

    updateObject(selectedId, changes);
  };

  const deleteSelected = () => {
    if (!selectedId) return;

    setObjects((current) =>
      current.filter((object) => object.id !== selectedId),
    );

    setSelectedId(null);
  };

  const handleDragEnd = (id: string, x: number, y: number) => {
    updateObject(id, { x, y });
  };

  const renderObject = (object: AnimationObject) => {
    if (!object.visible) return null;

    const commonProps = {
      x: object.x,
      y: object.y,
      rotation: object.rotation,
      opacity: object.opacity,
      draggable: !object.locked,
      onClick: () => setSelectedId(object.id),
      onTap: () => setSelectedId(object.id),
      onDragStart: () => setSelectedId(object.id),
    };

    return (
      <Group
        key={object.id}
        {...commonProps}
        onDragEnd={(event) =>
          handleDragEnd(
            object.id,
            event.target.x(),
            event.target.y(),
          )
        }
      >
        {object.type === "rectangle" && (
          <Rect
            x={-object.width / 2}
            y={-object.height / 2}
            width={object.width}
            height={object.height}
            fill={object.fill}
            stroke={object.stroke}
            strokeWidth={object.strokeWidth}
            cornerRadius={object.cornerRadius}
          />
        )}

        {object.type === "circle" && (
          <Circle
            radius={Math.min(object.width, object.height) / 2}
            fill={object.fill}
            stroke={object.stroke}
            strokeWidth={object.strokeWidth}
          />
        )}

        {object.type === "text" && (
          <Text
            x={-object.width / 2}
            y={-object.height / 2}
            width={object.width}
            height={object.height}
            text={object.text}
            fontSize={object.fontSize}
            fontFamily={object.fontFamily}
            fontStyle={object.fontWeight}
            fill={object.color}
            align={object.align}
            verticalAlign="middle"
            wrap="word"
          />
        )}

        {object.type === "arrow" && (
          <KonvaArrow
            x={-object.width / 2}
            y={-object.height / 2}
            points={[0, 0, object.width, 0]}
            stroke={object.stroke}
            fill={object.stroke}
            strokeWidth={object.strokeWidth}
            pointerLength={object.pointerLength}
            pointerWidth={object.pointerWidth}
          />
        )}

        {selectedId === object.id && (
          <Rect
            x={-object.width / 2 - 5}
            y={-object.height / 2 - 5}
            width={object.width + 10}
            height={object.height + 10}
            stroke="#168b87"
            strokeWidth={1.5}
            dash={[6, 4]}
            listening={false}
          />
        )}
      </Group>
    );
  };

  return (
    <div className="mx-auto max-w-[1600px] space-y-5 px-4 py-6 sm:px-6 lg:px-8">
      {/* Page header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <Link
            to="/animations"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft size={16} />
            Back to My Animations
          </Link>

          <div>
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              aria-label="Animation title"
              className="w-full max-w-lg border-0 bg-transparent p-0 text-2xl font-semibold tracking-tight outline-none placeholder:text-muted-foreground focus:ring-0"
              placeholder="Untitled animation"
            />

            <p className="mt-1 text-sm text-muted-foreground">
              {animationId
                ? `Editing animation · ${animationId}`
                : "New animation project"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground sm:inline-flex">
            Draft
          </span>

          <Button variant="outline" size="sm" disabled>
            <Undo2 size={15} />
            Undo
          </Button>

          <Button variant="outline" size="sm" disabled>
            <Redo2 size={15} />
            Redo
          </Button>

          <Button
            size="sm"
            disabled
            title="Project saving will be added in the next step"
          >
            <Save size={15} />
            Save
          </Button>
        </div>
      </div>

      {/* Editor workspace */}
      <div className="grid min-h-[720px] grid-cols-1 overflow-hidden rounded-2xl border border-border bg-card shadow-sm xl:grid-cols-[190px_minmax(0,1fr)_250px]">
        {/* Left toolbar */}
        <aside className="border-b border-border bg-background/60 p-4 xl:border-b-0 xl:border-r">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold">
            <Plus size={16} />
            Add objects
          </div>

          <div className="grid grid-cols-2 gap-2 xl:grid-cols-1">
            <ToolButton
              icon={<Type size={17} />}
              label="Text"
              onClick={() => addObject(createTextObject())}
            />

            <ToolButton
              icon={<RectangleHorizontal size={17} />}
              label="Rectangle"
              onClick={() => addObject(createRectangleObject())}
            />

            <ToolButton
              icon={<CircleIcon size={17} />}
              label="Circle"
              onClick={() => addObject(createCircleObject())}
            />

            <ToolButton
              icon={<ArrowUpRight size={17} />}
              label="Arrow"
              onClick={() => addObject(createArrowObject())}
            />
          </div>

          <div className="mb-3 mt-8 flex items-center gap-2 text-sm font-semibold">
            <Layers size={16} />
            Layers

            <span className="ml-auto text-xs font-normal text-muted-foreground">
              {objects.length}
            </span>
          </div>

          <div className="space-y-1">
            {[...objects].reverse().map((object) => (
              <button
                key={object.id}
                type="button"
                onClick={() => setSelectedId(object.id)}
                className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors ${
                  selectedId === object.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <span className="min-w-0 flex-1 truncate">
                  {object.name}
                </span>
              </button>
            ))}

            {objects.length === 0 && (
              <p className="rounded-lg border border-dashed border-border px-3 py-4 text-center text-xs leading-5 text-muted-foreground">
                Your objects will appear here.
              </p>
            )}
          </div>
        </aside>

        {/* Canvas area */}
        <section className="flex min-w-0 flex-col bg-muted/30 p-4 sm:p-6">
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-medium">
              <MousePointer2 size={16} />
              Scene 1
            </div>

            <span className="text-xs text-muted-foreground">
              {SCENE_WIDTH} × {SCENE_HEIGHT}
            </span>
          </div>

          <div className="flex flex-1 items-center justify-center overflow-hidden rounded-xl border border-border bg-background p-3">
            <div
              ref={canvasContainerRef}
              className="aspect-video w-full max-w-[960px] overflow-hidden rounded-md bg-white shadow-lg"
            >
              <Stage
                width={SCENE_WIDTH * scale}
                height={SCENE_HEIGHT * scale}
                scaleX={scale}
                scaleY={scale}
                onMouseDown={(event) => {
                  if (event.target === event.target.getStage()) {
                    setSelectedId(null);
                  }
                }}
                onTouchStart={(event) => {
                  if (event.target === event.target.getStage()) {
                    setSelectedId(null);
                  }
                }}
              >
                <Layer>
                  <Rect
                    x={0}
                    y={0}
                    width={SCENE_WIDTH}
                    height={SCENE_HEIGHT}
                    fill="#ffffff"
                    listening={false}
                  />

                  {objects.map(renderObject)}
                </Layer>
              </Stage>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
            <span>Drag objects to reposition them</span>
            <span>{objects.length} objects</span>
          </div>
        </section>

        {/* Properties panel */}
        <aside className="border-t border-border bg-background/60 p-4 xl:border-l xl:border-t-0">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-sm font-semibold">Properties</h2>

            {selectedObject && (
              <Button
                variant="ghost"
                size="icon-sm"
                onClick={deleteSelected}
                title="Delete selected object"
                className="text-muted-foreground hover:text-destructive"
              >
                <Trash2 size={16} />
              </Button>
            )}
          </div>

          {selectedObject ? (
            <div className="space-y-5">
              <PropertyField label="Name">
                <input
                  value={selectedObject.name}
                  onChange={(event) =>
                    updateSelected({ name: event.target.value })
                  }
                  className="w-full rounded-lg border border-border bg-background px-2.5 py-2 text-sm outline-none focus:border-primary"
                />
              </PropertyField>

              <div>
                <p className="mb-2 text-xs font-medium text-muted-foreground">
                  Position
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <PropertyField label="X">
                    <NumberInput
                      value={selectedObject.x}
                      onChange={(value) => updateSelected({ x: value })}
                    />
                  </PropertyField>

                  <PropertyField label="Y">
                    <NumberInput
                      value={selectedObject.y}
                      onChange={(value) => updateSelected({ y: value })}
                    />
                  </PropertyField>
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-medium text-muted-foreground">
                  Dimensions
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <PropertyField label="Width">
                    <NumberInput
                      value={selectedObject.width}
                      min={10}
                      onChange={(value) =>
                        updateSelected({ width: Math.max(10, value) })
                      }
                    />
                  </PropertyField>

                  <PropertyField label="Height">
                    <NumberInput
                      value={selectedObject.height}
                      min={10}
                      onChange={(value) =>
                        updateSelected({ height: Math.max(10, value) })
                      }
                    />
                  </PropertyField>
                </div>
              </div>

              <PropertyField label="Rotation">
                <NumberInput
                  value={selectedObject.rotation}
                  onChange={(value) => updateSelected({ rotation: value })}
                />
              </PropertyField>

              <PropertyField label="Opacity">
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={selectedObject.opacity}
                    onChange={(event) =>
                      updateSelected({ opacity: Number(event.target.value) })
                    }
                    className="w-full accent-primary"
                  />

                  <span className="w-10 text-right text-xs text-muted-foreground">
                    {Math.round(selectedObject.opacity * 100)}%
                  </span>
                </div>
              </PropertyField>

              <div className="border-t border-border pt-4">
                <p className="text-xs text-muted-foreground">
                  Object type
                </p>

                <p className="mt-1 text-sm font-medium capitalize">
                  {selectedObject.type}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex min-h-48 flex-col items-center justify-center rounded-xl border border-dashed border-border px-4 text-center">
              <MousePointer2
                size={22}
                className="mb-3 text-muted-foreground"
              />

              <p className="text-sm font-medium">Nothing selected</p>

              <p className="mt-1 text-xs leading-5 text-muted-foreground">
                Select an object on the canvas or in the layers panel to edit its properties.
              </p>
            </div>
          )}
        </aside>
      </div>

      {/* Timeline */}
      <section className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Clock3 size={16} />
            Timeline
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">
              00:00 / 00:10
            </span>

            <Button variant="outline" size="sm" disabled>
              <Play size={14} />
              Preview
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto p-4">
          <div className="min-w-[600px]">
            <div className="mb-3 flex border-b border-border pb-2 pl-36 text-[10px] text-muted-foreground">
              {["0s", "2s", "4s", "6s", "8s", "10s"].map((time) => (
                <span key={time} className="flex-1">
                  {time}
                </span>
              ))}
            </div>

            <div className="space-y-2">
              {objects.map((object) => (
                <button
                  key={object.id}
                  type="button"
                  onClick={() => setSelectedId(object.id)}
                  className={`flex w-full items-center gap-3 rounded-lg text-left ${
                    selectedId === object.id ? "bg-primary/5" : ""
                  }`}
                >
                  <span className="w-32 shrink-0 truncate text-xs text-muted-foreground">
                    {object.name}
                  </span>

                  <span className="h-7 flex-1 rounded-md border border-primary/20 bg-primary/10" />
                </button>
              ))}

              {objects.length === 0 && (
                <p className="py-5 text-center text-xs text-muted-foreground">
                  Add objects to start building your animation timeline.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function ToolButton({
  icon,
  label,
  onClick,
}: {
  icon: ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <Button
      variant="outline"
      className="h-10 justify-start gap-3 bg-card"
      onClick={onClick}
    >
      {icon}
      {label}
    </Button>
  );
}

function PropertyField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block min-w-0 space-y-1.5">
      <span className="text-xs text-muted-foreground">{label}</span>
      {children}
    </label>
  );
}

function NumberInput({
  value,
  onChange,
  min,
}: {
  value: number;
  onChange: (value: number) => void;
  min?: number;
}) {
  return (
    <input
      type="number"
      value={value}
      min={min}
      onChange={(event) => onChange(Number(event.target.value))}
      className="w-full rounded-lg border border-border bg-background px-2.5 py-2 text-sm outline-none focus:border-primary"
    />
  );
}