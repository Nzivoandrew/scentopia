import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const notes = ['Bergamot', 'Amber', 'Sandalwood'];

export function IngredientSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightNotesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0%-30%)
      scrollTl.fromTo(
        bgRef.current,
        { scale: 1.1, opacity: 0.6 },
        { scale: 1, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        leftCardRef.current,
        { x: '-55vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      scrollTl.fromTo(
        rightNotesRef.current,
        { x: '30vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.05
      );

      const noteItems = rightNotesRef.current?.querySelectorAll('.note-item');
      if (noteItems) {
        scrollTl.fromTo(
          noteItems,
          { y: 10, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.03, ease: 'power2.out' },
          0.15
        );
      }

      // EXIT (70%-100%)
      scrollTl.fromTo(
        leftCardRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightNotesRef.current,
        { x: 0, opacity: 1 },
        { x: '12vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bgRef.current,
        { x: 0, scale: 1 },
        { x: '4vw', scale: 1.06 },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="ingredients"
      ref={sectionRef}
      className="section-pinned z-40"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.6, transform: 'scale(1.1)' }}
      >
        <img
          src="/images/ingredient-hands.jpg"
          alt="Ingredients"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 vignette" />
      </div>

      {/* Left Info Card */}
      <div
        ref={leftCardRef}
        className="absolute left-[7vw] top-[18vh] w-[86vw] md:w-[34vw]"
        style={{ opacity: 0, transform: 'translateX(-55vw)' }}
      >
        <h2 className="font-display text-[clamp(28px,3vw,48px)] font-semibold text-[#F4F1EA] mb-4">
          What's inside matters.
        </h2>
        <p className="font-body text-[#B9B2A6] leading-relaxed mb-6">
          We use high-concentration oils, no unnecessary fillers, and packaging
          designed to be refilled.
        </p>
        <button className="btn-gold">Read Our Story</button>
      </div>

      {/* Right Notes List */}
      <div
        ref={rightNotesRef}
        className="absolute right-[7vw] top-[56vh] w-[86vw] md:w-[26vw] text-left md:text-right"
        style={{ opacity: 0, transform: 'translateX(30vw)' }}
      >
        <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-[#C8A86E] mb-4">
          NOTES
        </h4>
        <div className="space-y-2">
          {notes.map((note, index) => (
            <p
              key={index}
              className="note-item font-display text-xl text-[#F4F1EA]"
              style={{ opacity: 0 }}
            >
              {note}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
