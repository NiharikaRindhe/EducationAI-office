import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FlaskConical,
  Atom,
  Zap,
  Dna,
  Sparkles,
  BookOpen,
  ArrowRight,
  Activity,
  Compass,
  Waves,
  Eye,
  Microscope,
} from "lucide-react";
import { physicsTabsFor, subjectOpenFor, useLabClass, useLabsBase } from "../../../lib/labAccess";
import { unitsForClass } from "../../../data/biologyRegistry";

const PHYSICS_TAB_ICONS = { motion: Activity, friction: Compass, sound: Waves, power: Zap, optics: Eye };

export default function ScienceHub() {
  const navigate = useNavigate();
  // Everything below is for the student's own class only: see src/lib/labAccess.ts.
  const labClass = useLabClass();
  const labsBase = useLabsBase();
  const physicsTabs = physicsTabsFor(labClass);
  const bioTopicCount = unitsForClass(labClass).reduce((n, unit) => n + unit.topics.length, 0);

  /* No dark mode here: this page is part of the portal, which is light
     throughout. Each lab inside keeps its own Light/Dark toggle. */

  const allCards = [
    {
      id: "chemistry",
      title: "Chemistry",
      subtitle: "Reactions, Molecular Synthesis & Periodic Table",
      badge: `CLASS ${labClass} CHEMISTRY`,
      icon: FlaskConical,
      color: "#8b5cf6",
      gradient: "from-violet-600 to-indigo-600",
      accentBg: "bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20",
      glowBorder: "hover:border-violet-500/50 hover:shadow-violet-500/10",
      btnGradient: "bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white",
      description:
        "Real-time chemical synthesis engine with reaction balancing, beaker thermal controls, AI compound crafter, and an interactive 118-element periodic table.",
      path: `${labsBase}/chemistry`,
      actionText: "Enter Chemistry Lab",
      highlights: [
        { icon: FlaskConical, text: "Interactive Reaction Beaker & Heat Control" },
        { icon: Atom, text: "118 Elements with Electron Configurations" },
        { icon: Sparkles, text: "AI Synthesis Explanations & Diagnostics" },
      ],
    },
    {
      id: "physics",
      title: "Physics",
      subtitle: physicsTabs.map((tab) => tab.topic).join(" · "),
      badge: `CLASS ${labClass} PHYSICS`,
      icon: Zap,
      color: "#0284c7",
      gradient: "from-sky-600 to-cyan-600",
      accentBg: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
      glowBorder: "hover:border-sky-500/50 hover:shadow-sky-500/10",
      btnGradient: "bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-500 hover:to-cyan-500 text-white",
      description: physicsTabs.map((tab) => tab.description).join(" "),
      path: `${labsBase}/physics`,
      actionText: "Launch Physics Hub",
      highlights: physicsTabs.map((tab) => ({
        icon: PHYSICS_TAB_ICONS[tab.id] ?? Zap,
        text: tab.label === tab.topic ? tab.label : `${tab.label}: ${tab.topic}`,
      })),
    },
    {
      id: "biology",
      title: "Biology",
      subtitle: "NCERT Curriculum Anatomies & Cellular Hotspots",
      badge: `CLASS ${labClass} BIOLOGY`,
      icon: Dna,
      color: "#10b981",
      gradient: "from-emerald-600 to-teal-600",
      accentBg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
      glowBorder: "hover:border-emerald-500/50 hover:shadow-emerald-500/10",
      btnGradient: "bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white",
      description:
        "High-definition biological illustrations with interactive hotspot placement tests, anatomical guides, and timed recall quizzes.",
      path: `${labsBase}/biology/diagram-hub`,
      actionText: "Explore Biology Hub",
      highlights: [
        { icon: Microscope, text: "NCERT Hotspot Identification & Recall" },
        { icon: BookOpen, text: `${bioTopicCount} NCERT diagrams for Class ${labClass}` },
        { icon: Sparkles, text: "Study Mode & Timed Quiz Mode with Scoring" },
      ],
    },
  ];

  // Chemistry and Physics are Class 9-10; Biology is Class 6-10.
  const cards = allCards.filter((card) => subjectOpenFor(card.id, labClass));

  const intro = cards.length === 1 && cards[0].id === "biology"
    ? "Interactive NCERT diagrams with study mode and timed recall quizzes."
    : "Interactive NCERT simulations, reactions and diagrams for your class.";

  return (
    /* h-full + overflow-y-auto: embedded in the portal, this page sits in a
       fixed-height, overflow-hidden content area, so it owns its scrollbar. */
    <div className="h-full w-full overflow-y-auto bg-[#f8fafc] text-slate-800 font-sans">
      {/* Centred on the screen both ways: with one card (Classes 6-8) a
          left-aligned layout left most of the page empty. */}
      <div className="mx-auto flex min-h-full w-full max-w-6xl flex-col justify-center px-5 py-8 sm:px-8">
        {/* ── Heading ─────────────────────────────────────────────────────── */}
        <header className="mb-7 text-center">
          <span className="inline-flex items-center rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-teal-700">
            Class {labClass}
          </span>
          <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[28px]">
            Choose a lab
          </h2>
          <p className="mx-auto mt-1 max-w-xl text-sm leading-relaxed text-slate-500">{intro}</p>
        </header>

        {/* ── Subject cards: sized to content, not stretched to the row ───── */}
        {cards.length === 1 ? (
          /* One subject (Classes 6-8): a wide card the width of the heading
             block, so the page reads as one centred unit rather than a narrow
             column under a wide title. */
          (() => {
            const card = cards[0];
            const MainIcon = card.icon;
            return (
              <motion.button
                type="button"
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.995 }}
                onClick={() => navigate(card.path)}
                className="group mx-auto grid w-full max-w-2xl grid-cols-1 gap-5 rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition-shadow hover:shadow-lg cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 sm:grid-cols-[1fr_1px_1fr] sm:gap-6"
              >
                <div className="flex flex-col">
                  <div
                    className="flex h-11 w-11 items-center justify-center rounded-xl"
                    style={{ background: `${card.color}1a`, color: card.color }}
                  >
                    <MainIcon size={22} />
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-900">{card.title}</h3>
                  <p className="mt-0.5 text-[13px] font-medium leading-snug text-slate-500 sm:mb-6">{card.subtitle}</p>
                  <span
                    className="mt-4 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-lg text-[13px] font-semibold text-white transition-opacity group-hover:opacity-90 sm:mt-auto"
                    style={{ background: card.color }}
                  >
                    {card.actionText}
                    <ArrowRight size={15} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </div>
                <div className="hidden bg-slate-100 sm:block" />
                <div className="flex flex-col justify-center">
                  <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">In this lab</p>
                  <ul className="space-y-3">
                    {card.highlights.map((h, i) => {
                      const HIcon = h.icon;
                      return (
                        <li key={i} className="flex items-start gap-2.5 text-[13px] leading-snug text-slate-600">
                          {HIcon && (
                            <span
                              className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md"
                              style={{ background: `${card.color}14`, color: card.color }}
                            >
                              <HIcon size={13} />
                            </span>
                          )}
                          <span className="pt-0.5">{h.text}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </motion.button>
            );
          })()
        ) : (
          /* auto-fit + justify-center: empty tracks collapse, so the cards sit
             centred whether there are two or three of them. */
          <div className="grid grid-cols-1 justify-center gap-4 sm:grid-cols-[repeat(auto-fit,minmax(260px,300px))]">
            {cards.map((card) => {
              const MainIcon = card.icon;
              return (
                <motion.button
                  key={card.id}
                  type="button"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => navigate(card.path)}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition-shadow hover:shadow-lg cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                      style={{ background: `${card.color}1a`, color: card.color }}
                    >
                      <MainIcon size={20} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold leading-tight tracking-tight text-slate-900">
                        {card.title}
                      </h3>
                      <p className="mt-0.5 line-clamp-2 text-[12px] font-medium leading-snug text-slate-500">{card.subtitle}</p>
                    </div>
                  </div>
  
                  <ul className="mb-5 mt-4 space-y-2 border-t border-slate-100 pt-4">
                    {card.highlights.map((h, i) => {
                      const HIcon = h.icon;
                      return (
                        <li key={i} className="flex items-start gap-2 text-[12.5px] leading-snug text-slate-600">
                          {HIcon && <HIcon size={14} className="mt-px shrink-0" style={{ color: card.color }} />}
                          <span>{h.text}</span>
                        </li>
                      );
                    })}
                  </ul>
  
                  {/* mt-auto: buttons line up across cards with different highlight counts */}
                  <span
                    className="mt-auto inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg text-[12.5px] font-semibold text-white transition-opacity group-hover:opacity-90"
                    style={{ background: card.color }}
                  >
                    {card.actionText}
                    <ArrowRight size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
                  </span>
                </motion.button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
