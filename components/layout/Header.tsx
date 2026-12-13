"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/data/site";

function Wordmark() {
  return (
    <Link href="/" className="wordmark" aria-label="The Daily Brew home">
      <span className="bean-mark" aria-hidden="true">◒</span>
      <span className="wordmark-copy">
        <span className="wordmark-small">The</span>
        <span className="wordmark-name">Daily Brew</span>
      </span>
    </Link>
  );
}

export function HeaderFallback() {
  return <header className="site-header"><div className="header-inner"><Wordmark /></div></header>;
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Wordmark />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined}>
              {item.label}
            </Link>
          ))}
          <Link className="nav-cta" href="/menu">View the menu <span aria-hidden="true">↗</span></Link>
        </nav>
        <button ref={toggleRef} className="menu-toggle" type="button" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((value) => !value)}>
          {open ? "Close −" : "Menu +"}
        </button>
      </div>
      {open && (
        <nav className="mobile-nav" id={panelId} aria-label="Primary navigation">
          {site.nav.map((item) => (
            <Link key={item.href} href={item.href} aria-current={pathname === item.href ? "page" : undefined} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link className="nav-cta" href="/menu" onClick={() => setOpen(false)}>View the menu <span aria-hidden="true">↗</span></Link>
        </nav>
      )}
    </header>
  );
}
