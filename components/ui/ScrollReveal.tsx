"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

type ScrollRevealProps = {
  as?: "div" | "li";
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: "up" | "left" | "right" | "clip";
};

export function ScrollReveal({
  as: Tag = "div",
  children,
  className = "",
  delay = 0,
  variant = "up",
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLElement | null>(null);
  const [armed, setArmed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -7% 0px" },
    );

    observer.observe(element);
    setArmed(true);
    return () => observer.disconnect();
  }, []);

  const style = { "--reveal-delay": `${delay}ms` } as CSSProperties;

  return (
    <Tag
      ref={(element: HTMLElement | null) => { elementRef.current = element; }}
      className={`scroll-reveal scroll-reveal--${variant}${visible ? " is-visible" : ""} ${className}`}
      data-reveal-ready={armed ? "true" : undefined}
      style={style}
    >
      {children}
    </Tag>
  );
}
