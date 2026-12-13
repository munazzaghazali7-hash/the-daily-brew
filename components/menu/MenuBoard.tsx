"use client";

import { useMemo, useState } from "react";
import { categoryLabels, menuItems } from "@/data/menu";
import { MenuCategoryNav, type MenuFilter } from "@/components/menu/MenuCategoryNav";
import { MenuItem } from "@/components/menu/MenuItem";
import { menuCategories } from "@/types/menu";

export function MenuBoard() {
  const [filter, setFilter] = useState<MenuFilter>("all");
  const visible = useMemo(
    () => filter === "all" ? menuItems : menuItems.filter((item) => item.category === filter),
    [filter],
  );
  const groups = filter === "all"
    ? menuCategories.map((category) => ({
        category,
        items: visible.filter((item) => item.category === category),
      }))
    : [{ category: filter, items: visible }];

  return (
    <div className="menu-board">
      <MenuCategoryNav active={filter} onChange={setFilter} />
      <p className="menu-count" aria-live="polite">
        <span>{String(visible.length).padStart(2, "0")}</span>
        {visible.length === 1 ? "item on the menu" : "items on the menu"}
      </p>
      <div
        className="menu-groups"
        id="menu-panel"
        role="tabpanel"
        aria-labelledby={`menu-tab-${filter}`}
        tabIndex={0}
      >
        {groups.map((group) => (
          <section className="menu-category" key={group.category} aria-labelledby={`${group.category}-heading`}>
            <header className="menu-category-head">
              <span className="menu-category-number">{String(menuCategories.indexOf(group.category) + 1).padStart(2, "0")}</span>
              <h2 id={`${group.category}-heading`}>{categoryLabels[group.category]}</h2>
              <span className="menu-category-total">{String(group.items.length).padStart(2, "0")} items</span>
            </header>
            <div className="menu-items">
              {group.items.map((item) => <MenuItem key={item.id} item={item} />)}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
