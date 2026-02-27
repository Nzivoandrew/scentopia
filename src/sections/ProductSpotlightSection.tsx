import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCart } from '@/context/CartContext';
import { products, formatPrice } from '@/data/products';
import { toast } from 'sonner';

gsap.registerPlugin(ScrollTrigger);

export function ProductSpotlightSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const giantNameRef = useRef<HTMLDivElement>(null);
  const bottleRef = useRef<HTMLImageElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightDescRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();

  const product = products[0]; // Noir Veil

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
        { scale: 1.12, opacity: 0.7 },
        { scale: 1, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        giantNameRef.current,
        { opacity: 0, y: '6vh' },
        { opacity: 0.18, y: 0, ease: 'power2.out' },
        0
      );

      scrollTl.fromTo(
        bottleRef.current,
        { x: '60vw', opacity: 0, scale: 0.92 },
        { x: 0, opacity: 1, scale: 1, ease: 'power2.out' },
        0.05
      );

      scrollTl.fromTo(
        leftCardRef.current,
        { x: '-50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.05
      );

      scrollTl.fromTo(
        rightDescRef.current,
        { x: '18vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'power2.out' },
        0.1
      );

      // EXIT (70%-100%)
      scrollTl.fromTo(
        bottleRef.current,
        { y: 0, opacity: 1 },
        { y: '-70vh', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        giantNameRef.current,
        { opacity: 0.18 },
        { opacity: 0 },
        0.7
      );

      scrollTl.fromTo(
        leftCardRef.current,
        { x: 0, opacity: 1 },
        { x: '-18vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        rightDescRef.current,
        { x: 0, opacity: 1 },
        { x: '10vw', opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.fromTo(
        bgRef.current,
        { y: 0, scale: 1 },
        { y: '6vh', scale: 1.05 },
        0.7
      );
    }, section);

    return () => ctx.revert();
  }, []);

  const handleAddToCart = () => {
    addToCart(product);
    toast.success(`${product.name} added to your bag`);
  };

  return (
    <section
      id="spotlight"
      ref={sectionRef}
      className="section-pinned z-30"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
        style={{ opacity: 0.7, transform: 'scale(1.12)' }}
      >
        <img
          src="/images/spotlight-background.jpg"
          alt="Noir Veil"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 vignette" />
      </div>

      {/* Giant Product Name (Backdrop) */}
      <div
        ref={giantNameRef}
        className="absolute left-1/2 top-[54%] transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
        style={{ opacity: 0 }}
      >
        <span
          className="font-display text-[clamp(48px,10vw,160px)] font-bold tracking-[0.08em] text-[#F4F1EA] whitespace-nowrap"
          style={{ opacity: 0.18 }}
        >
          NOIR VEIL
        </span>
      </div>

      {/* Bottle Cutout */}
      <img
        ref={bottleRef}
        src="/images/bottle-noir-veil.png"
        alt="Noir Veil Bottle"
        className="absolute left-1/2 top-[54%] transform -translate-x-1/2 -translate-y-1/2 w-[50vw] md:w-[26vw] max-w-[420px] float-animation z-10"
        style={{ opacity: 0, transform: 'translate(-50%, -50%) translateX(60vw) scale(0.92)' }}
      />

      {/* Left Details Card */}
      <div
        ref={leftCardRef}
        className="absolute left-[7vw] top-[18vh] w-[86vw] md:w-[30vw] z-20"
        style={{ opacity: 0, transform: 'translateX(-50vw)' }}
      >
        <h3 className="font-display text-[clamp(28px,2.5vw,42px)] font-semibold text-[#F4F1EA] mb-2">
          {product.name}
        </h3>
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#B9B2A6] mb-4">
          Eau de Parfum • {product.size}
        </p>
        <p className="font-display text-2xl text-gold mb-6">
          {formatPrice(product.price)}
        </p>
        <button onClick={handleAddToCart} className="btn-gold-filled">
          Add to Bag
        </button>
      </div>

      {/* Right Description */}
      <div
        ref={rightDescRef}
        className="absolute right-[7vw] top-[62vh] w-[86vw] md:w-[26vw] text-left md:text-right z-20"
        style={{ opacity: 0, transform: 'translateX(18vw)' }}
      >
        <p className="font-body text-[#B9B2A6] leading-relaxed">
          {product.description}
        </p>
      </div>
    </section>
  );
}
