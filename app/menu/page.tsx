import type { Metadata } from "next";
import Image from "next/image";
import { MenuBoard } from "@/components/menu/MenuBoard";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore the sample coffee, tea, cold drinks, and food menu for The Daily Brew café concept.",
};

export default function MenuPage() {
  return (
    <div className="menu-page">
      <div className="menu-page-shell">
        <section className="menu-page-hero">
          <div className="menu-page-intro">
            <p className="eyebrow">A little something for every hour</p>
            <h1 className="section-heading">The<br /><em>menu.</em></h1>
            <p className="menu-page-lede">
              A good first cup, a midmorning pastry, or something cold for the walk back.
              Find your kind of pause.
            </p>
            <span className="menu-sample-label">Sample menu · concept pricing</span>
          </div>
          <figure className="menu-hero-photo">
            <Image
              src="/images/latte-art.webp"
              alt="A heart of latte art being poured into a cup"
              fill
              preload
              sizes="(max-width: 760px) 100vw, 50vw"
            />
            <figcaption>Made for the moment</figcaption>
          </figure>
        </section>
        <MenuBoard />
        <p className="menu-disclaimer">
          Menu items and prices are examples for this café concept. Dietary information will be added only when verified by a real kitchen.
        </p>
      </div>
    </div>
  );
}
