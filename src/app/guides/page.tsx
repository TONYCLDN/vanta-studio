'use client';

import Link from 'next/link';
import AnimatedSection from '@/components/AnimatedSection';
import { guides } from '@/data/guides';

export default function GuidesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 px-6 md:px-10 max-w-[1400px] mx-auto">
        <AnimatedSection>
          <span className="text-[10px] tracking-[0.4em] uppercase text-gold block mb-4">
            Learn With Us
          </span>
          <h1 className="font-serif text-6xl md:text-8xl text-ivory leading-[0.9]">
            Guides
          </h1>
          <p className="text-smoke text-base max-w-lg mt-6 leading-relaxed">
            In-depth guides on AI creative production — from prompting
            fundamentals to advanced multi-model workflows used by professional
            studios.
          </p>
        </AnimatedSection>
      </section>

      {/* Guides List */}
      <section className="px-6 md:px-10 max-w-[1400px] mx-auto pb-32">
        <div className="space-y-0">
          {guides.map((guide, i) => (
            <AnimatedSection key={guide.slug} delay={i * 0.08}>
              <Link href={`/guides/${guide.slug}`} className="group block">
                <div className="border-b border-graphite/30 py-10 md:py-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
                  {/* Number */}
                  <div className="md:col-span-1">
                    <span className="text-gold/40 text-[11px] tracking-[0.3em] font-mono">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="md:col-span-8">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-[10px] tracking-[0.2em] uppercase text-gold">
                        {guide.category}
                      </span>
                      <span className="text-charcoal">·</span>
                      <span className="text-[10px] tracking-[0.2em] text-ash">
                        {guide.readTime}
                      </span>
                    </div>
                    <h2 className="font-serif text-2xl md:text-3xl text-ivory group-hover:text-gold transition-colors duration-300 mb-3">
                      {guide.title}
                    </h2>
                    <p className="text-smoke text-sm leading-relaxed max-w-2xl">
                      {guide.excerpt}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div className="md:col-span-3 flex items-center md:justify-end">
                    <span className="text-smoke text-[12px] tracking-[0.2em] uppercase group-hover:text-gold transition-colors">
                      Read Guide
                      <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">
                        &rarr;
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </section>
    </>
  );
}
