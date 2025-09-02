import { useState } from "react";
import { useLocation } from "wouter";
import MobileLayout from "@/components/layout/mobile-layout";
import ProductGrid from "@/components/shop/product-grid";
import ProductModal from "@/components/shop/product-modal";
import CartModal from "@/components/cart/cart-modal";
import CheckoutModal from "@/components/checkout/checkout-modal";
import { ProductType, CartItemType } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";

export default function Shop() {
  const [location, navigate] = useLocation();
  const { toast } = useToast();
  
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItemType[]>([]);

  const categories = ['All', 'Fashion', 'Tech', 'Digital', 'Services'];

  const handleViewChange = (view: string) => {
    switch (view) {
      case 'feed':
        navigate('/');
        break;
      case 'create':
        navigate('/create');
        break;
      case 'profile':
        navigate('/profile');
        break;
      default:
        break;
    }
  };

  const handleProductClick = (product: ProductType) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  const handleAddToCart = (productId: string, quantity: number) => {
    toast({
      title: "Added to Cart",
      description: "Item added to your shopping cart",
    });
    setIsProductModalOpen(false);
  };

  const handleBuyNow = (productId: string, quantity: number) => {
    setIsProductModalOpen(false);
    setIsCheckoutModalOpen(true);
  };

  const handlePlaceOrder = () => {
    toast({
      title: "Order Placed! 🎉",
      description: "Your order has been placed successfully",
    });
    setIsCheckoutModalOpen(false);
  };

  return (
    <MobileLayout 
      currentView="shop" 
      onViewChange={handleViewChange}
      cartItemCount={cartItems.length}
    >
      {/* Categories Filter */}
      <div className="px-4 py-3 border-b border-border">
        <div className="flex space-x-2 overflow-x-auto scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-accent'
              }`}
              data-testid={`button-category-${category.toLowerCase()}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <ProductGrid
        selectedCategory={selectedCategory}
        onProductClick={handleProductClick}
      />

      {/* Modals */}
      <ProductModal
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={() => setIsProductModalOpen(false)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
      />

      <CartModal
        isOpen={isCartModalOpen}
        onClose={() => setIsCartModalOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={(itemId, quantity) => {}}
        onRemoveItem={(itemId) => {}}
        onCheckout={() => {
          setIsCartModalOpen(false);
          setIsCheckoutModalOpen(true);
        }}
      />

      <CheckoutModal
        isOpen={isCheckoutModalOpen}
        onClose={() => setIsCheckoutModalOpen(false)}
        onPlaceOrder={handlePlaceOrder}
        total={1999}
      />
    </MobileLayout>
  );
}
