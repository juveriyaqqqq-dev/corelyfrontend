import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import MobileLayout from "@/components/layout/mobile-layout";
import OrdersModal from "@/components/orders/orders-modal";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ShoppingBag, 
  Store, 
  BarChart3, 
  Settings, 
  HelpCircle, 
  ArrowUp,
  Edit,
  Crown,
  Users,
  Building,
  Grid3x3,
  Video,
  PlayCircle
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function Profile() {
  const [location, navigate] = useLocation();
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [isOrdersModalOpen, setIsOrdersModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('products');

  // Redirect to auth if not logged in
  useEffect(() => {
    if (!user) {
      navigate('/auth');
    }
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  const { data: userOrders = [] } = useQuery({
    queryKey: ['/api/orders/user', user.id],
    enabled: false, // We'll use mock data for now
  });

  const { data: userProducts = [] } = useQuery({
    queryKey: ['/api/products/creator', user.id],
    enabled: user.role === 'creator' || user.role === 'brand',
  });

  const updateUserMutation = useMutation({
    mutationFn: async (userData: any) => {
      return await apiRequest('PATCH', `/api/users/${user.id}`, userData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/users', user.id] });
      toast({
        title: "Profile Updated",
        description: "Your profile has been updated successfully",
      });
    },
    onError: () => {
      toast({
        title: "Update Failed",
        description: "Failed to update profile. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleViewChange = (view: string) => {
    switch (view) {
      case 'feed':
        navigate('/');
        break;
      case 'shop':
        navigate('/shop');
        break;
      case 'create':
        navigate('/create');
        break;
      default:
        break;
    }
  };

  const handleUpgradeToCreator = () => {
    updateUserMutation.mutate({ role: 'creator' });
  };

  const handleLogout = () => {
    logout();
    navigate('/auth');
    toast({
      title: "Logged Out",
      description: "You have been logged out successfully",
    });
  };

  // Mock data for demonstration
  const mockStats = {
    posts: 42,
    sales: 25000,
    followers: 1200
  };

  const mockDashboard = {
    revenue: 45230,
    orders: 127,
    revenueGrowth: 12,
    ordersGrowth: 8
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'creator':
        return <Users size={16} className="text-purple-500" />;
      case 'brand':
        return <Building size={16} className="text-green-500" />;
      default:
        return <Crown size={16} className="text-blue-500" />;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'creator':
        return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
      case 'brand':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      default:
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
    }
  };

  const tabs = [
    { id: 'products', label: 'Products', icon: Grid3x3, count: userProducts.length || 0 },
    { id: 'posts', label: 'Posts', icon: Grid3x3, count: mockStats.posts },
    { id: 'reels', label: 'Reels', icon: Video, count: 12 },
    ...(user.role === 'creator' || user.role === 'brand' ? [
      { id: 'analytics', label: 'Analytics', icon: BarChart3, count: null },
      { id: 'orders', label: 'Orders', icon: ShoppingBag, count: mockDashboard.orders }
    ] : [])
  ];

  const renderTabContent = () => {
    const gridItems = [];
    const itemCount = activeTab === 'products' ? (userProducts.length || 6) : 
                     activeTab === 'posts' ? mockStats.posts : 
                     activeTab === 'reels' ? 12 : 0;

    for (let i = 0; i < Math.min(itemCount, 15); i++) {
      if (activeTab === 'products') {
        gridItems.push(
          <div key={i} className="aspect-square bg-accent rounded-lg overflow-hidden cursor-pointer group relative">
            <img
              src={`https://images.unsplash.com/photo-${1560472354-b33ff0c44a43 + i}?ixlib=rb-4.0.3&w=300&h=300&fit=crop`}
              alt={`Product ${i + 1}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
            <div className="absolute bottom-2 left-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
              ₹{(Math.random() * 5000 + 500).toFixed(0)}
            </div>
          </div>
        );
      } else if (activeTab === 'posts') {
        gridItems.push(
          <div key={i} className="aspect-square bg-accent rounded-lg overflow-hidden cursor-pointer group relative">
            <img
              src={`https://images.unsplash.com/photo-${1472099645785 + i * 1000}?ixlib=rb-4.0.3&w=300&h=300&fit=crop`}
              alt={`Post ${i + 1}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
            <div className="absolute top-2 right-2 text-white">
              <Grid3x3 size={16} />
            </div>
          </div>
        );
      } else if (activeTab === 'reels') {
        gridItems.push(
          <div key={i} className="aspect-square bg-accent rounded-lg overflow-hidden cursor-pointer group relative">
            <img
              src={`https://images.unsplash.com/photo-${1507003211169 + i * 2000}?ixlib=rb-4.0.3&w=300&h=300&fit=crop`}
              alt={`Reel ${i + 1}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
            <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <PlayCircle size={32} className="text-white" />
            </div>
            <div className="absolute bottom-2 left-2 text-white text-xs">
              {Math.floor(Math.random() * 60 + 10)}K
            </div>
          </div>
        );
      }
    }

    if (activeTab === 'analytics') {
      return (
        <div className="p-4 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Revenue</span>
                  <ArrowUp size={12} className="text-green-500" />
                </div>
                <p className="text-xl font-bold">₹{mockDashboard.revenue.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">+{mockDashboard.revenueGrowth}% this month</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Orders</span>
                  <ArrowUp size={12} className="text-green-500" />
                </div>
                <p className="text-xl font-bold">{mockDashboard.orders}</p>
                <p className="text-xs text-muted-foreground">+{mockDashboard.ordersGrowth}% this month</p>
              </CardContent>
            </Card>
          </div>
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold mb-3">Top Products</h3>
              <div className="space-y-3">
                {[1, 2, 3].map((item) => (
                  <div key={item} className="flex items-center space-x-3">
                    <img
                      src={`https://images.unsplash.com/photo-${1560472354 + item}?ixlib=rb-4.0.3&w=60&h=60&fit=crop`}
                      alt={`Product ${item}`}
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-medium text-sm">Product {item}</p>
                      <p className="text-xs text-muted-foreground">₹{(2000 + item * 500).toLocaleString()} revenue</p>
                    </div>
                    <p className="text-sm font-medium text-green-600">+{15 + item * 5}%</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      );
    }

    if (activeTab === 'orders') {
      return (
        <div className="p-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">Recent Orders</h3>
            <Button variant="outline" size="sm" onClick={() => setIsOrdersModalOpen(true)}>
              View All
            </Button>
          </div>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((order) => (
              <Card key={order}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img
                        src={`https://images.unsplash.com/photo-${1560472354 + order * 100}?ixlib=rb-4.0.3&w=60&h=60&fit=crop`}
                        alt={`Order ${order}`}
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-medium text-sm">Order #{order}0{order}</p>
                        <p className="text-xs text-muted-foreground">₹{(1000 + order * 200).toLocaleString()}</p>
                      </div>
                    </div>
                    <Badge variant={order % 3 === 0 ? 'default' : order % 2 === 0 ? 'secondary' : 'outline'}>
                      {order % 3 === 0 ? 'Delivered' : order % 2 === 0 ? 'Shipped' : 'Processing'}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      );
    }

    return (
      <div className="grid grid-cols-3 gap-1 p-1">
        {gridItems}
      </div>
    );
  };

  return (
    <MobileLayout 
      currentView="profile" 
      onViewChange={handleViewChange}
    >
      {/* Instagram-style Profile Header */}
      <div className="px-4 py-4 border-b border-border">
        <div className="flex items-start space-x-4">
          <img
            src={user.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&w=120&h=120&fit=crop&crop=face'}
            alt="User profile photo"
            className="w-20 h-20 rounded-full object-cover"
            data-testid="img-user-profile"
          />
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <h2 className="text-lg font-semibold" data-testid="text-user-name">
                {user.name}
              </h2>
              <Badge variant="secondary" className={getRoleColor(user.role)}>
                {getRoleIcon(user.role)}
                <span className="ml-1 capitalize text-xs">{user.role}</span>
              </Badge>
            </div>
            
            {/* Instagram-style Stats Row */}
            <div className="flex space-x-6 mb-3">
              <div className="text-center">
                <p className="font-bold" data-testid="text-user-posts">
                  {mockStats.posts}
                </p>
                <p className="text-xs text-muted-foreground">Posts</p>
              </div>
              <div className="text-center">
                <p className="font-bold" data-testid="text-user-followers">
                  {(mockStats.followers / 1000).toFixed(1)}K
                </p>
                <p className="text-xs text-muted-foreground">Followers</p>
              </div>
              <div className="text-center">
                <p className="font-bold">
                  {Math.floor(mockStats.followers * 0.8)}
                </p>
                <p className="text-xs text-muted-foreground">Following</p>
              </div>
            </div>
            
            <Button
              variant="secondary"
              size="sm"
              className="w-full"
              data-testid="button-edit-profile"
            >
              <Edit size={14} className="mr-2" />
              Edit Profile
            </Button>
          </div>
        </div>
        
        <div className="mt-3">
          <p className="text-sm font-medium" data-testid="text-user-username">
            @{user.username || 'username'}
          </p>
          {user.bio && (
            <p className="text-sm mt-1 text-muted-foreground" data-testid="text-user-bio">
              {user.bio}
            </p>
          )}
        </div>
      </div>

      {/* Instagram-style Tab Navigation */}
      <div className="border-b border-border">
        <div className="flex overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                className={`flex-1 py-3 px-4 text-center border-b-2 transition-colors relative ${
                  activeTab === tab.id
                    ? 'border-foreground text-foreground'
                    : 'border-transparent text-muted-foreground hover:text-foreground'
                }`}
                onClick={() => setActiveTab(tab.id)}
                data-testid={`tab-${tab.id}`}
              >
                <div className="flex flex-col items-center space-y-1">
                  <Icon size={20} />
                  <span className="text-xs font-medium">{tab.label}</span>
                  {tab.count !== null && (
                    <span className="text-xs text-muted-foreground">({tab.count})</span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Instagram-style Content Grid */}
      <div className="min-h-screen bg-background">
        {renderTabContent()}
      </div>
      
      {/* Upgrade to Creator - only show for regular users */}
      {user.role === 'user' && activeTab === 'products' && (
        <div className="p-4">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <Crown className="text-primary" size={20} />
                <div>
                  <h3 className="font-semibold text-sm">Become a Creator</h3>
                  <p className="text-xs text-muted-foreground">
                    Start selling your products and earning money
                  </p>
                </div>
              </div>
              <Button 
                size="sm"
                className="w-full mt-3" 
                onClick={handleUpgradeToCreator}
                disabled={updateUserMutation.isPending}
                data-testid="button-upgrade-creator"
              >
                {updateUserMutation.isPending ? 'Upgrading...' : 'Upgrade Now'}
              </Button>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Orders Modal */}
      <OrdersModal
        isOpen={isOrdersModalOpen}
        onClose={() => setIsOrdersModalOpen(false)}
        orders={userOrders}
        onTrackOrder={(orderId) => {
          toast({
            title: "Tracking Order",
            description: `Tracking order ${orderId}`,
          });
        }}
        onCancelOrder={(orderId) => {
          toast({
            title: "Order Cancelled",
            description: `Order ${orderId} has been cancelled`,
          });
        }}
      />
    </MobileLayout>
  );
}
