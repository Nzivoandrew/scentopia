import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const collectionItems = [
  { name: 'Noir Veil', image: '/images/product-noir-veil.jpg' },
  { name: 'Satin Oud', image: '/images/product-satin-oud.jpg' },
  { name: 'Moss Silk', image: '/images/product-moss-silk.jpg' },
];

export function CollectionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const thumbnailsRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);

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
        cardRef.current,
        { x: '50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0
      );

      const thumbnails = thumbnailsRef.current?.children;
      if (thumbnails) {
        scrollTl.fromTo(
          thumbnails,
          { y: '40vh', opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, stagger: 0.05, ease: 'power2.out' },
          0.05
        );
      }

      const labels = labelsRef.current?.children;
      if (labels) {
        scrollTl.fromTo(
          labels,
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.05, ease: 'power2.out' },
          0.15
        );
      }

      // EXIT (70%-100%)
      scrollTl.fromTo(
        cardRef.current,
        { x: 0, opacity: 1 },
        { x: '18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      if (thumbnails) {
        scrollTl.fromTo(
          thumbnails,
          { x: 0, opacity: 1 },
          { x: '-18vw', opacity: 0, stagger: 0.03, ease: 'power2.in' },
          0.7
        );
      }

      scrollTl.fromTo(
        bgRef.current,
        { y: 0, scale: 1 },
        { y: '-8vh', scale: 1.06 },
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
      id="collection"
      ref={sectionRef}
      className="section-pinned z-20"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.6, transform: 'scale(1.1)' }}
      >
        <img
          src="/images/collection-midnight.jpg"
          alt="The Midnight Line"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 vignette" />
      </div>

      {/* Right Headline Card */}
      <div
        ref={cardRef}
        className="absolute right-[6vw] top-[18vh] w-[90vw] md:w-[34vw] card-dark p-8"
        style={{ opacity: 0, transform: 'translateX(50vw)' }}
      >
        <h2 className="font-display text-[clamp(32px,3.5vw,56px)] font-semibold text-[#F4F1EA] mb-4">
          The Midnight Line
        </h2>
        <p className="font-body text-[#B9B2A6] leading-relaxed mb-6">
          A trio of scents built on amber, musk, and quiet confidence.
        </p>
        <button onClick={scrollToShop} className="btn-gold">
          Shop the Line
        </button>
      </div>

      {/* Left Thumbnails */}
      <div className="absolute left-[6vw] top-[56vh] w-[88vw] md:w-auto">
        <div ref={thumbnailsRef} className="flex gap-4 overflow-x-auto md:overflow-visible pb-4 md:pb-0">
          {collectionItems.map((item, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[45vw] md:w-[18vw]"
              style={{ opacity: 0, transform: 'translateY(40vh) scale(0.96)' }}
            >
              <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
        
        {/* Thumbnail Labels */}
        <div ref={labelsRef} className="flex gap-4 mt-3">
          {collectionItems.map((item, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[45vw] md:w-[18vw] text-center"
              style={{ opacity: 0, transform: 'translateY(12px)' }}
            >
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#B9B2A6]">
                {item.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
