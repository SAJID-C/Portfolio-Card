"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Code,
  Layers,
  Database,
  Network,
  Globe,
  Cpu,
  Terminal,
  ArrowRight,
  BookOpenCheck,
} from "lucide-react";
import { teachingData } from "@/data/teaching";

const iconLookup: Record<string, React.ElementType> = {
  Code,
  Layers,
  Database,
  Network,
  Globe,
  Cpu,
  Terminal,
};

// Sample shown on the board for each topic.
const boardLines: Record<string, string[]> = {
  Programming: ["for item in items:", "    process(item)"],
  "Software Engineering": ["class OrderService:", "    def place(self, order):", "        ..."],
  "Database Management": ["SELECT name", "FROM students", "WHERE batch = 2026;"],
  "API Development": ["GET /api/courses", "200 OK", '{ "data": [] }'],
  "Web Development": ['<main class="lesson">', "  <h1>Hello</h1>", "</main>"],
  "AI-Assisted Development": ["ask  -> Explain this error", "read -> check the answer", "test -> then commit"],
  "Problem Solving": ["1. Reproduce", "2. Isolate", "3. Fix and verify"],
};

export function Teaching() {
  const [active, setActive] = useState(teachingData.topics[0].title);

  return (
    <section id="teaching" className="py-20 sm:py-28 border-t border-cream-300/80 dark:border-dark-700/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <span className="text-xs font-mono font-semibold tracking-wider text-terracotta-500 uppercase">
            Technical Education
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal-900 dark:text-cream-50 mt-2 tracking-tight">
            {teachingData.title}<span className="text-terracotta-500">.</span>
          </h2>
          <p className="text-lg sm:text-xl font-medium text-terracotta-600 dark:text-terracotta-400 mt-2">
            {teachingData.subtitle}
          </p>
          <p className="text-sm sm:text-base text-charcoal-600 dark:text-charcoal-400 mt-2 leading-relaxed">
            {teachingData.description}
          </p>
        </div>

        {/* Topics and classroom illustration */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-14">
          <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {teachingData.topics.map((topic, idx) => {
              const Icon = iconLookup[topic.iconName] || Terminal;
              const on = active === topic.title;
              const lastAlone = idx === teachingData.topics.length - 1 && teachingData.topics.length % 2 === 1;
              return (
                <li
                  key={topic.title}
                  tabIndex={0}
                  onMouseEnter={() => setActive(topic.title)}
                  onFocus={() => setActive(topic.title)}
                  onClick={() => setActive(topic.title)}
                  className={`flex gap-3.5 p-4 rounded-2xl border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-500 ${
                    on
                      ? "bg-terracotta-50 dark:bg-dark-800 border-terracotta-400"
                      : "bg-white dark:bg-dark-850 border-cream-300 dark:border-dark-700"
                  } ${lastAlone ? "sm:col-span-2" : ""}`}
                >
                  <div
                    className={`h-fit p-2.5 rounded-lg transition-colors ${
                      on ? "bg-terracotta-500 text-white" : "bg-cream-100 dark:bg-dark-800 text-terracotta-500"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-serif text-lg font-medium text-charcoal-900 dark:text-cream-50">{topic.title}</h3>
                    <p className="text-xs text-charcoal-600 dark:text-charcoal-400 leading-relaxed mt-1">{topic.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="lg:col-span-5 w-full max-w-md lg:max-w-none mx-auto">
            <Classroom topic={active} />
          </div>
        </div>

        {/* Flagship Course Offering */}
        <div className="rounded-3xl p-8 sm:p-12 bg-charcoal-900 dark:bg-dark-850 border border-charcoal-900 dark:border-dark-700 shadow-warm">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-semibold border border-terracotta-400 text-terracotta-300">
                <BookOpenCheck className="w-3.5 h-3.5" />
                <span>{teachingData.featuredCourse.badge}</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl font-medium text-cream-50 tracking-tight">
                {teachingData.featuredCourse.title}
              </h3>
              <p className="text-sm sm:text-base text-charcoal-300 leading-relaxed">
                {teachingData.featuredCourse.description}
              </p>
            </div>
            <Link
              href={teachingData.featuredCourse.ctaLink}
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold rounded-lg bg-terracotta-500 hover:bg-terracotta-600 text-white transition-all shadow-sm group"
            >
              <span>{teachingData.featuredCourse.ctaText}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <ol className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teachingData.featuredCourse.focusPoints.map((point, i) => (
              <li key={point} className="border-t border-charcoal-700 pt-4">
                <span className="block font-mono text-xs font-semibold text-terracotta-300 mb-2">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm text-cream-100 leading-relaxed">{point}</span>
              </li>
            ))}
          </ol>
        </div>

      </div>
    </section>
  );
}

// A teaching board with three learners in front of it.
function Classroom({ topic }: { topic: string }) {
  return (
    <svg
      viewBox="0 0 440 400"
      role="img"
      aria-label={`Classroom illustration: a teaching board showing a ${topic} example in front of three learners`}
      className="w-full h-auto"
    >
      <rect x="10" y="10" width="420" height="260" rx="18" className="fill-charcoal-900 dark:fill-dark-800 stroke-cream-400 dark:stroke-dark-600" strokeWidth="6" />
      <circle cx="40" cy="42" r="5" className="fill-terracotta-500" />
      <circle cx="58" cy="42" r="5" className="fill-terracotta-300" />
      <circle cx="76" cy="42" r="5" className="fill-cream-300" />
      <text x="34" y="92" className="fill-terracotta-300 font-mono text-[15px] font-semibold">
        {topic}
      </text>
      <path d="M34 108H406" className="stroke-charcoal-700" strokeWidth="1.5" />
      {(boardLines[topic] ?? []).map((line, i) => (
        <text key={line} x="34" y={145 + i * 34} xmlSpace="preserve" className="fill-cream-100 font-mono text-[17px]">
          {line}
        </text>
      ))}

      {/* Board stand */}
      <path d="M220 270v26M170 296h100" className="stroke-cream-400 dark:stroke-dark-600" strokeWidth="6" strokeLinecap="round" />

      {/* Learners */}
      {[90, 220, 350].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="332" r="20" className={i === 1 ? "fill-terracotta-500" : "fill-cream-400 dark:fill-dark-600"} />
          <path d={`M${x - 40} 398c0-24 18-40 40-40s40 16 40 40Z`} className={i === 1 ? "fill-terracotta-600" : "fill-cream-300 dark:fill-dark-700"} />
        </g>
      ))}
    </svg>
  );
}
