import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function WarmMomentSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0%-30%)
      scrollTl.fromTo(
        imageRef.current,
        { x: '-60vw', opacity: 0, scale: 0.98 },
        { x: 0, opacity: 1, scale: 1, ease: 'power2.out' },
        0
      );

      scrollTl.fromTo(
        quoteRef.current,
        { x: '40vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.05
      );

      // EXIT (70%-100%)
      scrollTl.fromTo(
        imageRef.current,
        { x: 0, opacity: 1 },
        { x: '-14vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        quoteRef.current,
        { x: 0, opacity: 1 },
        { x: '10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToShop = () => {
    const element = document.getElementById('shop');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="warm-moment"
      ref={sectionRef}
      className="section-pinned z-[60]"
      style={{ backgroundColor: '#6B2B2B' }}
    >
      {/* Radial Vignette */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.4) 100%)'
        }}
      />

      {/* Left Image Card */}
      <div
        ref={imageRef}
        className="absolute left-[6vw] top-[18vh] w-[88vw] md:w-[40vw] h-[40vh] md:h-[64vh] rounded-xl overflow-hidden shadow-xl"
        style={{ opacity: 0, transform: 'translateX(-60vw) scale(0.98)' }}
      >
        <img
          src="/images/warm-moment.jpg"
          alt="Warm moment"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Quote Block */}
      <div
        ref={quoteRef}
        className="absolute left-[6vw] md:left-[54vw] top-[62vh] md:top-[30vh] w-[88vw] md:w-[40vw]"
        style={{ opacity: 0, transform: 'translateX(40vw)' }}
      >
        <blockquote className="font-display text-[clamp(24px,2.5vw,40px)] font-medium text-[#F4F1EA] leading-snug mb-8">
          "A scent should stay with you—without overpowering the room."
        </blockquote>
        <button onClick={scrollToShop} className="btn-gold">
          Shop Bestsellers
        </button>
      </div>
    </section>
  );
}
