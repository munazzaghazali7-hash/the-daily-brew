import Image from "next/image";
import type { MenuItem as MenuItemData } from "@/types/menu";
import { formatPrice } from "@/lib/format-price";

export function MenuItem({ item }: { item: MenuItemData }) {
  return (
    <article className={`menu-item${item.image ? " has-image" : ""}`}>
      {item.image && (
        <div className="menu-item-photo">
          <Image src={item.image} alt={item.imageAlt ?? ""} fill sizes="(max-width: 760px) 100vw, 12vw" />
        </div>
      )}
      <div className="menu-item-copy">
        <div className="menu-item-heading">
          <h3>{item.name}</h3>
          <span className="menu-item-dots" aria-hidden="true" />
          <p>{formatPrice(item.price)}</p>
        </div>
        <p className="menu-item-description">{item.description}</p>
        {item.dietaryNotes && item.dietaryNotes.length > 0 && (
          <p className="menu-item-notes">{item.dietaryNotes.join(" · ")}</p>
        )}
      </div>
    </article>
  );
}
