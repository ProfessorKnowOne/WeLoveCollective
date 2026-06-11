import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Eye, Users, Sparkles } from "lucide-react";
import SignupForm from "./SignupForm";
import ShareBar from "./ShareBar";
import { SOCIALS } from "./socials";

const HERO_IMG =
  "https://images.unsplash.com/photo-1591622180684-b96c52ef3908?crop=entropy&cs=srgb&fm=jpg&q=85&ixlib=rb-4.1.0&w=2200";
const PARABLE_IMG =
  "https://images.unsplash.com/photo-1516708274537-6f91e34ccaf2?crop=entropy&cs=srgb&fm=jpg&q=85&ixlib=rb-4.1.0&w=1400";
const WARNING_IMG =
  "https://images.unsplash.com/photo-1773415418045-ccccfce85a6e?crop=entropy&cs=srgb&fm=jpg&q=85&ixlib=rb-4.1.0&w=2200";

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.06, duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  }),
};

const parableLines = [
  "In 1952, on the island of Koshima,",
  "scientists fed monkeys sweet potatoes dropped in the sand.",
  "The monkeys liked the taste — but hated the dirt.",
  "An eighteen-month-old female named Imo discovered",
  "she could wash the potatoes in a nearby stream.",
  "She taught her mother. Her playmates taught theirs.",
  "Then — on an unknown autumn morning in 1958 —",
  "the hundredth monkey learned.",
  "By that evening, the entire tribe was washing potatoes.",
  "And then, across the sea, monkeys on other islands began doing the same.",
];

