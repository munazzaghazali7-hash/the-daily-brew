import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Story",
  description:
    "Meet the idea behind The Daily Brew: a warm, unhurried neighborhood café concept.",
};

const rituals = [
  { number: "01", title: "A good first cup", copy: "Coffee is the start of the pause. Keep it thoughtful, keep it warm, and make room for one more sip." },
  { number: "02", title: "Something from the case", copy: "A little pastry turns an ordinary morning into a reason to sit down for a while." },
  { number: "03", title: "Time that's yours", copy: "Meet someone, take a breath, or enjoy a quiet corner before the day picks up again." },
];

export default function OurStoryPage() {
  return (
    <article className="story-page">
      <div className="story-page-shell">
        <section className="story-page-hero">
          <div className="story-page-intro">
            <p className="eyebrow">{site.story.kicker} · The idea</p>
            <h1 className="section-heading">Built for<br /><em>the corner.</em></h1>
            <p className="story-page-lede">{site.story.paragraphs[0]}</p>
            <Link className="underlined-link" href="/menu">Find your favorite <span aria-hidden="true">→</span></Link>
          </div>
          <figure className="story-page-photo">
            <Image
              src="/images/beans.jpg"
              alt="Portafilters with ground coffee, whole beans, and a finished latte"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 55vw"
            />
            <figcaption>A slower kind of morning</figcaption>
          </figure>
        </section>

        <section className="story-manifesto">
          <div className="story-manifesto-title">
            <p className="eyebrow">A place for the everyday ritual</p>
            <h2 className="section-heading">Good things<br />take <em>a moment.</em></h2>
          </div>
          <div className="story-manifesto-copy">
            <p>{site.story.paragraphs[1]}</p>
            <p>The menu stays easy to explore, the details stay close at hand, and the mood stays warm from the first coffee to the last crumb.</p>
          </div>
        </section>

        <section className="story-rituals" aria-labelledby="rituals-heading">
          <div className="story-rituals-heading">
            <p className="eyebrow">The feeling we're after</p>
            <h2 className="section-heading" id="rituals-heading">A little room<br /><em>to settle in.</em></h2>
          </div>
          <ol className="ritual-list">
            {rituals.map((ritual) => (
              <li key={ritual.number}>
                <span className="ritual-number">{ritual.number}</span>
                <div><h3>{ritual.title}</h3><p>{ritual.copy}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <aside className="story-note">
          <p>This is a fictional café concept. Photography and menu details are samples, ready to be replaced with a real business's story and imagery.</p>
          <Link className="button-primary" href="/visit">Visit details <span className="button-arrow" aria-hidden="true">↗</span></Link>
        </aside>
      </div>
    </article>
  );
}
