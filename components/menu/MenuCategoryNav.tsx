"use client";

import { useRef } from "react";
import type { KeyboardEvent } from "react";
import type { MenuCategory } from "@/types/menu";

export type MenuFilter = "all" | MenuCategory;

const filters: { id: MenuFilter; label: string }[] = [
  { id: "all", label: "Everything" },
  { id: "coffee", label: "Coffee" },
  { id: "tea", label: "Tea" },
  { id: "cold-drinks", label: "Cold drinks" },
  { id: "food", label: "Food" },
];

type MenuCategoryNavProps = {
  active: MenuFilter;
  onChange: (filter: MenuFilter) => void;
};

export function MenuCategoryNav({ active, onChange }: MenuCategoryNavProps) {
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const currentIndex = filters.findIndex((filter) => filter.id === active);
    let nextIndex = currentIndex;
    if (event.key === "ArrowRight") nextIndex = (currentIndex + 1) % filters.length;
    else if (event.key === "ArrowLeft") nextIndex = (currentIndex - 1 + filters.length) % filters.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = filters.length - 1;
    else return;

    event.preventDefault();
    const next = filters[nextIndex];
    onChange(next.id);
    tabs.current[nextIndex]?.focus();
  }

  return (
    <div className="menu-tabs-wrap">
      <div className="menu-tabs" role="tablist" aria-label="Menu categories">
        {filters.map((filter, index) => {
          const selected = active === filter.id;
          return (
            <button
              key={filter.id}
              ref={(node) => { tabs.current[index] = node; }}
              id={`menu-tab-${filter.id}`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="menu-panel"
              tabIndex={selected ? 0 : -1}
              className={`menu-tab${selected ? " is-active" : ""}`}
              onClick={() => onChange(filter.id)}
              onKeyDown={handleKeyDown}
            >
              {filter.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
