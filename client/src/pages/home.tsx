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

export default function Home() {
  const [location, navigate] = useLocation();
  const { user } = useAuth();
  const { toast } = useToast();
  
  const [currentView, setCurrentView] = useState('home');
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

  // Mock posts data - Instagram-like feed
  const mockPosts: PostType[] = [
    {
      id: '1',
      userId: '2',
      caption: 'Perfect outfit for Mumbai weather! Loving this comfortable yet stylish look ✨ #OOTD #MumbaiStyle',
      images: ['https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&w=400&h=400&fit=crop'],
      productIds: ['1', '2'],
      likes: 1247,
      createdAt: new Date(),
    },
    {
      id: '2',
      userId: '3',
      caption: 'Tech setup goals! ⚡ This wireless setup is game-changing for my work-from-home routine. Everything just flows better! #TechLife #WorkFromHome',
      images: ['https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.0.3&w=400&h=400&fit=crop'],
      productIds: ['3'],
      likes: 892,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
    {
      id: '3',
      userId: '4',
      caption: 'Sunday vibes ☕ Nothing beats a perfect coffee moment. This ceramic set brings so much joy to my morning routine! #CoffeeLovers #SundayMood',
      images: ['https://images.unsplash.com/photo-1514228742587-6b1558fcf33e?ixlib=rb-4.0.3&w=400&h=400&fit=crop'],
      productIds: ['4'],
      likes: 654,
      createdAt: new Date(Date.now() - 4 * 60 * 60 * 1000),
    },
    {
      id: '4',
      userId: '5',
      caption: 'Fitness journey continues! 🧘‍♀️ This yoga mat has been my companion through every pose and stretch. Grateful for these peaceful moments. #YogaLife #Mindfulness',
      images: ['https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&w=400&h=400&fit=crop'],
      productIds: ['5'],
      likes: 1023,
      createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    },
  ];

  const handleViewChange = (view: string) => {
    setCurrentView(view);
    switch (view) {
      case 'home':
        navigate('/');
        break;
      case 'explore':
        navigate('/explore');
        break;
      case 'create':
        navigate('/create');
        break;
      case 'orders':
        navigate('/orders');
        break;
      case 'profile':
        navigate('/profile');
        break;
      default:
        setCurrentView('home');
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
