'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import AnimatedSection from '@/components/AnimatedSection';
import { portfolioItems } from '@/data/portfolio';

/* ── Data ── */

const clients = [
  'Gucci', 'Nike', 'Vogue', 'Netflix', 'Apple', 'Louis Vuitton',
  'Sony Music', 'Dior', 'Chanel', 'Balenciaga', 'Burberry', 'Warner Bros',
  'Prada', 'Adidas', 'Universal Music', 'BMW',
];

const services = [
  {
    num: '01',
    title: 'Brand Campaigns',
    desc: 'Visual identities and campaign assets that define the next era of your brand. From concept to final delivery, powered by cutting-edge generative AI.',
  },
  {
    num: '02',
    title: 'Cinema & Film',
    desc: 'Short films, commercials, and visual narratives that push the boundaries of synthetic storytelling. From storyboard to screen in days, not months.',
  },
  {
    num: '03',
    title: 'Fashion Visuals',
    desc: 'Lookbooks, editorial spreads, and campaign imagery that reimagine fashion photography for the AI age. Impossible beauty, rendered real.',
  },
  {
    num: '04',
    title: 'Music Videos',
    desc: 'Dynamic visual experiences for artists and labels that blend AI-generated imagery with bold creative direction. Sound made visible.',
  },
];

const testimonials = [
  {
    quote: 'Vanta transformed our seasonal campaign into something that stopped the fashion world in its tracks. Their understanding of luxury aesthetics is unmatched.',
    name: 'Sarah Chen',
    role: 'Creative Director, Gucci Digital',
  },
  {
    quote: 'Working with Rhian and her team was a revelation. They produced a full cinema short for our product launch that would have taken a traditional studio months.',
    name: 'Marcus Rivera',
    role: 'Head of Brand, Nike Innovation',
  },
  {
    quote: 'The quality of AI-generated fashion visuals Vanta produces rivals anything from traditional photography. They\'re not replacing craft — they\'re evolving it.',
    name: 'Isabella Monroe',
    role: 'VP Marketing, Vogue Digital',
  },
];

const featured = portfolioItems.filter((p) => p.featured).slice(0, 4);

/* ── Component ── */

