"use client";

import { categoryMeta, type HookCategory } from "@/lib/categories";

interface CategoryFilterProps {
  active: HookCategory | "all";
  onChange: (category: HookCategory | "all") => void;
}

const allCategories = Object.keys(categoryMeta) as HookCategory[];

const inactiveClass = "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-800";
const activeClass = "bg-violet-500 text-white";

export function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
      <button
        onClick={() => onChange("all")}
        className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
          active === "all" ? activeClass : inactiveClass
        }`}
      >
        All
      </button>
      {allCategories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
            active === cat ? activeClass : inactiveClass
          }`}
        >
          {categoryMeta[cat].label}
        </button>
      ))}
    </div>
  );
}
