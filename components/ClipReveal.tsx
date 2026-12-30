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
  const observerRef = useRef<HTMLDivElement>(null);
  const curtainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observedElement = observerRef.current;
    const curtain = curtainRef.current;
    if (!observedElement || !curtain) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      curtain.dataset.revealed = "true";
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          curtain.dataset.revealed = "true";
          observer.unobserve(observedElement);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    observer.observe(observedElement);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={observerRef} className={className}>
      <div
        ref={curtainRef}
        data-reveal
        data-revealed="false"
        data-reveal-delay={delay ? "true" : undefined}
      >
        {children}
      </div>
    </div>
  );
}
