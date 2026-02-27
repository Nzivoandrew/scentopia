import { useState, useEffect } from 'react';
import { Menu, Search, User, ShoppingBag, X, Minus, Plus, Trash2, MessageCircle } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatPrice } from '@/data/products';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { items, totalItems, totalPrice, removeFromCart, updateQuantity } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleWhatsAppOrder = () => {
    if (items.length === 0) return;
    
    const message = items
      .map((item) => `${item.name} (${item.size}) x${item.quantity} - ${formatPrice(item.price * item.quantity)}`)
      .join('\n');
    
    const total = formatPrice(totalPrice);
    const fullMessage = `Hello! I'd like to order:\n\n${message}\n\nTotal: ${total}`;
    
    const encodedMessage = encodeURIComponent(fullMessage);
    window.open(`https://wa.me/?text=${encodedMessage}`, '_blank');
  };

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-[#0B0C0F]/90 backdrop-blur-md py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="w-full px-6 lg:px-12 flex items-center justify-between">
          {/* Left - Menu & Search */}
          <div className="flex items-center gap-6">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-[#F4F1EA] hover:text-[#C8A86E] transition-colors"
            >
              <Menu className="w-5 h-5" />
            </button>
            <button className="text-[#F4F1EA] hover:text-[#C8A86E] transition-colors hidden sm:block">
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Center - Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            className="absolute left-1/2 transform -translate-x-1/2"
          >
            <h1 className="font-display text-2xl lg:text-3xl font-semibold text-[#F4F1EA] tracking-wide">
              Scentopia
            </h1>
          </button>

          {/* Right - Account & Cart */}
          <div className="flex items-center gap-6">
            <button className="text-[#F4F1EA] hover:text-[#C8A86E] transition-colors hidden sm:block">
              <User className="w-5 h-5" />
            </button>
            
            <Sheet>
              <SheetTrigger asChild>
                <button className="relative text-[#F4F1EA] hover:text-[#C8A86E] transition-colors">
                  <ShoppingBag className="w-5 h-5" />
                  {totalItems > 0 && (
                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#C8A86E] text-[#0B0C0F] text-xs font-medium rounded-full flex items-center justify-center">
                      {totalItems}
                    </span>
                  )}
                </button>
              </SheetTrigger>
              <SheetContent className="w-full sm:max-w-md bg-[#0B0C0F] border-l border-[#2a2d35]">
                <SheetHeader>
                  <SheetTitle className="font-display text-2xl text-[#F4F1EA]">
                    Your Bag ({totalItems})
                  </SheetTitle>
                </SheetHeader>
                
                <div className="mt-8 flex flex-col h-[calc(100vh-200px)]">
                  {items.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                      <ShoppingBag className="w-16 h-16 text-[#3a3d45] mb-4" />
                      <p className="text-[#B9B2A6] font-body">Your bag is empty</p>
                      <p className="text-sm text-[#6b6b6b] mt-2">
                        Add some fragrances to get started
                      </p>
                    </div>
                  ) : (
                    <>
                      <div className="flex-1 overflow-auto space-y-4 pr-2">
                        {items.map((item) => (
                          <div
                            key={item.id}
                            className="flex gap-4 p-3 bg-[#15171c] rounded-lg"
                          >
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-20 h-24 object-cover rounded-md"
                            />
                            <div className="flex-1">
                              <h4 className="font-display text-lg text-[#F4F1EA]">
                                {item.name}
                              </h4>
                              <p className="text-sm text-[#B9B2A6]">{item.size}</p>
                              <p className="text-gold font-medium mt-1">
                                {formatPrice(item.price)}
                              </p>
                              
                              <div className="flex items-center justify-between mt-3">
                                <div className="flex items-center gap-2">
                                  <button
                                    onClick={() =>
                                      updateQuantity(item.id, item.quantity - 1)
                                    }
                                    className="w-7 h-7 flex items-center justify-center rounded-full bg-[#2a2d35] text-[#F4F1EA] hover:bg-[#3a3d45] transition-colors"
                                  >
                                    <Minus className="w-3 h-3" />
                                  </button>
                                  <span className="text-[#F4F1EA] w-6 text-center">
                                    {item.quantity}
                                  </span>
                                  <button
                                    onClick={() =>
                                      updateQuantity(item.id, item.quantity + 1)
                                    }
                                    className="w-7 h-7 flex items-center justify-center rounded-full bg-[#2a2d35] text-[#F4F1EA] hover:bg-[#3a3d45] transition-colors"
                                  >
                                    <Plus className="w-3 h-3" />
                                  </button>
                                </div>
                                <button
                                  onClick={() => removeFromCart(item.id)}
                                  className="text-[#6b6b6b] hover:text-red-400 transition-colors"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      
                      <div className="border-t border-[#2a2d35] pt-4 mt-4">
                        <div className="flex justify-between items-center mb-4">
                          <span className="text-[#B9B2A6]">Subtotal</span>
                          <span className="font-display text-xl text-[#F4F1EA]">
                            {formatPrice(totalPrice)}
                          </span>
                        </div>
                        <button
                          onClick={handleWhatsAppOrder}
                          className="w-full btn-gold-filled flex items-center justify-center gap-2"
                        >
                          <MessageCircle className="w-5 h-5" />
                          Order via WhatsApp
                        </button>
                        <p className="text-xs text-center text-[#6b6b6b] mt-3">
                          Your cart is saved automatically
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0B0C0F]/98 backdrop-blur-lg">
          <div className="flex flex-col items-center justify-center h-full gap-8">
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="absolute top-6 right-6 text-[#F4F1EA]"
            >
              <X className="w-6 h-6" />
            </button>
            
            {[
              { name: 'Home', id: 'hero' },
              { name: 'Collection', id: 'collection' },
              { name: 'Products', id: 'shop' },
              { name: 'Reviews', id: 'testimonials' },
              { name: 'Contact', id: 'newsletter' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="font-display text-3xl text-[#F4F1EA] hover:text-[#C8A86E] transition-colors"
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
