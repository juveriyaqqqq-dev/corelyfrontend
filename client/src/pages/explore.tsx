import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import MobileLayout from "@/components/layout/mobile-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, MapPin, TrendingUp, Sparkles } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Explore() {
  const [location, navigate] = useLocation();
  const { user } = useAuth();
  const { toast } = useToast();
  const [currentView, setCurrentView] = useState('explore');
  const [searchQuery, setSearchQuery] = useState('');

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
        setCurrentView('explore');
    }
  };

  const handleSearch = () => {
    toast({
      title: "Search",
      description: `Searching for "${searchQuery}"`,
    });
  };

  // Mock trending creators data
  const trendingCreators = [
    {
      id: '1',
      name: '@fashionista_mumbai',
      followers: '45.2K',
      category: 'Fashion',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=150&h=150&fit=crop&crop=face',
    },
    {
      id: '2', 
      name: '@techreviews_india',
      followers: '89.1K',
      category: 'Technology',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    },
    {
      id: '3',
      name: '@homecook_delights',
      followers: '23.8K',
      category: 'Food',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    },
  ];

  // Mock trending products data
  const trendingProducts = [
    {
      id: '1',
      name: 'Wireless Earbuds',
      price: 2499,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=200&h=200&fit=crop',
      trending: true,
    },
    {
      id: '2',
      name: 'Summer Dress',
      price: 1899,
      category: 'Fashion',
      image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=200&h=200&fit=crop',
      trending: true,
    },
    {
      id: '3',
      name: 'Coffee Mug Set',
      price: 899,
      category: 'Home',
      image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcf33e?w=200&h=200&fit=crop',
      trending: false,
    },
    {
      id: '4',
      name: 'Yoga Mat',
      price: 1299,
      category: 'Fitness',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=200&h=200&fit=crop',
      trending: false,
    },
  ];

  // Mock trending locations data
  const trendingLocations = [
    { id: '1', name: 'Mumbai', posts: '12.3K' },
    { id: '2', name: 'Delhi', posts: '8.9K' },
    { id: '3', name: 'Bangalore', posts: '7.1K' },
    { id: '4', name: 'Pune', posts: '4.5K' },
  ];

  return (
    <MobileLayout 
      currentView={currentView} 
      onViewChange={handleViewChange}
      cartItemCount={0}
    >
      {/* Search Bar */}
      <div className="sticky top-0 z-10 bg-background border-b border-border p-4">
        <div className="flex space-x-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
            <Input
              type="text"
              placeholder="Search creators, products, hashtags..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
              data-testid="input-search"
            />
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleSearch}
            data-testid="button-search"
          >
            Search
          </Button>
        </div>
      </div>

      {/* Trending Section */}
      <div className="p-4 space-y-6">
        {/* Trending Creators */}
        <section>
          <div className="flex items-center space-x-2 mb-4">
            <Sparkles className="text-orange-500" size={20} />
            <h2 className="text-lg font-semibold" data-testid="text-trending-creators">Trending Creators</h2>
          </div>
          <div className="space-y-3">
            {trendingCreators.map((creator) => (
              <div 
                key={creator.id}
                className="flex items-center space-x-3 p-3 rounded-lg bg-muted/30 cursor-pointer hover:bg-muted/50 transition-colors"
                data-testid={`card-creator-${creator.id}`}
              >
                <img
                  src={creator.image}
                  alt={creator.name}
                  className="w-12 h-12 rounded-full object-cover"
                  data-testid={`img-creator-${creator.id}`}
                />
                <div className="flex-1">
                  <p className="font-medium" data-testid={`text-creator-name-${creator.id}`}>
                    {creator.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {creator.followers} followers • {creator.category}
                  </p>
                </div>
                <Button 
                  variant="outline" 
                  size="sm"
                  data-testid={`button-follow-${creator.id}`}
                >
                  Follow
                </Button>
              </div>
            ))}
          </div>
        </section>

        {/* Trending Products */}
        <section>
          <div className="flex items-center space-x-2 mb-4">
            <TrendingUp className="text-blue-500" size={20} />
            <h2 className="text-lg font-semibold" data-testid="text-trending-products">Trending Products</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {trendingProducts.map((product) => (
              <div 
                key={product.id}
                className="bg-card rounded-lg overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                data-testid={`card-product-${product.id}`}
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-32 object-cover"
                    data-testid={`img-product-${product.id}`}
                  />
                  {product.trending && (
                    <div className="absolute top-2 left-2 bg-orange-500 text-white text-xs px-2 py-1 rounded-full">
                      Trending
                    </div>
                  )}
                </div>
                <div className="p-3">
                  <h3 className="font-medium text-sm truncate" data-testid={`text-product-name-${product.id}`}>
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground text-xs">{product.category}</p>
                  <p className="font-semibold text-sm mt-1" data-testid={`text-product-price-${product.id}`}>
                    ₹{product.price.toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Trending Locations */}
        <section>
          <div className="flex items-center space-x-2 mb-4">
            <MapPin className="text-green-500" size={20} />
            <h2 className="text-lg font-semibold" data-testid="text-trending-locations">Trending Locations</h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {trendingLocations.map((location) => (
              <div 
                key={location.id}
                className="bg-card p-4 rounded-lg text-center cursor-pointer hover:shadow-md transition-shadow"
                data-testid={`card-location-${location.id}`}
              >
                <h3 className="font-medium" data-testid={`text-location-name-${location.id}`}>
                  {location.name}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {location.posts} posts
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </MobileLayout>
  );
}