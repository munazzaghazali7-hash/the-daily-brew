import Link from "next/link";
import { site } from "@/data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div>
            <p className="eyebrow">Fictional café concept</p>
            <p className="footer-brand">Daily<br />Brew.</p>
          </div>
          <p className="footer-note">An independent café concept built around good coffee, warm pastry, and time well spent.</p>
        </div>
        <div className="footer-bottom">
          <span>The Daily Brew · Sample concept</span>
          <nav className="footer-links" aria-label="Footer navigation">
            {site.nav.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
          </nav>
        </div>
      </div>
    </footer>
  );
}
