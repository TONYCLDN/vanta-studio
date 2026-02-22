import Link from 'next/link';
import { notFound } from 'next/navigation';
import { blogPosts, getPostBySlug, formatDate } from '@/data/blog-posts';

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default function BlogPostPage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const currentIndex = blogPosts.findIndex((p) => p.slug === params.slug);
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  return (
    <>
      {/* Header */}
      <section className="pt-40 pb-16 px-6 md:px-10 max-w-[800px] mx-auto">
        <Link
          href="/blog"
          className="text-[11px] tracking-[0.2em] uppercase text-smoke hover:text-gold transition-colors inline-flex items-center gap-2 mb-10"
        >
          <span>&larr;</span> Back to Journal
        </Link>

        <div className="flex flex-wrap items-center gap-4 mb-6">
          <span className="text-[10px] tracking-[0.2em] uppercase text-gold">
            {post.category}
          </span>
          <span className="text-charcoal">·</span>
          <span className="text-[10px] tracking-[0.2em] text-ash">
            {post.readTime}
          </span>
          <span className="text-charcoal">·</span>
          <span className="text-[10px] tracking-[0.2em] text-ash">
            {formatDate(post.date)}
          </span>
        </div>

        <h1 className="font-serif text-4xl md:text-6xl text-ivory leading-tight mb-6">
          {post.title}
        </h1>

        <p className="text-smoke text-lg leading-relaxed mb-8">
          {post.excerpt}
        </p>

        <div className="flex items-center gap-3 pb-10 border-b border-graphite/30">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gold/30 to-gold/10 flex items-center justify-center">
            <span className="text-gold text-xs font-serif">
              {post.author.charAt(0)}
            </span>
          </div>
          <span className="text-pearl text-sm">{post.author}</span>
        </div>
      </section>

      {/* Content */}
      <section className="px-6 md:px-10 max-w-[800px] mx-auto pb-20">
        <div
          className="prose-vanta"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </section>

      {/* Navigation */}
      <section className="px-6 md:px-10 max-w-[800px] mx-auto pb-32">
        <div className="border-t border-graphite/30 pt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {prevPost && (
            <Link href={`/blog/${prevPost.slug}`} className="group">
              <span className="text-[9px] tracking-[0.3em] uppercase text-ash block mb-2">
                &larr; Previous
              </span>
              <span className="font-serif text-lg text-ivory group-hover:text-gold transition-colors">
                {prevPost.title}
              </span>
            </Link>
          )}
          {nextPost && (
            <Link
              href={`/blog/${nextPost.slug}`}
              className="group text-right md:col-start-2"
            >
              <span className="text-[9px] tracking-[0.3em] uppercase text-ash block mb-2">
                Next &rarr;
              </span>
              <span className="font-serif text-lg text-ivory group-hover:text-gold transition-colors">
                {nextPost.title}
              </span>
            </Link>
          )}
        </div>
      </section>
    </>
  );
}
