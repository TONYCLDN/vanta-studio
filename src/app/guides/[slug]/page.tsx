import Link from 'next/link';
import { notFound } from 'next/navigation';
import { guides, getGuideBySlug } from '@/data/guides';

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const guide = getGuideBySlug(params.slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.excerpt,
  };
}

export default function GuideDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const guide = getGuideBySlug(params.slug);
  if (!guide) notFound();

  const currentIndex = guides.findIndex((g) => g.slug === params.slug);
  const prevGuide = currentIndex > 0 ? guides[currentIndex - 1] : null;
  const nextGuide =
    currentIndex < guides.length - 1 ? guides[currentIndex + 1] : null;

  return (
    <>
      {/* Header */}
      <section className="pt-40 pb-16 px-6 md:px-10 max-w-[800px] mx-auto">
        <Link
          href="/guides"
          className="text-[11px] tracking-[0.2em] uppercase text-smoke hover:text-gold transition-colors inline-flex items-center gap-2 mb-10"
        >
          <span>&larr;</span> Back to Guides
        </Link>

        <div className="flex flex-wrap items-center gap-4 mb-6">
          <span className="text-[10px] tracking-[0.2em] uppercase text-gold">
            {guide.category}
          </span>
          <span className="text-charcoal">·</span>
          <span className="text-[10px] tracking-[0.2em] text-ash">
            {guide.readTime}
          </span>
        </div>

        <h1 className="font-serif text-4xl md:text-6xl text-ivory leading-tight mb-6">
          {guide.title}
        </h1>

        <p className="text-smoke text-lg leading-relaxed pb-10 border-b border-graphite/30">
          {guide.excerpt}
        </p>
      </section>

      {/* Content */}
      <section className="px-6 md:px-10 max-w-[800px] mx-auto pb-20">
        <div
          className="prose-vanta"
          dangerouslySetInnerHTML={{ __html: guide.content }}
        />
      </section>

      {/* Navigation */}
      <section className="px-6 md:px-10 max-w-[800px] mx-auto pb-32">
        <div className="border-t border-graphite/30 pt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {prevGuide && (
            <Link href={`/guides/${prevGuide.slug}`} className="group">
              <span className="text-[9px] tracking-[0.3em] uppercase text-ash block mb-2">
                &larr; Previous Guide
              </span>
              <span className="font-serif text-lg text-ivory group-hover:text-gold transition-colors">
                {prevGuide.title}
              </span>
            </Link>
          )}
          {nextGuide && (
            <Link
              href={`/guides/${nextGuide.slug}`}
              className="group text-right md:col-start-2"
            >
              <span className="text-[9px] tracking-[0.3em] uppercase text-ash block mb-2">
                Next Guide &rarr;
              </span>
              <span className="font-serif text-lg text-ivory group-hover:text-gold transition-colors">
                {nextGuide.title}
              </span>
            </Link>
          )}
        </div>
      </section>
    </>
  );
}
