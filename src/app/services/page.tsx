'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import AnimatedSection from '@/components/AnimatedSection';

const services = [
  {
    num: '01',
    title: 'Brand Campaigns',
    desc: 'Visual identities and campaign assets that define the next era of your brand. From concept to final delivery, powered by cutting-edge generative AI.',
    details: [
      'Campaign concept & creative direction',
      'AI-generated hero imagery & key visuals',
      'Social media asset packages',
      'Brand guidelines for AI visual identity',
      'Multi-platform adaptation',
    ],
    deliverables: '20–100+ campaign assets',
    timeline: '2–3 weeks',
  },
  {
    num: '02',
    title: 'Cinema & Film',
    desc: 'Short films, commercials, and visual narratives that push the boundaries of synthetic storytelling. From storyboard to screen in days, not months.',
    details: [
      'AI storyboarding & pre-visualization',
      'Multi-model video generation (Sora, Runway, Kling)',
      'Professional editing & colour grading',
      'Sound design & music licensing',
      'Final delivery in all required formats',
    ],
    deliverables: '30s–5min finished film',
    timeline: '1–2 weeks',
  },
  {
    num: '03',
    title: 'Fashion Visuals',
    desc: 'Lookbooks, editorial spreads, and campaign imagery that reimagine fashion photography for the AI age. Impossible beauty, rendered real.',
    details: [
      'Lookbook & editorial generation',
      'Virtual fashion photography',
      'Custom model training for brand aesthetics',
      'E-commerce visual packages',
      'Seasonal campaign rollouts',
    ],
    deliverables: '30–200+ images per project',
    timeline: '1–3 weeks',
  },
  {
    num: '04',
    title: 'Music Videos',
    desc: 'Dynamic visual experiences for artists and labels. Sound made visible through AI-generated imagery and bold creative direction.',
    details: [
      'Full music video production (AI-generated)',
      'Album artwork & visual identity',
      'Lyric video design',
      'Social & promotional content',
      'Live visual packages',
    ],
    deliverables: 'Full music video + promo assets',
    timeline: '1–2 weeks',
  },
];

const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '200M+', label: 'Impressions Generated' },
  { value: '15', label: 'Countries Served' },
  { value: '4 days', label: 'Average Turnaround' },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 px-6 md:px-10 max-w-[1400px] mx-auto">
        <AnimatedSection>
          <span className="text-[10px] tracking-[0.4em] uppercase text-gold block mb-4">
            What We Do
          </span>
          <h1 className="font-serif text-6xl md:text-8xl text-ivory leading-[0.9]">
            Services
          </h1>
          <p className="text-smoke text-base max-w-lg mt-6 leading-relaxed">
            Four pillars of AI-powered creative production. From brand campaigns
            to cinema, we bring world-class creative direction to every medium
            that matters.
          </p>
        </AnimatedSection>
      </section>

      {/* Stats bar */}
      <section className="border-y border-graphite/30 py-12 px-6 md:px-10">
        <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <AnimatedSection key={stat.label} delay={i * 0.1}>
              <div className="text-center">
                <span className="font-serif text-3xl md:text-4xl text-gold">
                  {stat.value}
                </span>
                <p className="text-ash text-xs tracking-[0.2em] uppercase mt-2">
                  {stat.label}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-32 px-6 md:px-10 max-w-[1400px] mx-auto">
        <div className="space-y-0">
          {services.map((service, i) => (
            <AnimatedSection key={service.num} delay={0.1}>
              <div className="border-b border-graphite/30 py-16 md:py-20 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16">
                {/* Number + Title */}
                <div className="md:col-span-5">
                  <span className="text-gold/40 text-[11px] tracking-[0.3em] font-mono block mb-4">
                    {service.num}
                  </span>
                  <h2 className="font-serif text-4xl md:text-5xl text-ivory mb-4">
                    {service.title}
                  </h2>
                  <p className="text-smoke text-sm leading-relaxed max-w-md">
                    {service.desc}
                  </p>
                  <div className="flex gap-8 mt-8">
                    <div>
                      <span className="text-[9px] tracking-[0.3em] uppercase text-gold block mb-1">
                        Deliverables
                      </span>
                      <p className="text-pearl text-sm">{service.deliverables}</p>
                    </div>
                    <div>
                      <span className="text-[9px] tracking-[0.3em] uppercase text-gold block mb-1">
                        Timeline
                      </span>
                      <p className="text-pearl text-sm">{service.timeline}</p>
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="md:col-span-7 flex items-center">
                  <ul className="space-y-4 w-full">
                    {service.details.map((detail, j) => (
                      <motion.li
                        key={j}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: j * 0.08 }}
                        className="flex items-center gap-4 text-pearl text-sm group"
                      >
                        <span className="w-8 h-px bg-charcoal group-hover:bg-gold transition-colors duration-300 shrink-0" />
                        {detail}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-32 px-6 md:px-10 bg-onyx border-y border-graphite/30">
        <div className="max-w-[1400px] mx-auto">
          <AnimatedSection>
            <span className="text-[10px] tracking-[0.4em] uppercase text-gold block mb-4">
              Our Process
            </span>
            <h2 className="font-serif text-5xl md:text-6xl text-ivory mb-20">
              How We Work
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-px bg-graphite/30">
            {[
              { step: '01', title: 'Discovery', desc: 'Deep-dive into your brand, audience, and vision. We develop a comprehensive creative brief.' },
              { step: '02', title: 'Concept', desc: 'We prototype 5–10 visual directions as actual AI-generated imagery — not sketches, real output.' },
              { step: '03', title: 'Production', desc: 'Full campaign generation with multi-model orchestration, quality control, and iterative refinement.' },
              { step: '04', title: 'Delivery', desc: 'Assets in all formats, a style guide for consistency, and support for campaign extensions.' },
            ].map((phase, i) => (
              <AnimatedSection key={phase.step} delay={i * 0.1}>
                <div className="bg-onyx p-10 h-full">
                  <span className="text-gold/40 text-[11px] tracking-[0.3em] font-mono block mb-6">
                    {phase.step}
                  </span>
                  <h3 className="font-serif text-2xl text-ivory mb-3">
                    {phase.title}
                  </h3>
                  <p className="text-smoke text-sm leading-relaxed">
                    {phase.desc}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 px-6 md:px-10">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-[10px] tracking-[0.4em] uppercase text-gold block mb-6">
              Ready to Start?
            </span>
            <h2 className="font-serif text-4xl md:text-6xl text-ivory leading-tight mb-8">
              Let&apos;s Build Something{' '}
              <span className="italic text-gold">Remarkable</span>
            </h2>
            <p className="text-smoke text-base max-w-lg mx-auto mb-12 leading-relaxed">
              Every project starts with a conversation. Tell us about your
              vision, and we&apos;ll show you what&apos;s possible.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-gold text-void text-[12px] tracking-[0.2em] uppercase px-12 py-5 hover:bg-gold-light transition-colors duration-300"
            >
              Start a Project
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </>
  );
}
