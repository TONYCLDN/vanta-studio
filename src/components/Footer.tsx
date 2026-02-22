import Link from 'next/link';

const footerLinks = {
  Studio: [
    { name: 'About', href: '/about' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Services', href: '/services' },
    { name: 'Contact', href: '/contact' },
  ],
  Resources: [
    { name: 'Journal', href: '/blog' },
    { name: 'Guides', href: '/guides' },
    { name: 'Process', href: '/services' },
  ],
  Connect: [
    { name: 'Instagram', href: '#' },
    { name: 'LinkedIn', href: '#' },
    { name: 'X / Twitter', href: '#' },
    { name: 'Behance', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-obsidian border-t border-graphite/50">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Main */}
        <div className="py-20 grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link href="/">
              <span className="font-serif text-3xl tracking-[0.25em] text-ivory uppercase font-light">
                Vanta
              </span>
            </Link>
            <p className="text-smoke text-sm leading-relaxed max-w-sm mt-6 mb-8">
              Premium AI-powered creative agency crafting visuals that transcend
              the boundary between imagination and reality. Based in London,
              working globally.
            </p>
            <div className="flex items-center gap-3">
              <input
                type="email"
                placeholder="Your email"
                className="bg-graphite border border-charcoal text-ivory text-sm px-4 py-3 w-56 focus:border-gold focus:outline-none transition-colors placeholder:text-ash"
              />
              <button className="bg-gold text-void text-[11px] tracking-[0.15em] uppercase px-5 py-3 hover:bg-gold-light transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden md:block md:col-span-1" />

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="md:col-span-2">
              <h4 className="text-[10px] tracking-[0.3em] uppercase text-gold mb-6 font-medium">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-smoke text-sm hover:text-ivory transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-charcoal to-transparent" />

        {/* Bottom */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-ash text-xs tracking-[0.1em]">
            &copy; 2025 VANTA STUDIO. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-ash text-xs tracking-[0.1em]">
              London, United Kingdom
            </span>
            <span className="text-charcoal">|</span>
            <a
              href="mailto:hello@vantastudio.com"
              className="text-ash text-xs tracking-[0.1em] hover:text-gold transition-colors"
            >
              hello@vantastudio.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
