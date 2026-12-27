"use client";

import { useEffect, useState } from "react";

export function StickyCta() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const targets = ["#kalkulators", "#tame"]
      .map((selector) => document.querySelector(selector))
      .filter((node): node is Element => Boolean(node));
    if (targets.length === 0) return;

    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setHidden(visible.size > 0);
      },
      { threshold: 0.08 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`sticky-cta${hidden ? " is-hidden" : ""}`}>
      <a className="btn btn-primary" href="#kalkulators">
        Aprēķiniet aptuveno cenu
      </a>
    </div>
  );
}
