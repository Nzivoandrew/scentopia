import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "Noir Veil lasts all day without feeling heavy. It's become my signature scent.",
    author: 'Amina',
    location: 'Nairobi',
  },
  {
    quote: "Finally a perfume that feels premium and affordable. My wife loves it!",
    author: 'James',
    location: 'Mombasa',
  },
  {
    quote: "The packaging is so clean—I bought two as gifts for my sisters.",
    author: 'Wanjiru',
    location: 'Kisumu',
  },
];

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        titleRef.current,
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
          },
        }
      );

      // Cards animation
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(
            card,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.5,
              delay: index * 0.1,
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
              },
            }
          );
        }
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative z-[80] bg-[#0B0C0F] py-20 md:py-32"
    >
      <div className="px-6 md:px-[7vw]">
        {/* Title */}
        <h2
          ref={titleRef}
          className="font-display text-[clamp(28px,3.5vw,48px)] font-semibold text-[#F4F1EA] mb-12"
          style={{ opacity: 0 }}
        >
          What people say.
        </h2>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              ref={(el) => { cardsRef.current[index] = el; }}
              className="bg-[#15171c] rounded-xl p-6 md:p-8"
              style={{ opacity: 0 }}
            >
              <Quote className="w-8 h-8 text-[#C8A86E] mb-4 opacity-50" />
              <p className="font-body text-[#F4F1EA] leading-relaxed mb-6">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center gap-2">
                <span className="font-display text-lg text-[#F4F1EA]">
                  {testimonial.author}
                </span>
                <span className="text-[#6b6b6b]">•</span>
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-[#B9B2A6]">
                  {testimonial.location}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
