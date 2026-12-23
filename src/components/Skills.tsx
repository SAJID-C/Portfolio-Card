"use client";

import React, { useState } from "react";
import { Terminal, Database, Globe, Layers, Wrench, Code2 } from "lucide-react";
import { skillCategories } from "@/data/skills";

const iconMap: Record<string, React.ElementType> = {
  Programming: Code2,
  Backend: Terminal,
  Database: Database,
  Web: Globe,
  Engineering: Layers,
  Tools: Wrench,
};

type Layer = "web" | "api" | "db";

// Which layers of the diagram light up for each skill row.
const layerMap: Record<string, Layer[]> = {
  Programming: ["api"],
  Backend: ["api"],
  Database: ["db"],
  Web: ["web"],
  Engineering: ["web", "api", "db"],
  Tools: ["web", "api", "db"],
};

export function Skills() {
  const [active, setActive] = useState("Backend");

  return (
    <section id="skills" className="py-20 sm:py-28 border-t border-cream-300/80 dark:border-dark-700/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <span className="text-xs font-mono font-semibold tracking-wider text-terracotta-500 uppercase">
            Technical Competencies
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal-900 dark:text-cream-50 mt-2 tracking-tight">
            Skills &amp; Technologies<span className="text-terracotta-500">.</span>
          </h2>
          <p className="text-sm sm:text-base text-charcoal-600 dark:text-charcoal-400 mt-2">
            How I build software, layer by layer.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 w-full max-w-md lg:max-w-none mx-auto">
            <StackDiagram active={layerMap[active] ?? []} />
          </div>

          <ul className="lg:col-span-7 rounded-2xl bg-white dark:bg-dark-850 border border-cream-300 dark:border-dark-700 shadow-soft divide-y divide-cream-200 dark:divide-dark-700 overflow-hidden">
            {skillCategories.map((item) => {
              const Icon = iconMap[item.category] || Terminal;
              const on = active === item.category;
              return (
                <li
                  key={item.category}
                  tabIndex={0}
                  onMouseEnter={() => setActive(item.category)}
                  onFocus={() => setActive(item.category)}
                  onClick={() => setActive(item.category)}
                  className={`grid grid-cols-1 sm:grid-cols-[11rem_1fr] gap-3 sm:gap-5 items-center p-5 sm:px-6 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-terracotta-500 ${
                    on ? "bg-terracotta-50 dark:bg-dark-800" : ""
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5 flex-none text-terracotta-500" />
                    <h3 className="font-serif text-lg font-medium text-charcoal-900 dark:text-cream-50">{item.category}</h3>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {item.skills.map((skill) => (
                      <li
                        key={skill}
                        className="px-2.5 py-1 text-xs font-mono rounded-md bg-cream-50 dark:bg-dark-900 text-charcoal-800 dark:text-cream-200 border border-cream-300 dark:border-dark-700"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
        </div>

      </div>
    </section>
  );
}

// Isometric drawing of a software system: web, backend API and database.
function StackDiagram({ active }: { active: Layer[] }) {
  return (
    <svg
      viewBox="0 0 470 450"
      role="img"
      aria-label="Layered software system: web interface on top of a backend API on top of a database"
      className="w-full h-auto"
    >
      <path d="M170 148V158M170 293V303" className="stroke-terracotta-500" strokeWidth="2" strokeDasharray="3 4" />

      <Slab y={70} label="Web" on={active.includes("web")}>
        <rect x="-36" y="-28" width="72" height="56" rx="6" />
        <path d="M-36 -12H36M-26 -20h2M-17 -20h2M-22 2H8M-22 14H22" />
      </Slab>
      <Slab y={215} label="Backend API" on={active.includes("api")}>
        <path d="M-14 -20L-36 0l22 20M14 -20L36 0 14 20M6 -26L-6 26" />
      </Slab>
      <Slab y={360} label="Database" on={active.includes("db")}>
        <ellipse cx="0" cy="-20" rx="28" ry="10" />
        <path d="M-28 -20V20c0 6 13 10 28 10s28-4 28-10V-20M-28 0c0 6 13 10 28 10s28-4 28-10" />
      </Slab>
    </svg>
  );
}

function Slab({ y, label, on, children }: { y: number; label: string; on: boolean; children: React.ReactNode }) {
  const edge = on ? "stroke-terracotta-700" : "stroke-cream-400 dark:stroke-dark-600";
  return (
    <g transform={`translate(170 ${y})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M-150 0L0 55V77L-150 22Z" strokeWidth="1.5" className={`${edge} transition-colors ${on ? "fill-terracotta-600" : "fill-cream-200 dark:fill-dark-800"}`} />
      <path d="M150 0L0 55V77L150 22Z" strokeWidth="1.5" className={`${edge} transition-colors ${on ? "fill-terracotta-700" : "fill-cream-300 dark:fill-dark-700"}`} />
      <path d="M0 -55L150 0 0 55-150 0Z" strokeWidth="1.5" className={`${edge} transition-colors ${on ? "fill-terracotta-500" : "fill-white dark:fill-dark-850"}`} />
      {/* Icon on the top face, kept upright so it stays readable */}
      <g transform="scale(.9)" fill="none" strokeWidth="3.5" className={on ? "stroke-white" : "stroke-terracotta-500"}>
        {children}
      </g>
      <path d="M158 0H184" strokeWidth="1.5" strokeDasharray="3 4" className="stroke-cream-400 dark:stroke-dark-600" />
      <text x="192" y="5" className={`font-mono text-[15px] font-semibold ${on ? "fill-terracotta-600 dark:fill-terracotta-400" : "fill-charcoal-600 dark:fill-charcoal-300"}`}>
        {label}
      </text>
    </g>
  );
}
