import Image from "next/image";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { gallery } from "@/data/site";

export function Gallery() {
  return (
    <section className="section-shell gallery-section">
      <ScrollReveal className="gallery-lead">
        <p className="eyebrow">Little moments</p>
        <h2 className="section-heading">Warm light.<br /><em>Good things.</em></h2>
        <p>From the first pour to the last flaky crumb, the best part is taking a moment to enjoy it.</p>
        <p className="sample-note">Concept photography, selected for atmosphere.</p>
      </ScrollReveal>
      <ul className="gallery-grid">
        {gallery.map((image, index) => (
          <li className="gallery-tile" key={image.src}>
            <ScrollReveal as="div" variant="clip" delay={index * 100} className="gallery-reveal">
            <Image src={image.src} alt={image.alt} fill sizes="(max-width: 760px) 44vw, 25vw" />
            <span className="gallery-caption">{image.caption}</span>
            </ScrollReveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
