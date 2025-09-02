import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import MobileLayout from "@/components/layout/mobile-layout";
import CreateProductModal from "@/components/create/create-product-modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Box, Download, Handshake, Camera, Tag, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export default function Create() {
  const [location, navigate] = useLocation();
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const [isCreateProductModalOpen, setIsCreateProductModalOpen] = useState(false);
  const [selectedProductType, setSelectedProductType] = useState<'physical' | 'digital' | 'service' | null>(null);
  const [postCaption, setPostCaption] = useState('');

  // Redirect to auth if not logged in
  useEffect(() => {
    if (!user) {
      navigate('/auth');
    } else if (user.role === 'user') {
      navigate('/profile');
    }
  }, [user, navigate]);

  if (!user || user.role === 'user') {
    return null;
  }

  const createProductMutation = useMutation({
    mutationFn: async (productData: any) => {
      return await apiRequest('POST', '/api/products', {
        ...productData,
        creatorId: user.id,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
      toast({
        title: "Product Created!",
        description: "Your product has been added successfully",
      });
      setIsCreateProductModalOpen(false);
      setSelectedProductType(null);
    },
    onError: () => {
      toast({
        title: "Creation Failed",
        description: "Failed to create product. Please try again.",
        variant: "destructive",
      });
    },
  });

  const createPostMutation = useMutation({
    mutationFn: async (postData: any) => {
      return await apiRequest('POST', '/api/posts', {
        ...postData,
        userId: user.id,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/posts'] });
      toast({
        title: "Post Created!",
        description: "Your post has been published successfully",
      });
      setPostCaption('');
    },
    onError: () => {
      toast({
        title: "Post Failed",
        description: "Failed to create post. Please try again.",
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
      case 'profile':
        navigate('/profile');
        break;
      default:
        break;
    }
  };

  const handleSelectProductType = (type: 'physical' | 'digital' | 'service') => {
    setSelectedProductType(type);
    setIsCreateProductModalOpen(true);
  };

  const handleCreateProduct = (productData: any) => {
    createProductMutation.mutate(productData);
  };

  const handlePublishPost = () => {
    if (!postCaption.trim()) {
      toast({
        title: "Caption Required",
        description: "Please add a caption to your post",
        variant: "destructive",
      });
      return;
    }

    createPostMutation.mutate({
      caption: postCaption,
      images: [], // Would be populated with actual image uploads
      productIds: [], // Would be populated when tagging products
    });
  };

  const productTypes = [
    {
      id: 'physical' as const,
      title: 'Physical Product',
      description: 'Clothes, gadgets, handmade items',
      icon: Box,
      color: 'text-blue-500'
    },
    {
      id: 'digital' as const,
      title: 'Digital Product',
      description: 'Courses, ebooks, presets, templates',
      icon: Download,
      color: 'text-purple-500'
    },
    {
      id: 'service' as const,
      title: 'Service',
      description: 'Consulting, photography, tutoring',
      icon: Handshake,
      color: 'text-green-500'
    }
  ];

  // Mock analytics for demonstration
  const mockAnalytics = {
    sales: 12450,
    orders: 27
  };

  return (
    <MobileLayout 
      currentView="create" 
      onViewChange={handleViewChange}
    >
      <div className="p-4 space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2" data-testid="text-create-title">Create & Sell</h2>
          <p className="text-muted-foreground">Share your products with the world</p>
        </div>

        {/* Product Type Selection */}
        <div className="space-y-3">
          <h3 className="font-semibold text-lg">What are you selling?</h3>
          <div className="grid gap-3">
            {productTypes.map((type) => {
              const Icon = type.icon;
              return (
                <button
                  key={type.id}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-accent transition-colors"
                  onClick={() => handleSelectProductType(type.id)}
                  data-testid={`button-product-type-${type.id}`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 bg-opacity-10 rounded-lg flex items-center justify-center ${type.color.replace('text-', 'bg-')}`}>
                      <Icon className={`text-xl ${type.color}`} />
                    </div>
                    <div className="text-left">
                      <p className="font-medium">{type.title}</p>
                      <p className="text-sm text-muted-foreground">{type.description}</p>
                    </div>
                  </div>
                  <i className="fas fa-chevron-right text-muted-foreground"></i>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick Post Creation */}
        <div className="space-y-3">
          <h3 className="font-semibold text-lg">Quick Post</h3>
          <Card>
            <CardContent className="p-4 space-y-4">
              <div className="flex items-center space-x-3">
                <img
                  src={user.avatar || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&w=40&h=40&fit=crop&crop=face'}
                  alt="Your profile"
                  className="w-10 h-10 rounded-full object-cover"
                  data-testid="img-user-avatar"
                />
                <Input
                  type="text"
                  placeholder="What's on your mind?"
                  value={postCaption}
                  onChange={(e) => setPostCaption(e.target.value)}
                  className="flex-1"
                  data-testid="input-post-caption"
                />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <button 
                    className="text-primary hover:text-primary/80"
                    data-testid="button-add-photo"
                  >
                    <Camera size={24} />
                  </button>
                  <button 
                    className="text-primary hover:text-primary/80"
                    data-testid="button-tag-products"
                  >
                    <Tag size={24} />
                  </button>
                </div>
                <Button
                  onClick={handlePublishPost}
                  disabled={createPostMutation.isPending}
                  data-testid="button-publish-post"
                >
                  {createPostMutation.isPending ? 'Posting...' : 'Post'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Analytics */}
        <div className="space-y-3">
          <h3 className="font-semibold text-lg">Your Performance</h3>
          <div className="grid grid-cols-2 gap-3">
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-primary" data-testid="text-analytics-sales">
                  ₹{mockAnalytics.sales.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">This Month</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <p className="text-2xl font-bold text-primary" data-testid="text-analytics-orders">
                  {mockAnalytics.orders}
                </p>
                <p className="text-sm text-muted-foreground">Orders</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Create Product Modal */}
      <CreateProductModal
        isOpen={isCreateProductModalOpen}
        onClose={() => {
          setIsCreateProductModalOpen(false);
          setSelectedProductType(null);
        }}
        onCreateProduct={handleCreateProduct}
        productType={selectedProductType}
      />
    </MobileLayout>
  );
}
