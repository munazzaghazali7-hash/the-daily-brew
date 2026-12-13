import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

export function Hero() {
  return (
    <>
      <section className="hero">
        <div className="hero-image"><Image src={site.hero.image} alt={site.hero.imageAlt} fill priority sizes="(max-width: 760px) 100vw, 62vw" /></div>
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow">Coffee · pastry · pause</p>
          <h1>Stay<br /><em>awhile.</em></h1>
          <p className="hero-lede">Unhurried coffee, warm pastry, and a quiet hour between things. Welcome to our little corner of the day.</p>
          <div className="hero-actions">
            <Link className="button-primary" href="/menu">Explore the menu <span className="button-arrow" aria-hidden="true">↗</span></Link>
            <Link className="text-action" href="/visit">Plan a visit</Link>
          </div>
        </div>
        <p className="hero-stamp">A slower kind of morning</p>
      </section>
      <div className="ticker" role="img" aria-label="Good coffee, fresh pastry, slow mornings">
        <div className="ticker-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div className="ticker-group" key={copy}>
              <span>Good coffee</span><span>Fresh pastry</span><span>Slow mornings</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
