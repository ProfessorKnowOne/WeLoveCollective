import React, { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowLeft, BookOpen, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";
import ShareBar from "./ShareBar";
import SignupForm from "./SignupForm";
import bookData from "./bookData.json";

function DotChart({ caption }) {
  return (
    <figure className="border-2 border-current p-6 my-10" data-testid="dotchart">
      <div
        className="relative h-64 w-full"
        style={{
          backgroundImage:
            "radial-gradient(circle, currentColor 1.3px, transparent 1.5px)",
          backgroundSize: "9px 9px",
        }}
        aria-label="Dot chart: a single center dot represents the firepower of all of World War II; every other dot is part of today's nuclear arsenal"
      >
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-4 w-4 rounded-full bg-[hsl(var(--primary))] ring-4 ring-[hsl(var(--background))]" />
      </div>
      <figcaption className="mt-4 font-display uppercase tracking-widest text-[0.7rem] opacity-80">
        {caption}
      </figcaption>
    </figure>
  );
}

function ChapterBody({ chapter }) {
  return (
    <article
      id={chapter.id}
      data-testid={`chapter-${chapter.id}`}
      className="scroll-mt-24 mb-24"
    >
      <header className="mb-10">
        <div className="eyebrow mb-3">Chapter</div>
        <h2 className="font-display uppercase font-bold text-4xl md:text-6xl leading-[0.92] tracking-tight">
          {chapter.title}
        </h2>
        {chapter.subtitle && (
          <p className="mt-4 font-serif-display italic text-xl md:text-2xl opacity-80">
            {chapter.subtitle}
          </p>
        )}
        <div className="thick-rule mt-8" />
        {chapter.image && (
          <figure
            className="mt-8 border-2 border-current overflow-hidden"
            data-testid={`chapter-image-${chapter.id}`}
          >
            <img
              src={chapter.image}
              alt={chapter.imageCaption || chapter.title}
              className="w-full max-h-[480px] object-cover duotone"
              loading="lazy"
            />
            {chapter.imageCaption && (
              <figcaption className="border-t-2 border-current px-3 py-2 font-display uppercase tracking-widest text-[0.65rem] opacity-80">
                {chapter.imageCaption}
              </figcaption>
            )}
          </figure>
        )}
      </header>

      <div className="space-y-7 max-w-[64ch]">
        {chapter.blocks.map((block, i) => {
          if (block.type === "verse") {
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5 }}
                className="space-y-1"
              >
                {block.lines.map((line, j) => (
                  <span key={j} className="verse-line">
                    {line}
                  </span>
                ))}
              </motion.div>
            );
          }
          if (block.type === "dotchart") {
            return <DotChart key={i} caption={block.caption} />;
          }
          if (block.type === "footnote") {
            return (
              <motion.aside
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="footnote-block"
              >
                <span className="text-[hsl(var(--primary))] font-bold mr-1">*</span>
                {block.text}
              </motion.aside>
            );
          }
          if (block.type === "quote") {
            return (
              <motion.blockquote
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="quote-block"
              >
                {block.text}
              </motion.blockquote>
            );
          }
          if (block.type === "emphasis") {
            return (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="emphasis-block"
              >
                {block.text}
              </motion.p>
            );
          }
          return (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className={"prose-paragraph " + (i === 0 ? "drop-cap" : "")}
            >
              {block.text}
            </motion.p>
          );
        })}
      </div>
    </article>
  );
}