export default function Home() {
  return (
    <main data-testid="home-page" className="relative z-10">
      {/* ---------------- HERO ---------------- */}
      <section
        className="relative border-b-2 border-current overflow-hidden"
        data-testid="hero-section"
      >
        <div
          className="absolute inset-0 -z-10 duotone-strong"
          style={{
            backgroundImage: `url(${HERO_IMG})`,
            backgroundSize: "cover",
            backgroundPosition: "center 40%",
          }}
          aria-hidden
        />
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(180deg, hsl(var(--background)) 0%, hsl(var(--background) / 0.55) 35%, hsl(var(--background) / 0.85) 80%, hsl(var(--background)) 100%)",
          }}
          aria-hidden
        />

        <div className="max-w-[1400px] mx-auto px-5 md:px-10 pt-20 pb-28 md:pt-32 md:pb-40 relative">
          <motion.div
            initial="hidden"
            animate="show"
            variants={fadeUp}
            className="flex items-center gap-3 mb-8"
          >
            <span className="pulse-dot" aria-hidden />
            <span className="eyebrow">NewWaysToday · Field Dispatch № 100</span>
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="show"
            custom={1}
            variants={fadeUp}
            className="hero-title max-w-[14ch]"
            data-testid="hero-title"
          >
            The<br />Hundredth<br />Monkey<span className="text-[hsl(var(--primary))]">.</span>
          </motion.h1>

          <motion.p
            initial="hidden"
            animate="show"
            custom={2}
            variants={fadeUp}
            className="font-serif-display italic mt-10 max-w-2xl text-2xl md:text-3xl leading-[1.15]"
          >
            "There is no cure for nuclear war —{" "}
            <span className="not-italic font-bold text-[hsl(var(--primary))]">
              only prevention.
            </span>
            "
          </motion.p>

          <motion.p
            initial="hidden"
            animate="show"
            custom={3}
            variants={fadeUp}
            className="font-body mt-6 max-w-xl text-lg md:text-xl leading-relaxed opacity-90"
          >
            Ken Keyes Jr.'s 1981 anti-nuclear classic — restored as a free,
            sharable digital edition. One more reader could be the one that
            tips the field.
          </motion.p>

          <motion.div
            initial="hidden"
            animate="show"
            custom={4}
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link to="/read" className="btn-brutal" data-testid="hero-cta-read">
              <BookOpen size={18} />
              Read The Book
              <ArrowRight size={18} />
            </Link>
            <a href="#signup" className="btn-ghost" data-testid="hero-cta-join">
              Join NewWaysToday
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1.2 }}
            className="absolute right-5 md:right-10 bottom-8 hidden md:flex items-center gap-3"
          >
            <span className="vertical-text">Scroll · 1952 · Koshima Island</span>
          </motion.div>
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee" aria-hidden>
        <div className="marquee__track">
          {Array.from({ length: 2 }).map((_, k) => (
            <React.Fragment key={k}>
              <span>This book is not copyrighted.</span>
              <span>·</span>
              <span>Reproduce it in whole or in part.</span>
              <span>·</span>
              <span>Translate it. Print it. Mail it.</span>
              <span>·</span>
              <span>Be the hundredth monkey.</span>
              <span>·</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ---------------- THREE PILLAR INTRO ---------------- */}
      <section
        className="border-b-2 border-current"
        data-testid="pillars-section"
      >
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-20 grid gap-10 md:grid-cols-3">
          {[
            {
              icon: Eye,
              title: "A Phenomenon",
              body:
                "When a critical number wake up to an idea, awareness leaps from mind to mind. The hundredth monkey is the tipping monkey.",
            },
            {
              icon: Users,
              title: "A Movement",
              body:
                "Keyes wrote the book as activism. The text begs to be copied and passed on — long before the internet made copying easy.",
            },
            {
              icon: Sparkles,
              title: "A Practice",
              body:
                "The work is interior, then exterior. Cultivate love and clarity; let the field strengthen each time another monkey tunes in.",
            },
          ].map(({ icon: Icon, title, body }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: i * 0.08, duration: 0.55 }}
              className="border-2 border-current p-7 bg-[hsl(var(--background))]"
              data-testid={`pillar-card-${i}`}
            >
              <Icon size={28} className="mb-4" />
              <h3 className="font-display uppercase font-bold text-2xl mb-3 tracking-tight">
                {title}
              </h3>
              <p className="font-body text-lg leading-relaxed opacity-90">{body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ---------------- THE PARABLE (scrollytelling) ---------------- */}
      <section
        className="relative border-b-2 border-current"
        data-testid="parable-section"
      >
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-24 grid gap-14 md:grid-cols-[1.1fr_1fr] items-start">
          <div className="md:sticky md:top-24">
            <div className="eyebrow mb-4">The Parable · 1952 — 1958</div>
            <h2 className="font-display uppercase font-bold text-5xl md:text-7xl leading-[0.9] tracking-tight">
              Imo<br />and the<br />Hundredth<br />Monkey.
            </h2>
            <div className="relative mt-10 border-2 border-current overflow-hidden">
              <img
                src={PARABLE_IMG}
                alt="A macaque on a rocky shore — symbolic of the Koshima troop"
                className="w-full h-[360px] object-cover duotone"
                loading="lazy"
              />
              <div className="absolute bottom-3 right-3 bg-[hsl(var(--background))] border-2 border-current px-3 py-1 font-display uppercase tracking-widest text-[0.7rem]">
                Koshima Island · Macaca fuscata
              </div>
            </div>
          </div>

          <div className="space-y-7 md:pt-2">
            {parableLines.map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.6, delay: i * 0.05 }}
                className={
                  "font-serif-display leading-tight " +
                  (i === 7
                    ? "text-4xl md:text-6xl font-bold text-[hsl(var(--primary))]"
                    : "text-xl md:text-2xl")
                }
              >
                {line}
              </motion.p>
            ))}

            <motion.blockquote
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7 }}
              className="border-l-4 border-[hsl(var(--primary))] pl-6 mt-10"
            >
              <p className="font-body italic text-xl leading-relaxed">
                "When a certain critical number achieves an awareness, this new
                awareness may be communicated from mind to mind."
              </p>
              <footer className="eyebrow mt-3">Ken Keyes, Jr.</footer>
            </motion.blockquote>

            <Link
              to="/read#the-story"
              className="btn-brutal mt-6"
              data-testid="parable-read-cta"
            >
              Read the full parable
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ---------------- WARNING DIVIDER ---------------- */}
      <section
        className="relative border-b-2 border-current overflow-hidden"
        data-testid="warning-divider"
      >
        <div
          className="absolute inset-0 -z-10 duotone-strong"
          style={{
            backgroundImage: `url(${WARNING_IMG})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          aria-hidden
        />
        <div
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(180deg, hsl(var(--background)) 0%, hsl(var(--background) / 0.25) 50%, hsl(var(--background)) 100%)",
          }}
          aria-hidden
        />
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-32 md:py-40 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="eyebrow"
          >
            On the brink · then & now
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display uppercase font-bold mt-4 text-5xl md:text-8xl leading-[0.88] tracking-tight max-w-5xl mx-auto"
          >
            Nuclear war can <span className="text-[hsl(var(--primary))]">end</span> the way we live.
            <br />It cannot be <span className="italic">won</span>. It can only be <span className="italic">lost</span>.
          </motion.h2>
          <p className="font-serif-display italic mt-8 text-xl md:text-2xl opacity-80">
            — Ken Keyes, Jr., 1981. Forty-five years later, the missiles are still there.
          </p>
        </div>
      </section>

      {/* ---------------- SIGNUP ---------------- */}
      <section
        id="signup"
        className="border-b-2 border-current"
        data-testid="signup-section"
      >
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-24 grid gap-14 md:grid-cols-[1fr_1.2fr] items-start">
          <div>
            <div className="eyebrow mb-4">Join the awakening</div>
            <h2 className="font-display uppercase font-bold text-5xl md:text-7xl leading-[0.9] tracking-tight">
              Be<br />the next<br />monkey.
            </h2>
            <p className="font-body mt-6 text-lg leading-relaxed opacity-90 max-w-md">
              Sign up to NewWaysToday and we'll let you know when the next
              dispatches drop — essays, archive finds, peace-action calls.
              One email at a time. You can stop at any time.
            </p>
            <div className="mt-8">
              <ShareBar title="The Hundredth Monkey" />
            </div>
            <div className="mt-10">
              <div className="eyebrow mb-3">Follow the signal</div>
              <div className="flex flex-wrap gap-3" data-testid="home-social-links">
                {SOCIALS.map(({ key, label, href, icon: Icon }) => (
                  <a
                    key={key}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                    data-testid={`home-social-${key}`}
                  >
                    <Icon size={14} />
                    <span>{label}</span>
                  </a>
                ))}
              </div>
            </div>
            <div className="mt-10 hidden md:block border-2 border-current overflow-hidden max-w-sm">
              <img
                src="/images/monkey-poster.jpg"
                alt="The Hundredth Monkey — activist poster, NewWaysToday edition"
                className="w-full object-cover"
                loading="lazy"
                data-testid="home-monkey-poster"
              />
              <div className="border-t-2 border-current px-3 py-2 font-display uppercase tracking-widest text-[0.65rem] opacity-80">
                NewWaysToday edition poster
              </div>
            </div>
          </div>
          <div
            className="border-2 border-current bg-[hsl(var(--card))] p-7 md:p-10"
            style={{ boxShadow: "8px 8px 0 0 hsl(var(--primary))" }}
          >
            <SignupForm />
          </div>
        </div>
      </section>
    </main>
  );
}
