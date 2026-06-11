import { useEffect, useState } from "react";

// Smooth-scrolls to the chapter referenced by the URL hash (or to top when absent).
export function useScrollToHash(hash) {
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.replace("#", ""));
      if (el) {
        const t = setTimeout(
          () => el.scrollIntoView({ behavior: "smooth", block: "start" }),
          60
        );
        return () => clearTimeout(t);
      }
      return undefined;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    return undefined;
  }, [hash]);
}

// Tracks which chapter is currently in view via IntersectionObserver.
export function useActiveChapter(chapters) {
  const [activeId, setActiveId] = useState(chapters[0]?.id);

  useEffect(() => {
    const sections = chapters
      .map((c) => document.getElementById(c.id))
      .filter(Boolean);
    if (!sections.length) return undefined;

    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, [chapters]);

  return activeId;
}
