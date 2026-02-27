export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  size: string;
  category: 'floral' | 'woody' | 'fresh' | 'oriental';
  image: string;
  notes?: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}