export default function HomePage() {
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.12], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.12], [0, -60]);

  return (
    <>
      {/* ═══════════ HERO ═══════════ */}
      <motion.section
        style={{ opacity: heroOpacity, y: heroY }}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-gold/[0.04] rounded-full blur-[150px] animate-float" />
          <div className="absolute bottom-1/3 right-1/5 w-[400px] h-[400px] bg-gold/[0.03] rounded-full blur-[120px] animate-float-delayed" />
        </div>

        {/* Decorative lines */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-10 w-px h-40 bg-gradient-to-b from-transparent via-charcoal to-transparent" />
          <div className="absolute bottom-20 right-10 w-px h-40 bg-gradient-to-b from-transparent via-charcoal to-transparent" />
          <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-graphite/30 to-transparent" />
        </div>

        <div className="relative z-10 text-center max-w-6xl mx-auto px-6">
          {/* Label */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-[10px] md:text-[11px] tracking-[0.5em] uppercase text-gold mb-10"
          >
            AI-Powered Creative Agency
          </motion.p>

          {/* Headline */}
          <div>
            {['We Create', "What Doesn't", 'Exist Yet'].map((line, i) => (
              <div key={i} className="overflow-hidden">
                <motion.h1
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 1.2,
                    delay: 0.5 + i * 0.12,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  className="font-serif text-[clamp(3rem,10vw,8rem)] leading-[0.92] tracking-[-0.02em] text-ivory"
                >
                  {line}
                </motion.h1>
              </div>
            ))}
          </div>

          {/* Subline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="text-smoke text-base md:text-lg max-w-xl mx-auto mt-10 leading-relaxed"
          >
            Crafting premium brand visuals, fashion campaigns, cinema, and music
            videos for the world&apos;s most ambitious brands.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mt-12"
          >
            <Link
              href="/portfolio"
              className="bg-gold text-void text-[12px] tracking-[0.2em] uppercase px-10 py-4 hover:bg-gold-light transition-colors duration-300"
            >
              View Our Work
            </Link>
            <Link
              href="/contact"
              className="border border-charcoal text-ivory text-[12px] tracking-[0.2em] uppercase px-10 py-4 hover:border-gold hover:text-gold transition-all duration-300"
            >
              Start a Project
            </Link>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        >
          <span className="text-[9px] tracking-[0.3em] uppercase text-ash">
            Scroll
          </span>
          <div className="w-px h-8 bg-gradient-to-b from-gold/60 to-transparent" />
        </motion.div>
      </motion.section>

      {/* ═══════════ CLIENT MARQUEE ═══════════ */}
      <section className="py-14 border-y border-graphite/30 overflow-hidden">
        <div className="mb-8 text-center">
          <span className="text-[9px] tracking-[0.4em] uppercase text-ash">
            Trusted by visionary brands
          </span>
        </div>
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-void to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-void to-transparent z-10" />
          <div className="flex animate-marquee whitespace-nowrap">
            {[...clients, ...clients].map((client, i) => (
              <span
                key={i}
                className="text-gold-muted/60 text-[13px] tracking-[0.3em] uppercase mx-10 md:mx-14"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════ SERVICES ═══════════ */}
      <section className="py-32 px-6 md:px-10 max-w-[1400px] mx-auto">
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20">
            <div>
              <span className="text-[10px] tracking-[0.4em] uppercase text-gold block mb-4">
                What We Do
              </span>
              <h2 className="font-serif text-5xl md:text-6xl text-ivory leading-tight">
                Four Pillars of
                <br />
                <span className="italic text-gold">Creative Vision</span>
              </h2>
            </div>
            <p className="text-smoke text-sm max-w-sm mt-6 md:mt-0 leading-relaxed">
              From brand identity to cinema, we bring AI-powered creative
              direction to every medium that matters.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-graphite/30">
          {services.map((service, i) => (
            <AnimatedSection key={service.num} delay={i * 0.1}>
              <div className="bg-void p-10 md:p-14 group hover:bg-onyx/50 transition-colors duration-500">
                <span className="text-gold/40 text-[11px] tracking-[0.3em] font-mono block mb-6">
                  {service.num}
                </span>
                <h3 className="font-serif text-3xl md:text-4xl text-ivory mb-4 group-hover:text-gold transition-colors duration-500">
                  {service.title}
                </h3>
                <p className="text-smoke text-sm leading-relaxed max-w-md">
                  {service.desc}
                </p>
                <div className="mt-8 h-px bg-charcoal group-hover:bg-gold/30 transition-colors duration-500" />
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ═══════════ FEATURED WORK ═══════════ */}
      <section className="py-32 px-6 md:px-10 max-w-[1400px] mx-auto">
        <AnimatedSection>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
            <div>
              <span className="text-[10px] tracking-[0.4em] uppercase text-gold block mb-4">
                Selected Work
              </span>
              <h2 className="font-serif text-5xl md:text-6xl text-ivory">
                Recent Projects
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="text-smoke text-[12px] tracking-[0.2em] uppercase mt-6 md:mt-0 hover:text-gold transition-colors group"
            >
              View All Work
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">
                &rarr;
              </span>
            </Link>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {featured.map((item, i) => (
            <AnimatedSection key={item.id} delay={i * 0.12}>
              <Link href="/portfolio" className="group block relative overflow-hidden">
                <div
                  className="aspect-[4/3] relative overflow-hidden"
                  style={{ background: item.gradient }}
                >
                  <div className="absolute inset-0 bg-void/0 group-hover:bg-void/40 transition-all duration-700" />
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 border border-white/10 rounded-full group-hover:scale-150 transition-transform duration-1000" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 border border-white/5 rounded-full group-hover:scale-125 transition-transform duration-1000 delay-100" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-void/80 via-void/30 to-transparent translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-[10px] tracking-[0.3em] uppercase text-gold block mb-2">
                      {item.client} &mdash; {item.category}
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl text-ivory">
                      {item.title}
                    </h3>
                    <p className="text-smoke text-sm mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ═══════════ MANIFESTO QUOTE ═══════════ */}
      <section className="py-32 px-6 md:px-10 border-y border-graphite/30">
        <AnimatedSection>
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-12 h-px bg-gold mx-auto mb-12" />
            <blockquote className="font-serif text-3xl md:text-5xl text-ivory leading-snug italic">
              &ldquo;We don&apos;t follow trends. We render realities that
              don&apos;t exist yet.&rdquo;
            </blockquote>
            <div className="mt-10">
              <span className="text-gold text-sm tracking-[0.15em]">
                Rhian
              </span>
              <span className="text-ash text-sm ml-2">
                &mdash; Founder &amp; Creative Director
              </span>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ═══════════ TESTIMONIALS ═══════════ */}
      <section className="py-32 px-6 md:px-10 max-w-[1400px] mx-auto">
        <AnimatedSection>
          <span className="text-[10px] tracking-[0.4em] uppercase text-gold block mb-4 text-center">
            Client Voices
          </span>
          <h2 className="font-serif text-5xl md:text-6xl text-ivory text-center mb-20">
            What They Say
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <AnimatedSection key={i} delay={i * 0.15}>
              <div className="border border-graphite/50 p-10 hover:border-charcoal transition-colors duration-500 h-full flex flex-col">
                <div className="text-gold/30 text-5xl font-serif leading-none mb-6">
                  &ldquo;
                </div>
                <p className="text-pearl text-sm leading-relaxed flex-1">
                  {t.quote}
                </p>
                <div className="mt-8 pt-6 border-t border-graphite/30">
                  <p className="text-ivory text-sm font-medium">{t.name}</p>
                  <p className="text-ash text-xs mt-1">{t.role}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* ═══════════ CTA ═══════════ */}
      <section className="py-32 px-6 md:px-10 bg-onyx">
        <AnimatedSection>
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-[10px] tracking-[0.4em] uppercase text-gold block mb-6">
              Let&apos;s Create Together
            </span>
            <h2 className="font-serif text-4xl md:text-6xl text-ivory leading-tight mb-8">
              Ready to Create Something{' '}
              <span className="italic text-gold">Extraordinary</span>?
            </h2>
            <p className="text-smoke text-base max-w-lg mx-auto mb-12 leading-relaxed">
              Whether it&apos;s a brand campaign, fashion editorial, short film,
              or music video — we&apos;d love to hear about your vision.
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
