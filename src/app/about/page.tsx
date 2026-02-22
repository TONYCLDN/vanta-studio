'use client';

import Link from 'next/link';
import AnimatedSection from '@/components/AnimatedSection';

const values = [
  {
    title: 'Vision Over Volume',
    desc: 'We don\'t mass-produce content. Every project receives the creative direction and intentionality of a boutique agency, amplified by AI capabilities.',
  },
  {
    title: 'Craft in the New Medium',
    desc: 'AI is our tool, not our director. Every image, every frame is conceived, directed, and curated by human creatives with decades of collective experience.',
  },
  {
    title: 'Transparency Always',
    desc: 'We never misrepresent our work. Every client knows our output is AI-generated, and we champion ethical practices across the industry.',
  },
  {
    title: 'Impossible Made Real',
    desc: 'We specialise in creating visuals that couldn\'t exist through traditional production — worlds, textures, and moments that push beyond physical limitation.',
  },
];

const timeline = [
  { year: '2024', event: 'Vanta Studio founded by Rhian in London' },
  { year: '2024', event: 'First major campaign — Burberry "Fractured Light"' },
  { year: '2025', event: 'Expanded to fashion, cinema, and music verticals' },
  { year: '2025', event: 'Gucci "Ethereal Bloom" — 200M+ impressions' },
  { year: '2025', event: 'Netflix commission — "Midnight Reverie" short film' },
  { year: '2026', event: 'Working with 15+ global brands across 4 continents' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 px-6 md:px-10 max-w-[1400px] mx-auto">
        <AnimatedSection>
          <span className="text-[10px] tracking-[0.4em] uppercase text-gold block mb-4">
            Our Story
          </span>
          <h1 className="font-serif text-6xl md:text-8xl text-ivory leading-[0.9]">
            About Vanta
          </h1>
          <p className="text-smoke text-base max-w-2xl mt-6 leading-relaxed">
            We&apos;re a premium AI creative agency founded on the belief that
            the most powerful visuals come from the intersection of human
            creative vision and generative AI technology.
          </p>
        </AnimatedSection>
      </section>

      {/* Founder Section */}
      <section className="py-20 px-6 md:px-10 border-y border-graphite/30">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <div className="aspect-[3/4] bg-gradient-to-br from-onyx via-graphite to-charcoal relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-40 h-40 border border-gold/20 rounded-full animate-pulse-glow" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 border border-charcoal rounded-full animate-spin-slow" />
              </div>
              <div className="absolute bottom-8 left-8">
                <span className="text-[10px] tracking-[0.3em] uppercase text-gold">
                  Founder & Creative Director
                </span>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div>
              <h2 className="font-serif text-5xl md:text-6xl text-ivory mb-6">
                Rhian
              </h2>
              <p className="text-pearl text-sm leading-relaxed mb-6">
                Rhian founded Vanta Studio with a singular vision: to prove that
                AI-generated creative work can match — and exceed — the quality
                of traditional production, while opening up entirely new realms
                of visual possibility.
              </p>
              <p className="text-pearl text-sm leading-relaxed mb-6">
                With a background in art direction and fashion photography,
                Rhian brings a deep understanding of visual storytelling to
                every project. She believes the future of creative work isn&apos;t
                about replacing human vision with machines — it&apos;s about
                amplifying human vision to heights that neither could reach
                alone.
              </p>
              <p className="text-pearl text-sm leading-relaxed">
                Under her creative direction, Vanta has produced campaigns for
                some of the world&apos;s most prestigious brands, earning
                recognition for work that blurs the line between the generated
                and the real.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Quote */}
      <section className="py-32 px-6 md:px-10">
        <AnimatedSection>
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-12 h-px bg-gold mx-auto mb-12" />
            <blockquote className="font-serif text-3xl md:text-5xl text-ivory leading-snug italic">
              &ldquo;The tools have changed. The eye hasn&apos;t. And
              that&apos;s why this work matters.&rdquo;
            </blockquote>
            <div className="mt-10">
              <span className="text-gold text-sm tracking-[0.15em]">Rhian</span>
              <span className="text-ash text-sm ml-2">
                &mdash; Founder, Vanta Studio
              </span>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* Values */}
      <section className="py-32 px-6 md:px-10 bg-onyx border-y border-graphite/30">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <span className="text-[10px] tracking-[0.4em] uppercase text-gold block mb-4">
              What Drives Us
            </span>
            <h2 className="font-serif text-5xl md:text-6xl text-ivory mb-20">
              Our Values
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-graphite/30">
            {values.map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 0.1}>
                <div className="bg-onyx p-10 md:p-14 h-full">
                  <h3 className="font-serif text-2xl md:text-3xl text-ivory mb-4">
                    {value.title}
                  </h3>
                  <p className="text-smoke text-sm leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-32 px-6 md:px-10 max-w-[1400px] mx-auto">
        <AnimatedSection>
          <span className="text-[10px] tracking-[0.4em] uppercase text-gold block mb-4">
            Our Journey
          </span>
          <h2 className="font-serif text-5xl md:text-6xl text-ivory mb-20">
            Timeline
          </h2>
        </AnimatedSection>

        <div className="space-y-0">
          {timeline.map((item, i) => (
            <AnimatedSection key={i} delay={i * 0.08}>
              <div className="flex items-start gap-8 py-6 border-b border-graphite/30 group hover:border-charcoal transition-colors duration-300">
                <span className="text-gold/60 text-[11px] tracking-[0.3em] font-mono shrink-0 mt-1">
                  {item.year}
                </span>
                <p className="text-pearl text-base group-hover:text-ivory transition-colors duration-300">
                  {item.event}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 md:px-10 bg-onyx border-t border-graphite/30">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-[10px] tracking-[0.4em] uppercase text-gold block mb-6">
              Work With Us
            </span>
            <h2 className="font-serif text-4xl md:text-6xl text-ivory leading-tight mb-8">
              Let&apos;s Create Together
            </h2>
            <p className="text-smoke text-base max-w-lg mx-auto mb-12 leading-relaxed">
              We&apos;re always looking for ambitious brands with bold visions.
              If that sounds like you, we&apos;d love to talk.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-gold text-void text-[12px] tracking-[0.2em] uppercase px-12 py-5 hover:bg-gold-light transition-colors duration-300"
            >
              Get in Touch
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </>
  );
}
