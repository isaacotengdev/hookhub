"use client";

import { useState, useMemo } from "react";
import { hooks } from "@/lib/hooks";
import type { HookCategory } from "@/lib/categories";
import { HookCard } from "./HookCard";
import { SearchBar } from "./SearchBar";
import { CategoryFilter } from "./CategoryFilter";

export function HookGrid() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<HookCategory | "all">("all");

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return hooks.filter((hook) => {
      const matchesCategory = activeCategory === "all" || hook.category === activeCategory;
      const matchesSearch =
        !q ||
        hook.name.toLowerCase().includes(q) ||
        hook.description.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  return (
    <div className="flex flex-col gap-6">
      <SearchBar value={search} onChange={setSearch} />
      <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
      {filtered.length === 0 ? (
        <p className="py-16 text-center text-sm text-zinc-500">
          No hooks match your search.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((hook) => (
            <HookCard key={hook.id} hook={hook} />
          ))}
        </div>
      )}
    </div>
  );
}
