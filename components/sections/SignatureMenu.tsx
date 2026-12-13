import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { featuredItems } from "@/data/menu";
import { formatPrice } from "@/lib/format-price";

export function SignatureMenu() {
  return (
    <section className="menu-section">
      <div className="section-shell">
        <ScrollReveal className="menu-title-row">
          <div>
            <p className="eyebrow">From the counter</p>
            <h2 className="section-heading">A few<br /><em>favorites.</em></h2>
          </div>
          <Link className="underlined-link" href="/menu">The whole menu <span aria-hidden="true">→</span></Link>
        </ScrollReveal>
        <ul className="feature-grid">
          {featuredItems.map((item, index) => (
            <li className="feature-card" key={item.id}>
              <ScrollReveal className="feature-reveal" delay={index * 110}>
              <div className="feature-image">
                <span className="feature-number">0{index + 1}</span>
                {item.image && <Image src={item.image} alt={item.imageAlt ?? ""} fill sizes="(max-width: 760px) 90vw, 30vw" />}
              </div>
              <div className="feature-info"><h3>{item.name}</h3><span className="feature-price">{formatPrice(item.price)}</span></div>
              <p>{item.description}</p>
              </ScrollReveal>
            </li>
          ))}
        </ul>
        <p className="sample-note">Sample menu and prices for this café concept.</p>
      </div>
    </section>
  );
}
