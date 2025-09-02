import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import MobileLayout from "@/components/layout/mobile-layout";
import Stories from "@/components/feed/stories";
import PostCard from "@/components/feed/post-card";
import ProductModal from "@/components/shop/product-modal";
import CartModal from "@/components/cart/cart-modal";
import CheckoutModal from "@/components/checkout/checkout-modal";
import OrdersModal from "@/components/orders/orders-modal";
import { PostType, ProductType, CartItemType } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function Home() {
  const [location, navigate] = useLocation();
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [currentView, setCurrentView] = useState('feed');
  const [selectedProduct, setSelectedProduct] = useState<ProductType | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [isOrdersModalOpen, setIsOrdersModalOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItemType[]>([]);

  // Redirect to auth if not logged in
  useEffect(() => {
    if (!user) {
      navigate('/auth');
    }
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  // Cart mutations
  const updateCartMutation = useMutation({
    mutationFn: async ({ itemId, quantity }: { itemId: string; quantity: number }) => {
      return await apiRequest('PATCH', `/api/cart/${itemId}`, { quantity });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart', user.id] });
      toast({
        title: "Cart Updated",
        description: "Item quantity updated successfully",
      });
    },
  });

  const removeCartItemMutation = useMutation({
    mutationFn: async (itemId: string) => {
      return await apiRequest('DELETE', `/api/cart/${itemId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/cart', user.id] });
      toast({
        title: "Item Removed",
        description: "Item removed from cart successfully",
      });
    },
  });

  // Mock posts data
  const mockPosts: PostType[] = [
    {
      id: '1',
      userId: '2',
      caption: 'Perfect outfit for Mumbai weather! Loving this comfortable yet stylish look ✨ #OOTD #MumbaiStyle',
      images: ['https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&w=400&h=400&fit=crop'],
      productIds: ['1', '2'],
      likes: 1247,
      createdAt: new Date(),
    }
  ];

  const handleViewChange = (view: string) => {
    setCurrentView(view);
    switch (view) {
      case 'shop':
        navigate('/shop');
        break;
      case 'create':
        navigate('/create');
        break;
      case 'profile':
        navigate('/profile');
        break;
      default:
        setCurrentView('feed');
    }
  };

  const handleLike = (postId: string) => {
    toast({
      title: "Liked!",
      description: "Post added to your liked posts",
    });
  };

  const handleViewProducts = (productIds: string[]) => {
    // Mock product for demo
    const mockProduct: ProductType = {
      id: '1',
      name: 'Summer Dress',
      price: 1999,
      category: 'Fashion',
      type: 'physical',
      images: ['https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&w=400&h=400&fit=crop'],
      stock: 10,
      deliveryZones: ['Mumbai', 'Delhi'],
      creatorId: '2',
      isActive: true,
      description: 'Beautiful summer dress perfect for casual outings. Made with premium cotton blend for maximum comfort.'
    };
    
    setSelectedProduct(mockProduct);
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
      currentView={currentView} 
      onViewChange={handleViewChange}
      cartItemCount={cartItems.length}
    >
      {/* Stories */}
      <Stories />

      {/* Feed */}
      <section className="space-y-0">
        {mockPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onLike={handleLike}
            onViewProducts={handleViewProducts}
          />
        ))}
      </section>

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
        onUpdateQuantity={(itemId, quantity) => updateCartMutation.mutate({ itemId, quantity })}
        onRemoveItem={(itemId) => removeCartItemMutation.mutate(itemId)}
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

      <OrdersModal
        isOpen={isOrdersModalOpen}
        onClose={() => setIsOrdersModalOpen(false)}
        orders={[]}
        onTrackOrder={(orderId) => {}}
        onCancelOrder={(orderId) => {}}
      />
    </MobileLayout>
  );
}
