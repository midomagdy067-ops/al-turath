"use client";

import { ReactNode, useEffect, useRef } from "react";

export default function ClipReveal({
  children,
  className = "",
  delay = false,
}: {
  children: ReactNode;
  className?: string;
  delay?: boolean;
}) {
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = revealRef.current;
    if (!element) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      element.dataset.revealed = "true";
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.dataset.revealed = "true";
          observer.unobserve(element);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={revealRef}
      data-reveal
      data-revealed="false"
      data-reveal-delay={delay ? "true" : undefined}
      className={className}
    >
      {children}
    </div>
  );
}
