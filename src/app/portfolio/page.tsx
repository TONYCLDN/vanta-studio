'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';
import { portfolioItems, categories } from '@/data/portfolio';

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered =
    activeFilter === 'all'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 px-6 md:px-10 max-w-[1400px] mx-auto">
        <AnimatedSection>
          <span className="text-[10px] tracking-[0.4em] uppercase text-gold block mb-4">
            Our Work
          </span>
          <h1 className="font-serif text-6xl md:text-8xl text-ivory leading-[0.9]">
            Portfolio
          </h1>
          <p className="text-smoke text-base max-w-lg mt-6 leading-relaxed">
            A selection of AI-generated brand campaigns, fashion editorials,
            cinema, and music videos created for the world&apos;s most ambitious
            brands.
          </p>
        </AnimatedSection>
      </section>

      {/* Filters */}
      <section className="px-6 md:px-10 max-w-[1400px] mx-auto mb-16">
        <AnimatedSection delay={0.2}>
          <div className="flex flex-wrap gap-4 border-b border-graphite/30 pb-6">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`text-[11px] tracking-[0.2em] uppercase px-5 py-2 transition-all duration-300 ${
                  activeFilter === cat.id
                    ? 'bg-gold text-void'
                    : 'text-smoke hover:text-ivory border border-graphite/50 hover:border-charcoal'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </AnimatedSection>
      </section>

      {/* Grid */}
      <section className="px-6 md:px-10 max-w-[1400px] mx-auto pb-32">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                id={item.slug}
                className="group cursor-pointer"
              >
                {/* Image area */}
                <div
                  className="aspect-[3/4] relative overflow-hidden"
                  style={{ background: item.gradient }}
                >
                  {/* Decorative */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-20 transition-opacity duration-700">
                    <div className="w-24 h-24 border border-white/20 rounded-full group-hover:scale-[2] transition-transform duration-1000" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-serif text-white/10 text-8xl group-hover:text-white/20 transition-colors duration-700 select-none">
                      {String(item.id).padStart(2, '0')}
                    </span>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-void/0 group-hover:bg-void/60 transition-all duration-500 flex items-end">
                    <div className="p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                      <p className="text-pearl text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="mt-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] tracking-[0.3em] uppercase text-gold">
                      {item.client}
                    </span>
                    <span className="text-[10px] tracking-[0.2em] text-ash">
                      {item.year}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl text-ivory group-hover:text-gold transition-colors duration-300">
                    {item.title}
                  </h3>
                  <span className="text-[10px] tracking-[0.2em] uppercase text-smoke mt-1 block">
                    {item.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Featured Case Study */}
      <section className="py-32 px-6 md:px-10 bg-onyx border-y border-graphite/30">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <span className="text-[10px] tracking-[0.4em] uppercase text-gold block mb-4">
              Featured Case Study
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-ivory mb-8">
              Ethereal Bloom &mdash; Gucci
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mt-12">
            <AnimatedSection delay={0.1}>
              <div
                className="aspect-square"
                style={{ background: portfolioItems[0].gradient }}
              >
                <div className="w-full h-full flex items-center justify-center">
                  <div className="w-32 h-32 border border-white/10 rounded-full animate-pulse-glow" />
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="flex flex-col justify-center">
                <div className="grid grid-cols-2 gap-6 mb-10">
                  <div>
                    <span className="text-[10px] tracking-[0.3em] uppercase text-gold block mb-2">
                      Client
                    </span>
                    <p className="text-ivory text-sm">Gucci</p>
                  </div>
                  <div>
                    <span className="text-[10px] tracking-[0.3em] uppercase text-gold block mb-2">
                      Category
                    </span>
                    <p className="text-ivory text-sm">Fashion Campaign</p>
                  </div>
                  <div>
                    <span className="text-[10px] tracking-[0.3em] uppercase text-gold block mb-2">
                      Year
                    </span>
                    <p className="text-ivory text-sm">2025</p>
                  </div>
                  <div>
                    <span className="text-[10px] tracking-[0.3em] uppercase text-gold block mb-2">
                      Models Used
                    </span>
                    <p className="text-ivory text-sm">
                      Midjourney, Flux, Custom LoRA
                    </p>
                  </div>
                </div>
                <p className="text-pearl text-sm leading-relaxed mb-6">
                  {portfolioItems[0].longDescription}
                </p>
                <div className="flex gap-8 text-center pt-6 border-t border-graphite/30">
                  <div>
                    <span className="font-serif text-3xl text-gold">200M+</span>
                    <p className="text-ash text-xs mt-1">Impressions</p>
                  </div>
                  <div>
                    <span className="font-serif text-3xl text-gold">48</span>
                    <p className="text-ash text-xs mt-1">Assets Delivered</p>
                  </div>
                  <div>
                    <span className="font-serif text-3xl text-gold">12</span>
                    <p className="text-ash text-xs mt-1">Days to Deliver</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