export default function Reader() {
  const [activeId, setActiveId] = useState(bookData[0]?.id);
  const containerRef = useRef(null);
  const location = useLocation();

  // Scroll to anchor on hash change / mount
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location.hash]);

  // Intersection observer for active chapter
  useEffect(() => {
    const sections = bookData
      .map((c) => document.getElementById(c.id))
      .filter(Boolean);
    if (!sections.length) return;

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
  }, []);

  const scrollToChapter = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    }
  };

  return (
    <main data-testid="reader-page" className="relative z-10">
      {/* Reader Hero */}
      <section className="border-b-2 border-current">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 pt-16 pb-12">
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-display uppercase tracking-widest text-xs hover:text-[hsl(var(--primary))]"
            data-testid="reader-back-link"
          >
            <ArrowLeft size={14} /> Back to NewWaysToday
          </Link>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="eyebrow mb-3">A Free, Sharable Edition</div>
              <h1 className="font-display uppercase font-bold text-5xl md:text-8xl leading-[0.88] tracking-tight">
                The Book.
              </h1>
              <p className="font-serif-display italic mt-4 text-xl md:text-2xl max-w-2xl opacity-80">
                By Ken Keyes, Jr. · Vision Books · 1981. Not copyrighted. Pass it on.
              </p>
            </div>
            <div className="flex items-center gap-3 text-sm font-display uppercase tracking-widest opacity-80">
              <BookOpen size={16} />
              <span>{bookData.length} chapters</span>
            </div>
          </div>
        </div>
      </section>

      {/* Reader Body */}
      <div
        ref={containerRef}
        className="max-w-[1400px] mx-auto px-5 md:px-10 py-16 grid gap-12 lg:grid-cols-[260px_1fr] xl:grid-cols-[280px_1fr_220px]"
      >
        {/* TOC */}
        <aside
          className="lg:sticky lg:top-24 lg:self-start max-h-[calc(100vh-7rem)] overflow-y-auto scroll-fade-y pr-2"
          data-testid="toc-sidebar"
        >
          <div className="eyebrow mb-4">Table of Contents</div>
          <nav className="border-l border-current/30">
            {bookData.map((c, i) => (
              <button
                key={c.id}
                type="button"
                onClick={() => scrollToChapter(c.id)}
                className={"toc-link w-full text-left " + (activeId === c.id ? "active" : "")}
                data-testid={`toc-link-${c.id}`}
              >
                <span className="opacity-50 mr-2">{String(i + 1).padStart(2, "0")}</span>
                {c.title}
              </button>
            ))}
          </nav>
          <Link
            to="/#signup"
            className="btn-ghost mt-8 w-full justify-center"
            data-testid="toc-cta-join"
          >
            Join NewWaysToday <ChevronRight size={14} />
          </Link>
        </aside>

        {/* Content column */}
        <section className="min-w-0">
          {bookData.map((c) => (
            <ChapterBody key={c.id} chapter={c} />
          ))}

          {/* End of book CTA */}
          <div
            className="border-2 border-current p-8 md:p-12 mt-10"
            style={{ boxShadow: "8px 8px 0 0 hsl(var(--primary))" }}
            data-testid="reader-end-cta"
          >
            <div className="eyebrow mb-3">You've reached the field</div>
            <h3 className="font-display uppercase font-bold text-3xl md:text-5xl leading-[0.92] tracking-tight">
              You may be the Hundredth Monkey.
            </h3>
            <p className="font-body mt-6 text-lg leading-relaxed opacity-90 max-w-2xl">
              The book begs to be reproduced. Share it with one person.
              Then another. The field grows quietly until — suddenly — it doesn't.
            </p>
            <div className="mt-8">
              <ShareBar title="The Hundredth Monkey · Ken Keyes Jr." />
            </div>
            <div className="mt-10 border-t-2 border-current pt-8">
              <div className="eyebrow mb-3">Join NewWaysToday</div>
              <SignupForm />
            </div>
          </div>
        </section>

        {/* Right rail — share */}
        <aside
          className="hidden xl:block xl:sticky xl:top-24 xl:self-start"
          data-testid="reader-right-rail"
        >
          <div className="eyebrow mb-3">Share</div>
          <div className="space-y-3">
            <ShareBar variant="stacked" />
          </div>
          <div className="mt-10 border-2 border-current p-4">
            <div className="eyebrow mb-2">Quote of the page</div>
            <p className="font-serif-display italic text-lg leading-snug">
              "There is more power in numbers than we ever hoped to dream about."
            </p>
            <p className="eyebrow mt-3 opacity-70">— Ken Keyes, Jr.</p>
          </div>
        </aside>
      </div>
    </main>
  );
}
