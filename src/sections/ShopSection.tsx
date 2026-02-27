import { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { products, categories, formatPrice } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { toast } from 'sonner';
import { ShoppingBag } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function ShopSection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const { addToCart } = useCart();

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((p) => p.category === activeCategory);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        headerRef.current,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
          },
        }
      );

      // Grid items animation
      const cards = gridRef.current?.children;
      if (cards) {
        gsap.fromTo(
          cards,
          { y: 40, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.1,
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 85%',
            },
          }
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const handleAddToCart = (product: typeof products[0]) => {
    addToCart(product);
    toast.success(`${product.name} added to your bag`);
  };

  return (
    <section
      id="shop"
      ref={sectionRef}
      className="relative z-[70] bg-[#0B0C0F] py-20 md:py-32"
    >
      <div className="px-6 md:px-[7vw]">
        {/* Header */}
        <div ref={headerRef} className="mb-12" style={{ opacity: 0 }}>
          <h2 className="font-display text-[clamp(32px,4vw,56px)] font-semibold text-[#F4F1EA] mb-8">
            Choose your scent.
          </h2>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2 rounded-full font-mono text-xs uppercase tracking-[0.12em] transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-[#C8A86E] text-[#0B0C0F]'
                    : 'bg-[#1a1c21] text-[#B9B2A6] hover:bg-[#2a2d35]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="group bg-[#15171c] rounded-xl overflow-hidden transition-transform duration-300 hover:-translate-y-1.5"
              style={{ opacity: 0 }}
            >
              {/* Image */}
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-display text-xl text-[#F4F1EA] mb-1">
                  {product.name}
                </h3>
                <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#B9B2A6] mb-3">
                  {product.size}
                </p>
                <p className="text-sm text-[#6b6b6b] mb-4 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="font-display text-xl text-gold">
                    {formatPrice(product.price)}
                  </span>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="flex items-center gap-2 px-4 py-2 bg-[#2a2d35] text-[#F4F1EA] rounded-full text-sm font-medium transition-all duration-300 hover:bg-[#C8A86E] hover:text-[#0B0C0F]"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
