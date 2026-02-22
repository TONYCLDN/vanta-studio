'use client';

import Link from 'next/link';
import AnimatedSection from '@/components/AnimatedSection';
import { blogPosts, formatDate } from '@/data/blog-posts';

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 px-6 md:px-10 max-w-[1400px] mx-auto">
        <AnimatedSection>
          <span className="text-[10px] tracking-[0.4em] uppercase text-gold block mb-4">
            Insights & Ideas
          </span>
          <h1 className="font-serif text-6xl md:text-8xl text-ivory leading-[0.9]">
            Journal
          </h1>
          <p className="text-smoke text-base max-w-lg mt-6 leading-relaxed">
            Thoughts on the future of AI-powered creative work — from industry
            shifts to creative techniques and ethical considerations.
          </p>
        </AnimatedSection>
      </section>

      {/* Featured Post */}
      <section className="px-6 md:px-10 max-w-[1400px] mx-auto mb-20">
        <AnimatedSection delay={0.1}>
          <Link href={`/blog/${featured.slug}`} className="group block">
            <div className="border border-graphite/50 hover:border-charcoal transition-colors duration-500 p-10 md:p-14">
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="text-[10px] tracking-[0.3em] uppercase text-gold">
                  Featured
                </span>
                <span className="text-charcoal">|</span>
                <span className="text-[10px] tracking-[0.2em] uppercase text-ash">
                  {featured.category}
                </span>
                <span className="text-charcoal">|</span>
                <span className="text-[10px] tracking-[0.2em] text-ash">
                  {formatDate(featured.date)}
                </span>
              </div>
              <h2 className="font-serif text-3xl md:text-5xl text-ivory group-hover:text-gold transition-colors duration-300 mb-4">
                {featured.title}
              </h2>
              <p className="text-smoke text-base leading-relaxed max-w-2xl mb-6">
                {featured.excerpt}
              </p>
              <div className="flex items-center gap-4">
                <span className="text-pearl text-sm">{featured.author}</span>
                <span className="text-charcoal">·</span>
                <span className="text-ash text-sm">{featured.readTime}</span>
              </div>
            </div>
          </Link>
        </AnimatedSection>
      </section>

      {/* Post Grid */}
      <section className="px-6 md:px-10 max-w-[1400px] mx-auto pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post, i) => (
            <AnimatedSection key={post.slug} delay={i * 0.08}>
              <Link href={`/blog/${post.slug}`} className="group block h-full">
                <div className="border border-graphite/50 hover:border-charcoal transition-colors duration-500 p-8 h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-5">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-gold">
                      {post.category}
                    </span>
                    <span className="text-charcoal">·</span>
                    <span className="text-[10px] tracking-[0.2em] text-ash">
                      {post.readTime}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl md:text-2xl text-ivory group-hover:text-gold transition-colors duration-300 mb-3 flex-1">
                    {post.title}
                  </h3>
                  <p className="text-smoke text-sm leading-relaxed mb-5">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between pt-5 border-t border-graphite/30">
                    <span className="text-pearl text-xs">{post.author}</span>
                    <span className="text-ash text-xs">
                      {formatDate(post.date)}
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
