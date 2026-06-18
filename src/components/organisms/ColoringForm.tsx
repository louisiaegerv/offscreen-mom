"use client";

import { useState } from "react";
import {
  Tag,
  Pencil,
  Glasses,
  Image as ImageIcon,
  Sparkles,
  RotateCw,
  ChevronDown,
  Ban,
  TreePine,
  Home,
  Leaf,
  Rocket,
  RectangleVertical,
  RectangleHorizontal,
  Dices,
} from "lucide-react";
import { Button } from "@/components/atoms/Button";
import {
  COLORING_ACCESSORIES,
  COLORING_BACKGROUNDS,
  COLORING_CATEGORIES,
  COLORING_ORIENTATIONS,
  COLORING_PAGE_STYLES,
  COLORING_SUBJECTS,
} from "@/lib/constants/coloringOptions";
import { ColoringFormData } from "@/lib/ai/promptBuilder";
import { cn } from "@/lib/utils/cn";

const backgroundIcons: Record<string, React.ReactNode> = {
  "No background": <Ban className="h-6 w-6" />,
  Outdoor: <TreePine className="h-6 w-6" />,
  Indoor: <Home className="h-6 w-6" />,
  Nature: <Leaf className="h-6 w-6" />,
  Space: <Rocket className="h-6 w-6" />,
};

const orientationIcons: Record<string, React.ReactNode> = {
  Portrait: <RectangleVertical className="h-5 w-5" />,
  Landscape: <RectangleHorizontal className="h-5 w-5" />,
};

