"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Building2, MapPin, CheckCircle2, ExternalLink, X, Maximize2 } from "lucide-react";
import { experiencesData, ExperienceItem } from "@/data/experience";

type Proof = NonNullable<ExperienceItem["proofs"]>[number];

export function Experience() {
  const [openProof, setOpenProof] = useState<Proof | null>(null);

  return (
    <section id="experience" className="py-20 sm:py-28 border-t border-cream-300/80 dark:border-dark-700/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <span className="text-xs font-mono font-semibold tracking-wider text-terracotta-500 uppercase">
            Professional Journey
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal-900 dark:text-cream-50 mt-2 tracking-tight">
            Experience<span className="text-terracotta-500">.</span>
          </h2>
          <p className="text-sm sm:text-base text-charcoal-600 dark:text-charcoal-400 mt-2">
            Active roles spanning practical software engineering, curriculum design, and technical instruction.
          </p>
        </div>

        {/* Experience Timeline Cards */}
        <div className="space-y-8">
          {experiencesData.map((item) => (
            <div
              key={item.id}
              className="relative overflow-hidden rounded-2xl p-6 sm:p-8 bg-white dark:bg-dark-850 border border-cream-300 dark:border-dark-700 shadow-soft transition-all hover:border-terracotta-400"
            >
              {item.image && (
                <div className="relative -mx-6 -mt-6 sm:-mx-8 sm:-mt-8 mb-6 h-44 sm:h-60 lg:h-80 border-b border-cream-300 dark:border-dark-700 bg-cream-200 dark:bg-dark-800">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(max-width: 1280px) 100vw, 1216px"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-semibold bg-terracotta-50 dark:bg-terracotta-900/30 text-terracotta-600 dark:text-terracotta-300 border border-terracotta-200 dark:border-terracotta-800 mb-2">
                    {item.period}
                  </div>
                  <h3 className="font-serif text-2xl sm:text-3xl font-medium text-charcoal-900 dark:text-cream-50">
                    {item.role}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-charcoal-600 dark:text-charcoal-400 mt-2 font-medium">
                    <span className="flex items-center gap-1.5 text-terracotta-600 dark:text-terracotta-400 font-semibold">
                      <Building2 className="w-4 h-4" />
                      {item.organization}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin className="w-4 h-4" />
                      {item.location}
                    </span>
                  </div>
                </div>
              </div>

              <p className="max-w-4xl text-sm sm:text-base text-charcoal-700 dark:text-charcoal-300 leading-relaxed">
                {item.description}
              </p>

              {item.focusAreas.length > 0 && (
              <div className="mt-6">
                <h4 className="text-xs font-mono font-bold tracking-wider text-charcoal-500 uppercase mb-3">
                  Focus Areas &amp; Deliverables
                </h4>
                <div className="flex flex-wrap gap-2">
                  {item.focusAreas.map((area, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg bg-cream-50 dark:bg-dark-800 text-charcoal-800 dark:text-cream-200 border border-cream-200 dark:border-dark-700"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-terracotta-500" />
                      {area}
                    </span>
                  ))}
                </div>
              </div>
              )}

              {item.proofs && item.proofs.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-xs font-mono font-bold tracking-wider text-charcoal-500 uppercase mb-3">
                    {item.proofs[0].label}
                  </h4>
                  <div className={item.proofs.length > 1 ? "grid grid-cols-1 gap-5 sm:grid-cols-2" : ""}>
                    {item.proofs.map((p) => (
                      <ProofPreview key={p.url} proof={p} onOpen={() => setOpenProof(p)} />
                    ))}
                  </div>
                </div>
              )}

              {item.link && (
                <a
                  href={item.link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-terracotta-600 dark:text-terracotta-400 hover:underline"
                >
                  <ExternalLink className="w-4 h-4" />
                  {item.link.label}
                </a>
              )}
            </div>
          ))}
        </div>

      </div>
      <ProofLightbox proof={openProof} onClose={() => setOpenProof(null)} />
    </section>
  );
}

function BrowserBar({ url }: { url: string }) {
  return (
    <div className="flex items-center gap-2 px-3 py-2 bg-cream-100 dark:bg-dark-800 border-b border-cream-300 dark:border-dark-700">
      <span className="flex gap-1.5 flex-none" aria-hidden="true">
        <span className="w-2.5 h-2.5 rounded-full bg-terracotta-500" />
        <span className="w-2.5 h-2.5 rounded-full bg-cream-300 dark:bg-dark-700" />
        <span className="w-2.5 h-2.5 rounded-full bg-cream-300 dark:bg-dark-700" />
      </span>
      <span className="min-w-0 flex-1 truncate text-[11px] font-mono text-charcoal-600 dark:text-charcoal-300 bg-white dark:bg-dark-900 border border-cream-200 dark:border-dark-700 rounded-md px-2.5 py-1">
        {url}
      </span>
    </div>
  );
}

function ProofPreview({ proof, onOpen }: { proof: Proof; onOpen: () => void }) {
  const portrait = proof.thumb.height > proof.thumb.width;
  return (
    <div className="min-w-0">
      {proof.title && (
        <p className="mb-2 text-sm font-semibold text-charcoal-800 dark:text-cream-100">{proof.title}</p>
      )}
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open the full ${proof.site} page screenshot: ${proof.title ?? proof.label}`}
        className={`group block w-full ${portrait ? "max-w-[260px]" : "max-w-xl"} text-left rounded-xl overflow-hidden border border-cream-300 dark:border-dark-700 bg-white dark:bg-dark-900 shadow-soft hover:border-terracotta-400 hover:shadow-warm transition-all`}
      >
        <BrowserBar url={proof.url} />
        <div className="relative">
          <Image
            src={proof.thumb.src}
            alt={proof.thumb.alt}
            width={proof.thumb.width}
            height={proof.thumb.height}
            sizes={portrait ? "260px" : "(max-width: 640px) 100vw, 576px"}
            className="w-full h-auto"
          />
          <span className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-charcoal-900/80 text-white opacity-90 group-hover:opacity-100">
            <Maximize2 className="w-3.5 h-3.5" />
            View full page
          </span>
        </div>
      </button>
      <p className="mt-2 text-[11px] font-mono text-charcoal-500 dark:text-charcoal-400">
        Screenshot of the live {proof.site} page, captured {proof.captured}.
      </p>
    </div>
  );
}

function ProofLightbox({ proof, onClose }: { proof: Proof | null; onClose: () => void }) {
  useEffect(() => {
    if (!proof) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", onKey);
    };
  }, [proof, onClose]);

  if (!proof) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-charcoal-950/75 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={proof.label}
    >
      <div
        className="w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl overflow-hidden bg-cream-50 dark:bg-dark-900 border border-cream-300 dark:border-dark-700 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center gap-3 justify-between px-4 sm:px-5 py-3 border-b border-cream-300 dark:border-dark-700">
          <div className="min-w-0">
            <p className="font-serif text-lg font-medium text-charcoal-900 dark:text-cream-50">{proof.title ?? proof.label}</p>
            <p className="text-[11px] font-mono text-charcoal-500 dark:text-charcoal-400">
              Screenshot of the live page, captured {proof.captured}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={proof.url}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg bg-terracotta-500 hover:bg-terracotta-600 text-white transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              View on {proof.site}
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="p-2 rounded-lg text-charcoal-500 hover:text-charcoal-900 dark:hover:text-cream-50 hover:bg-cream-200 dark:hover:bg-dark-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
        <BrowserBar url={proof.url} />
        <div className="overflow-y-auto bg-white">
          <Image
            src={proof.full.src}
            alt={proof.full.alt}
            width={proof.full.width}
            height={proof.full.height}
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="w-full h-auto"
          />
        </div>
      </div>
    </div>
  );
}
