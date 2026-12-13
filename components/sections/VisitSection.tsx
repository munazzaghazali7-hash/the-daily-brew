import Link from "next/link";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { site } from "@/data/site";

type VisitSectionProps = { heading?: "h1" | "h2"; detailed?: boolean };

export function VisitSection({ heading = "h2", detailed = false }: VisitSectionProps) {
  const Heading = heading;
  return (
    <section className="visit-band">
      <ScrollReveal className="section-shell visit-reveal">
        <div className="visit-copy">
          <p className="eyebrow">{detailed ? "Come find us" : "Make a little time"}</p>
          <Heading className="section-heading">Come by<br /><em>when you can.</em></Heading>
          <p>{detailed ? "Location details are placeholders while this café concept waits for its real-world home." : "A good cup and a comfortable corner are waiting. Find the practical details for planning your visit."}</p>
          {!detailed && <Link className="button-primary" href="/visit">Visit details <span className="button-arrow" aria-hidden="true">↗</span></Link>}
        </div>
        <dl className="visit-details">
          <div className="visit-detail">
            <dt className="detail-label">Address</dt>
            <dd className="detail-value">{site.visit.address.map((line) => <span key={line} className="detail-line">{line}</span>)}</dd>
            {detailed && <p className="sample-note">{site.visit.addressNote}</p>}
          </div>
          <div className="visit-detail">
            <dt className="detail-label">Hours</dt>
            <dd className="detail-value">{site.visit.hours.map((row) => <p key={row.days} className="hours-row"><span className="detail-line">{row.days}</span><span className="detail-line detail-time">{row.time}</span></p>)}</dd>
            {detailed && <p className="sample-note">{site.visit.hoursNote}</p>}
          </div>
          {detailed && <div className="visit-detail"><dt className="detail-label">Contact</dt><dd className="detail-value">Details to be confirmed</dd><p className="sample-note">{site.visit.contactNote}</p></div>}
          {detailed && <div className="visit-detail"><dt className="detail-label">Digital menu</dt><dd className="detail-value"><Link href="/menu" className="text-action">Open the menu →</Link></dd><p className="sample-note">{site.visit.qrNote}</p></div>}
        </dl>
      </ScrollReveal>
    </section>
  );
}