function randomItem<T>(items: T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function Label({ icon, children, optional = false }: { icon: React.ReactNode; children: React.ReactNode; optional?: boolean }) {
  return (
    <span className="mb-2 flex items-center gap-2 text-sm font-medium text-shadow-grey">
      <span className="">{icon}</span>
      {children}
      {optional && (
        <span className="text-xs font-normal text-muted-foreground">(optional)</span>
      )}
    </span>
  );
}

function FormSelect({
  id,
  value,
  onChange,
  children,
}: {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="relative">
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex h-12 w-full appearance-none rounded-xl border border-gray-200 border-gray-200 bg-white px-4 pr-10 text-sm text-shadow-grey focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-orange"
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
}

export function ColoringForm({
  onSubmit,
  isLoading,
}: {
  onSubmit: (data: ColoringFormData) => void;
  isLoading: boolean;
}) {
  const [category, setCategory] = useState(COLORING_CATEGORIES[0]);
  const [subject, setSubject] = useState(COLORING_SUBJECTS[COLORING_CATEGORIES[0]][0]);
  const [accessory, setAccessory] = useState(COLORING_ACCESSORIES[0]);
  const [background, setBackground] = useState(COLORING_BACKGROUNDS[0]);
  const [pageStyle, setPageStyle] = useState(COLORING_PAGE_STYLES[0]);
  const [orientation, setOrientation] = useState(COLORING_ORIENTATIONS[0]);

  function handleCategoryChange(value: string) {
    setCategory(value);
    setSubject(COLORING_SUBJECTS[value][0]);
  }

  function handleSurpriseMe() {
    const nextCategory = randomItem(COLORING_CATEGORIES);
    setCategory(nextCategory);
    setSubject(randomItem(COLORING_SUBJECTS[nextCategory]));
    setAccessory(randomItem(COLORING_ACCESSORIES));
    setBackground(randomItem(COLORING_BACKGROUNDS));
    setPageStyle(randomItem(COLORING_PAGE_STYLES));
    setOrientation(randomItem(COLORING_ORIENTATIONS));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSubmit({
      category,
      subject,
      accessory,
      background,
      pageStyle,
      paperSize: "US Letter (8.5 x 11 in)",
      orientation,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 rounded-3xl bg-cream p-6 md:p-10 shadow-xl">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <Label icon={<Tag className="h-4 w-4" />}>Category</Label>
          <FormSelect id="category" value={category} onChange={handleCategoryChange}>
            {COLORING_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </FormSelect>
        </div>

        <div>
          <Label icon={<Pencil className="h-4 w-4" />}>Subject</Label>
          <FormSelect id="subject" value={subject} onChange={setSubject}>
            {COLORING_SUBJECTS[category].map((s) => (
              <option key={s} value={s}>
                {s.charAt(0).toUpperCase() + s.slice(1)}
              </option>
            ))}
          </FormSelect>
        </div>

        <div>
          <Label icon={<Glasses className="h-4 w-4" />} optional>
            Accessory
          </Label>
          <FormSelect id="accessory" value={accessory} onChange={setAccessory}>
            {COLORING_ACCESSORIES.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </FormSelect>
        </div>
      </div>

      <div>
        <Label icon={<ImageIcon className="h-4 w-4" />}>Background</Label>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {COLORING_BACKGROUNDS.map((b) => {
            const selected = b === background;
            return (
              <button
                key={b}
                type="button"
                onClick={() => setBackground(b)}
                className={cn(
                  "flex flex-col items-center justify-center gap-2 rounded-xl border px-3 py-4 text-sm font-medium transition-colors",
                  selected
                    ? "border-warm-orange bg-soft-peach text-shadow-grey"
                    : "border-gray-200 border-gray-200 bg-white text-shadow-grey hover:bg-porcelain"
                )}
              >
                <span className={cn(selected ? "text-warm-orange" : "text-shadow-grey/70")}>
                  {backgroundIcons[b]}
                </span>
                {b}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <Label icon={<Sparkles className="h-4 w-4" />}>Page style</Label>
        <div className="flex w-full gap-3">
          {COLORING_PAGE_STYLES.map((style) => {
            const selected = style === pageStyle;
            return (
              <label
                key={style}
                className={cn(
                  "flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border px-2 py-2.5 text-sm font-medium transition-colors",
                  selected
                    ? "border-warm-orange bg-soft-peach text-shadow-grey"
                    : "border-gray-200 bg-white text-shadow-grey hover:bg-porcelain"
                )}
              >
                <span
                  className={cn(
                    "flex h-4 w-4 items-center justify-center rounded-full border",
                    selected ? "border-warm-orange" : "border-gray-200"
                  )}
                >
                  {selected && <span className="h-2 w-2 rounded-full bg-warm-orange" />}
                </span>
                <input
                  type="radio"
                  name="pageStyle"
                  value={style}
                  checked={selected}
                  onChange={() => setPageStyle(style)}
                  className="sr-only"
                />
                {style}
              </label>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="md:col-span-2">
          <Label icon={<RotateCw className="h-4 w-4" />}>Orientation</Label>
          <div className="grid grid-cols-2 gap-3">
            {COLORING_ORIENTATIONS.map((o) => {
              const selected = o === orientation;
              return (
                <button
                  key={o}
                  type="button"
                  onClick={() => setOrientation(o)}
                  className={cn(
                    "flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium transition-colors",
                    selected
                      ? "border-warm-orange bg-soft-peach text-warm-orange"
                      : "border-gray-200 bg-white text-shadow-grey hover:bg-porcelain"
                  )}
                >
                  {orientationIcons[o]}
                  {o}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 pt-2 sm:flex-row">
        <Button type="submit" isLoading={isLoading} size="lg" className="flex-1 gap-2 bg-warm-orange text-shadow-grey hover:bg-warm-orange/90">
          <Sparkles className="h-5 w-5" />
          Generate coloring page
        </Button>
        <Button
          type="button"
          variant="outline"
          size="lg"
          onClick={handleSurpriseMe}
          disabled={isLoading}
          className="flex-1 gap-2 border-shadow-gray text-shadow-gray hover:bg-soft-peach"
        >
          <Dices className="h-5 w-5" />
          Surprise me
        </Button>
      </div>
    </form>
  );
}
