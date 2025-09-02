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
  Building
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

  return (
    <MobileLayout 
      currentView="profile" 
      onViewChange={handleViewChange}
    >
      {/* Profile Header */}
      <div className="px-4 py-6 text-center border-b border-border">
        <img
          src={user.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&w=120&h=120&fit=crop&crop=face'}
          alt="User profile photo"
          className="w-24 h-24 rounded-full object-cover mx-auto mb-4"
          data-testid="img-user-profile"
        />
        <div className="flex items-center justify-center gap-2 mb-2">
          <h2 className="text-xl font-bold" data-testid="text-user-name">
            {user.name}
          </h2>
          <Badge variant="secondary" className={getRoleColor(user.role)}>
            {getRoleIcon(user.role)}
            <span className="ml-1 capitalize">{user.role}</span>
          </Badge>
        </div>
        <p className="text-muted-foreground text-sm" data-testid="text-user-username">
          @{user.username}
        </p>
        {user.bio && (
          <p className="text-sm mt-2" data-testid="text-user-bio">{user.bio}</p>
        )}
        
        {/* Stats */}
        <div className="flex justify-center space-x-8 mt-6">
          <div className="text-center">
            <p className="font-bold text-lg" data-testid="text-user-posts">
              {mockStats.posts}
            </p>
            <p className="text-xs text-muted-foreground">Posts</p>
          </div>
          {(user.role === 'creator' || user.role === 'brand') && (
            <div className="text-center">
              <p className="font-bold text-lg" data-testid="text-user-sales">
                ₹{(mockStats.sales / 1000).toFixed(0)}K
              </p>
              <p className="text-xs text-muted-foreground">Sales</p>
            </div>
          )}
          <div className="text-center">
            <p className="font-bold text-lg" data-testid="text-user-followers">
              {(mockStats.followers / 1000).toFixed(1)}K
            </p>
            <p className="text-xs text-muted-foreground">Followers</p>
          </div>
        </div>

        <Button
          variant="secondary"
          className="mt-4 w-full"
          data-testid="button-edit-profile"
        >
          <Edit size={16} className="mr-2" />
          Edit Profile
        </Button>
      </div>

      {/* Upgrade to Creator */}
      {user.role === 'user' && (
        <div className="p-4 border-b border-border">
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <Crown className="text-primary" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold">Become a Creator</h3>
                  <p className="text-sm text-muted-foreground">
                    Start selling your products and earning money
                  </p>
                </div>
              </div>
              <Button 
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

      {/* Profile Options */}
      <div className="p-4 space-y-1">
        <button
          className="flex items-center justify-between w-full p-3 hover:bg-accent rounded-lg transition-colors"
          onClick={() => setIsOrdersModalOpen(true)}
          data-testid="button-my-orders"
        >
          <div className="flex items-center space-x-3">
            <ShoppingBag size={20} className="text-foreground" />
            <span>My Orders</span>
          </div>
          <i className="fas fa-chevron-right text-muted-foreground"></i>
        </button>

        {(user.role === 'creator' || user.role === 'brand') && (
          <button
            className="flex items-center justify-between w-full p-3 hover:bg-accent rounded-lg transition-colors"
            data-testid="button-my-products"
          >
            <div className="flex items-center space-x-3">
              <Store size={20} className="text-foreground" />
              <span>My Products</span>
            </div>
            <i className="fas fa-chevron-right text-muted-foreground"></i>
          </button>
        )}

        {(user.role === 'creator' || user.role === 'brand') && (
          <button
            className="flex items-center justify-between w-full p-3 hover:bg-accent rounded-lg transition-colors"
            data-testid="button-analytics"
          >
            <div className="flex items-center space-x-3">
              <BarChart3 size={20} className="text-foreground" />
              <span>Analytics</span>
            </div>
            <i className="fas fa-chevron-right text-muted-foreground"></i>
          </button>
        )}

        <button
          className="flex items-center justify-between w-full p-3 hover:bg-accent rounded-lg transition-colors"
          data-testid="button-settings"
        >
          <div className="flex items-center space-x-3">
            <Settings size={20} className="text-foreground" />
            <span>Settings</span>
          </div>
          <i className="fas fa-chevron-right text-muted-foreground"></i>
        </button>

        <button
          className="flex items-center justify-between w-full p-3 hover:bg-accent rounded-lg transition-colors"
          data-testid="button-help"
        >
          <div className="flex items-center space-x-3">
            <HelpCircle size={20} className="text-foreground" />
            <span>Help & Support</span>
          </div>
          <i className="fas fa-chevron-right text-muted-foreground"></i>
        </button>

        <button
          className="flex items-center justify-between w-full p-3 hover:bg-accent rounded-lg transition-colors text-destructive"
          onClick={handleLogout}
          data-testid="button-logout"
        >
          <div className="flex items-center space-x-3">
            <i className="fas fa-sign-out-alt text-xl"></i>
            <span>Logout</span>
          </div>
        </button>
      </div>

      {/* Creator Dashboard Preview */}
      {(user.role === 'creator' || user.role === 'brand') && (
        <div className="p-4 border-t border-border">
          <h3 className="font-semibold mb-4">Creator Dashboard</h3>
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Revenue</span>
                  <div className="flex items-center text-green-500">
                    <ArrowUp size={12} />
                    <span className="text-xs">+{mockDashboard.revenueGrowth}%</span>
                  </div>
                </div>
                <p className="text-xl font-bold" data-testid="text-dashboard-revenue">
                  ₹{mockDashboard.revenue.toLocaleString()}
                </p>
                <p className="text-xs text-muted-foreground">
                  +{mockDashboard.revenueGrowth}% from last month
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">Orders</span>
                  <div className="flex items-center text-green-500">
                    <ArrowUp size={12} />
                    <span className="text-xs">+{mockDashboard.ordersGrowth}%</span>
                  </div>
                </div>
                <p className="text-xl font-bold" data-testid="text-dashboard-orders">
                  {mockDashboard.orders}
                </p>
                <p className="text-xs text-muted-foreground">
                  +{mockDashboard.ordersGrowth}% from last month
                </p>
              </CardContent>
            </Card>
          </div>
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
