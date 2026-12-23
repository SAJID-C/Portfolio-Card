import React from "react";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { companyData, productsData, type VentureItem } from "@/data/company";

export function Company() {
  return (
    <section id="company" className="py-20 sm:py-28 border-t border-cream-300/80 dark:border-dark-700/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <span className="text-xs font-mono font-semibold tracking-wider text-terracotta-500 uppercase">
            What I Am Building
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-charcoal-900 dark:text-cream-50 mt-2 tracking-tight">
            Company &amp; Products<span className="text-terracotta-500">.</span>
          </h2>
          <p className="text-sm sm:text-base text-charcoal-600 dark:text-charcoal-400 mt-2">
            The software company I founded and the products I am building.
          </p>
        </div>

        <div>
          <VentureCard item={companyData} />

          <h3 className="text-xs font-mono font-bold tracking-wider text-charcoal-500 dark:text-charcoal-400 uppercase mt-12 mb-4">
            My products
          </h3>
          <div className="space-y-6">
            {productsData.map((item) => (
              <VentureCard key={item.id} item={item} nested />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

function VentureCard({ item, nested = false }: { item: VentureItem; nested?: boolean }) {
  const Title = nested ? "h4" : "h3";
  return (
    <article className="grid grid-cols-1 md:grid-cols-2 overflow-hidden rounded-2xl bg-white dark:bg-dark-850 border border-cream-300 dark:border-dark-700 shadow-soft transition-all hover:border-terracotta-400">
      <div className="relative aspect-video md:aspect-auto md:min-h-[260px] lg:min-h-[340px] border-b md:border-b-0 md:border-r border-cream-300 dark:border-dark-700 bg-cream-200 dark:bg-dark-800">
        <Image
          src={item.image.src}
          alt={item.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 608px"
          className="object-cover object-left-top"
        />
      </div>

      <div className="min-w-0 p-6 sm:p-8 lg:p-10 self-center">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-3">
          <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-terracotta-50 dark:bg-dark-800 text-terracotta-600 dark:text-terracotta-300 border border-terracotta-200 dark:border-terracotta-800">
            {item.badge}
          </span>
          <span className="text-xs font-medium text-charcoal-600 dark:text-charcoal-400">{item.meta}</span>
        </div>

        <Title className="font-serif text-2xl font-medium text-charcoal-900 dark:text-cream-50 break-words">
          {item.name}
        </Title>
        <p className="mt-3 text-sm sm:text-base text-charcoal-700 dark:text-charcoal-300 leading-relaxed">
          {item.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <li
              key={tag}
              className="px-2.5 py-1 rounded-md text-xs font-mono bg-cream-100 dark:bg-dark-800 border border-cream-300 dark:border-dark-700 text-charcoal-700 dark:text-cream-200"
            >
              {tag}
            </li>
          ))}
        </ul>

        <a
          href={item.link.url}
          target="_blank"
          rel="noopener"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-terracotta-600 dark:text-terracotta-400 hover:underline"
        >
          <ExternalLink className="w-4 h-4" />
          {item.link.label}
        </a>
      </div>
    </article>
  );
}
