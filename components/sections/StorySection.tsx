import Image from "next/image";
import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { site } from "@/data/site";

export function StorySection() {
  return (
    <section className="section-shell story-section">
      <ScrollReveal variant="clip" className="story-photo">
        <Image src="/images/counter.webp" alt="A kettle pouring water through a paper filter into a glass coffee server" fill sizes="(max-width: 760px) 90vw, 42vw" />
        <span className="photo-tag">Made slowly, shared warmly</span>
      </ScrollReveal>
      <ScrollReveal delay={100} className="story-copy">
        <p className="eyebrow">{site.story.kicker}</p>
        <h2 className="section-heading">A quieter<br /><em>counter.</em></h2>
        <p>{site.story.paragraphs[0]}</p>
        <p>{site.story.paragraphs[1]}</p>
        <Link className="underlined-link" href="/our-story">A little more about us <span aria-hidden="true">→</span></Link>
      </ScrollReveal>
    </section>
  );
}
