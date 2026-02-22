'use client';

import AnimatedSection from '@/components/AnimatedSection';

const services = [
  'Brand Campaign',
  'Cinema / Film',
  'Fashion Visuals',
  'Music Video',
  'Other',
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 px-6 md:px-10 max-w-[1400px] mx-auto">
        <AnimatedSection>
          <span className="text-[10px] tracking-[0.4em] uppercase text-gold block mb-4">
            Get in Touch
          </span>
          <h1 className="font-serif text-6xl md:text-8xl text-ivory leading-[0.9]">
            Start a Project
          </h1>
          <p className="text-smoke text-base max-w-lg mt-6 leading-relaxed">
            Every great project starts with a conversation. Tell us about your
            vision, and we&apos;ll show you what&apos;s possible.
          </p>
        </AnimatedSection>
      </section>

      {/* Form + Info */}
      <section className="px-6 md:px-10 max-w-[1400px] mx-auto pb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-20">
          {/* Form */}
          <div className="md:col-span-7">
            <AnimatedSection delay={0.1}>
              <form
                onSubmit={(e) => e.preventDefault()}
                className="space-y-8"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="text-[10px] tracking-[0.3em] uppercase text-ash block mb-3">
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full bg-transparent border-b border-charcoal text-ivory text-sm py-3 focus:border-gold focus:outline-none transition-colors placeholder:text-ash/50"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] tracking-[0.3em] uppercase text-ash block mb-3">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full bg-transparent border-b border-charcoal text-ivory text-sm py-3 focus:border-gold focus:outline-none transition-colors placeholder:text-ash/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] tracking-[0.3em] uppercase text-ash block mb-3">
                    Company / Brand
                  </label>
                  <input
                    type="text"
                    placeholder="Your company or brand"
                    className="w-full bg-transparent border-b border-charcoal text-ivory text-sm py-3 focus:border-gold focus:outline-none transition-colors placeholder:text-ash/50"
                  />
                </div>

                <div>
                  <label className="text-[10px] tracking-[0.3em] uppercase text-ash block mb-4">
                    Service Interested In
                  </label>
                  <div className="flex flex-wrap gap-3">
                    {services.map((service) => (
                      <button
                        key={service}
                        type="button"
                        className="text-[11px] tracking-[0.15em] uppercase px-5 py-2.5 border border-charcoal text-smoke hover:border-gold hover:text-gold transition-all duration-300 focus:border-gold focus:text-gold"
                      >
                        {service}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[10px] tracking-[0.3em] uppercase text-ash block mb-3">
                    Budget Range
                  </label>
                  <select className="w-full bg-transparent border-b border-charcoal text-smoke text-sm py-3 focus:border-gold focus:outline-none transition-colors appearance-none cursor-pointer">
                    <option value="" className="bg-void">
                      Select a range
                    </option>
                    <option value="5-10k" className="bg-void">
                      £5,000 – £10,000
                    </option>
                    <option value="10-25k" className="bg-void">
                      £10,000 – £25,000
                    </option>
                    <option value="25-50k" className="bg-void">
                      £25,000 – £50,000
                    </option>
                    <option value="50k+" className="bg-void">
                      £50,000+
                    </option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] tracking-[0.3em] uppercase text-ash block mb-3">
                    Tell Us About Your Project
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Describe your vision, timeline, and any key requirements..."
                    className="w-full bg-transparent border-b border-charcoal text-ivory text-sm py-3 focus:border-gold focus:outline-none transition-colors resize-none placeholder:text-ash/50"
                  />
                </div>

                <button
                  type="submit"
                  className="bg-gold text-void text-[12px] tracking-[0.2em] uppercase px-12 py-5 hover:bg-gold-light transition-colors duration-300 mt-4"
                >
                  Send Enquiry
                </button>
              </form>
            </AnimatedSection>
          </div>

          {/* Info Sidebar */}
          <div className="md:col-span-5">
            <AnimatedSection delay={0.3}>
              <div className="space-y-12">
                <div>
                  <h3 className="text-[10px] tracking-[0.3em] uppercase text-gold mb-4">
                    Email
                  </h3>
                  <a
                    href="mailto:hello@vantastudio.com"
                    className="text-ivory text-lg hover:text-gold transition-colors"
                  >
                    hello@vantastudio.com
                  </a>
                </div>

                <div>
                  <h3 className="text-[10px] tracking-[0.3em] uppercase text-gold mb-4">
                    Location
                  </h3>
                  <p className="text-pearl text-sm leading-relaxed">
                    London, United Kingdom
                    <br />
                    Working globally with clients on every continent.
                  </p>
                </div>

                <div>
                  <h3 className="text-[10px] tracking-[0.3em] uppercase text-gold mb-4">
                    Response Time
                  </h3>
                  <p className="text-pearl text-sm leading-relaxed">
                    We respond to all enquiries within 24 hours.
                    <br />
                    Urgent projects? Mark your message as time-sensitive.
                  </p>
                </div>

                <div>
                  <h3 className="text-[10px] tracking-[0.3em] uppercase text-gold mb-4">
                    Follow Us
                  </h3>
                  <div className="flex gap-6">
                    {['Instagram', 'LinkedIn', 'X / Twitter', 'Behance'].map(
                      (platform) => (
                        <a
                          key={platform}
                          href="#"
                          className="text-smoke text-sm hover:text-gold transition-colors"
                        >
                          {platform}
                        </a>
                      )
                    )}
                  </div>
                </div>

                <div className="border border-graphite/50 p-8">
                  <h3 className="font-serif text-xl text-ivory mb-3">
                    Not sure where to start?
                  </h3>
                  <p className="text-smoke text-sm leading-relaxed">
                    Book a free 30-minute creative consultation. We&apos;ll
                    discuss your vision, explore possibilities, and outline a
                    potential approach — no commitment required.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  );
}
