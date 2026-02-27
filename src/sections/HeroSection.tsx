import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subheadlineRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);
  const microLabelRef = useRef<HTMLSpanElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Auto-play entrance animation
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      tl.fromTo(
        imageRef.current,
        { opacity: 0, scale: 1.06 },
        { opacity: 1, scale: 1, duration: 1.2 }
      )
        .fromTo(
          microLabelRef.current,
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.6 },
          0.2
        )
        .fromTo(
          headlineRef.current,
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.8 },
          0.3
        )
        .fromTo(
          subheadlineRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6 },
          0.5
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.6 },
          0.6
        )
        .fromTo(
          scrollHintRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.5 },
          0.8
        );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements when scrolling back to top
            gsap.set([headlineRef.current, subheadlineRef.current, ctaRef.current], {
              opacity: 1,
              x: 0,
            });
            gsap.set(imageRef.current, { scale: 1, y: 0 });
          },
        },
      });

      // EXIT (70%-100%)
      scrollTl.fromTo(
        [headlineRef.current, subheadlineRef.current, ctaRef.current],
        { x: 0, opacity: 1 },
        { x: '-28vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        imageRef.current,
        { scale: 1, y: 0 },
        { scale: 1.08, y: '-6vh' },
        0.7
      );

      scrollTl.fromTo(
        scrollHintRef.current,
        { opacity: 1 },
        { opacity: 0 },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToCollection = () => {
    const element = document.getElementById('collection');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="section-pinned z-10"
    >
      {/* Background Image */}
      <div
        ref={imageRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0 }}
      >
        <img
          src="/images/hero-model.jpg"
          alt="Luxury perfume"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 vignette" />
      </div>

      {/* Micro Label */}
      <span
        ref={microLabelRef}
        className="absolute left-[7vw] top-[10vh] font-mono text-xs uppercase tracking-[0.14em] text-[#B9B2A6]"
        style={{ opacity: 0 }}
      >
        SCENTOPIA / EAU DE PARFUM
      </span>

      {/* Headline Block */}
      <div className="absolute left-[7vw] top-[52vh] transform -translate-y-1/2 w-[90vw] md:w-[42vw]">
        <h1
          ref={headlineRef}
          className="font-display text-[clamp(36px,5vw,78px)] font-semibold leading-[0.95] text-[#F4F1EA] mb-6"
          style={{ opacity: 0 }}
        >
          Find a scent that feels like you.
        </h1>
        <p
          ref={subheadlineRef}
          className="font-body text-[clamp(14px,1.2vw,18px)] text-[#B9B2A6] leading-relaxed mb-8 max-w-md"
          style={{ opacity: 0 }}
        >
          Small-batch fragrances, curated for everyday elegance.
        </p>
        <button
          ref={ctaRef}
          onClick={scrollToCollection}
          className="btn-gold"
          style={{ opacity: 0 }}
        >
          Explore the Collection
        </button>
      </div>

      {/* Scroll Hint */}
      <div
        ref={scrollHintRef}
        className="absolute left-1/2 bottom-[6vh] transform -translate-x-1/2 flex flex-col items-center gap-2"
        style={{ opacity: 0 }}
      >
        <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#B9B2A6]">
          Scroll
        </span>
        <ChevronDown className="w-4 h-4 text-[#B9B2A6] scroll-hint" />
      </div>
    </section>
  );
}
