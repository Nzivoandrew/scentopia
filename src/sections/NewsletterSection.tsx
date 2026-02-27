import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Mail, Phone } from 'lucide-react';
import { toast } from 'sonner';

gsap.registerPlugin(ScrollTrigger);

const footerLinks = [
  { name: 'Shop', href: '#shop' },
  { name: 'Shipping', href: '#' },
  { name: 'Returns', href: '#' },
  { name: 'Contact', href: '#' },
  { name: 'Instagram', href: '#', icon: Instagram },
];

export function NewsletterSection() {
  const [email, setEmail] = useState('');
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        footerRef.current,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.5,
          delay: 0.2,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      toast.success('Thank you for subscribing!');
      setEmail('');
    }
  };

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.getElementById(href.slice(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="newsletter"
      ref={sectionRef}
      className="relative z-[90] bg-[#0B0C0F] py-20 md:py-32"
    >
      <div className="px-6 md:px-[7vw]">
        {/* Newsletter Block */}
        <div
          ref={contentRef}
          className="max-w-xl mx-auto text-center mb-20"
          style={{ opacity: 0 }}
        >
          <h2 className="font-display text-[clamp(28px,3vw,48px)] font-semibold text-[#F4F1EA] mb-4">
            Get early access.
          </h2>
          <p className="font-body text-[#B9B2A6] mb-8">
            New drops, limited editions, and scent tips—once a week.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-5 py-3 bg-[#15171c] border border-[#2a2d35] rounded-full text-[#F4F1EA] placeholder:text-[#6b6b6b] focus:outline-none focus:border-[#C8A86E] transition-colors"
              required
            />
            <button type="submit" className="btn-gold-filled">
              Subscribe
            </button>
          </form>
        </div>

        {/* Footer */}
        <footer ref={footerRef} className="border-t border-[#2a2d35] pt-10" style={{ opacity: 0 }}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Links */}
            <div className="flex flex-wrap items-center justify-center gap-6">
              {footerLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.href)}
                  className="font-mono text-xs uppercase tracking-[0.12em] text-[#B9B2A6] hover:text-[#C8A86E] transition-colors flex items-center gap-2"
                >
                  {link.icon && <link.icon className="w-4 h-4" />}
                  {link.name}
                </button>
              ))}
            </div>

            {/* Contact Info */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-[#6b6b6b]">
              <span className="flex items-center gap-1">
                <Phone className="w-3 h-3" />
                +254 700 000 000
              </span>
              <span className="flex items-center gap-1">
                <Mail className="w-3 h-3" />
                hello@scentopia.co.ke
              </span>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-10 text-center">
            <p className="font-mono text-xs text-[#6b6b6b]">
              © {new Date().getFullYear()} Scentopia. Made with care in Kenya.
            </p>
          </div>
        </footer>
      </div>
    </section>
  );
}
