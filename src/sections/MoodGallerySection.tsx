import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const moodImages = [
  { src: '/images/mood-1.jpg', position: 'top-left' },
  { src: '/images/mood-2.jpg', position: 'top-center' },
  { src: '/images/mood-3.jpg', position: 'top-right' },
  { src: '/images/mood-4.jpg', position: 'bottom-left' },
  { src: '/images/mood-5.jpg', position: 'bottom-right' },
];

export function MoodGallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imagesRef = useRef<(HTMLDivElement | null)[]>([]);
  const headlineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=140%',
          pin: true,
          scrub: 0.7,
        },
      });

      // ENTRANCE (0%-30%)
      // Top-left from left
      scrollTl.fromTo(
        imagesRef.current[0],
        { x: '-60vw', opacity: 0, scale: 0.98 },
        { x: 0, opacity: 1, scale: 1, ease: 'power2.out' },
        0
      );

      // Top-right from right
      scrollTl.fromTo(
        imagesRef.current[2],
        { x: '60vw', opacity: 0, scale: 0.98 },
        { x: 0, opacity: 1, scale: 1, ease: 'power2.out' },
        0
      );

      // Top-center from top
      scrollTl.fromTo(
        imagesRef.current[1],
        { y: '-60vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'power2.out' },
        0.02
      );

      // Bottom-left from bottom-left
      scrollTl.fromTo(
        imagesRef.current[3],
        { x: '-40vw', y: '50vh', opacity: 0 },
        { x: 0, y: 0, opacity: 1, ease: 'power2.out' },
        0.05
      );

      // Bottom-right from bottom-right
      scrollTl.fromTo(
        imagesRef.current[4],
        { x: '40vw', y: '50vh', opacity: 0 },
        { x: 0, y: 0, opacity: 1, ease: 'power2.out' },
        0.05
      );

      // Headline
      scrollTl.fromTo(
        headlineRef.current,
        { opacity: 0, y: 10, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, ease: 'power2.out' },
        0.15
      );

      // EXIT (70%-100%)
      scrollTl.fromTo(
        [imagesRef.current[0], imagesRef.current[1], imagesRef.current[2]],
        { y: 0, opacity: 1 },
        { y: '-20vh', opacity: 0, stagger: 0.02, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        [imagesRef.current[3], imagesRef.current[4]],
        { y: 0, opacity: 1 },
        { y: '20vh', opacity: 0, stagger: 0.02, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        headlineRef.current,
        { opacity: 1 },
        { opacity: 0 },
        0.75
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="mood"
      ref={sectionRef}
      className="section-pinned z-50 bg-[#0B0C0F]"
    >
      {/* Collage Images */}
      <div className="absolute inset-0 p-[6vw]">
        {/* Top-left portrait */}
        <div
          ref={(el) => { imagesRef.current[0] = el; }}
          className="absolute left-[6vw] top-[10vh] w-[42vw] md:w-[28vw] h-[28vh] md:h-[34vh] rounded-xl overflow-hidden shadow-lg"
          style={{ opacity: 0 }}
        >
          <img
            src={moodImages[0].src}
            alt="Mood"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Top-center wide */}
        <div
          ref={(el) => { imagesRef.current[1] = el; }}
          className="absolute left-[50vw] md:left-[36vw] top-[10vh] w-[42vw] md:w-[28vw] h-[28vh] md:h-[34vh] rounded-xl overflow-hidden shadow-lg transform -translate-x-1/2 md:translate-x-0"
          style={{ opacity: 0 }}
        >
          <img
            src={moodImages[1].src}
            alt="Mood"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Top-right portrait */}
        <div
          ref={(el) => { imagesRef.current[2] = el; }}
          className="absolute right-[6vw] top-[10vh] w-[42vw] md:w-[28vw] h-[28vh] md:h-[34vh] rounded-xl overflow-hidden shadow-lg"
          style={{ opacity: 0 }}
        >
          <img
            src={moodImages[2].src}
            alt="Mood"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Bottom-left wide */}
        <div
          ref={(el) => { imagesRef.current[3] = el; }}
          className="absolute left-[6vw] top-[46vh] md:top-[56vh] w-[88vw] md:w-[44vw] h-[28vh] md:h-[34vh] rounded-xl overflow-hidden shadow-lg"
          style={{ opacity: 0 }}
        >
          <img
            src={moodImages[3].src}
            alt="Mood"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Bottom-right wide */}
        <div
          ref={(el) => { imagesRef.current[4] = el; }}
          className="absolute right-[6vw] top-[46vh] md:top-[56vh] w-[88vw] md:w-[42vw] h-[28vh] md:h-[34vh] rounded-xl overflow-hidden shadow-lg hidden md:block"
          style={{ opacity: 0 }}
        >
          <img
            src={moodImages[4].src}
            alt="Mood"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Center Headline */}
      <div
        ref={headlineRef}
        className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center z-10"
        style={{ opacity: 0 }}
      >
        <h2 className="font-display text-[clamp(32px,5vw,64px)] font-semibold text-[#F4F1EA] mb-4 drop-shadow-lg">
          Made for moments.
        </h2>
        <p className="font-body text-[#B9B2A6] text-lg drop-shadow-md">
          Date nights. Early mornings. Quiet confidence.
        </p>
      </div>

      {/* Vignette Overlay */}
      <div className="absolute inset-0 vignette pointer-events-none" />
    </section>
  );
}
