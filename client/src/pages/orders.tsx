import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import MobileLayout from "@/components/layout/mobile-layout";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Package, Truck, CheckCircle, XCircle, Clock, RotateCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Orders() {
  const [location, navigate] = useLocation();
  const { user } = useAuth();
  const { toast } = useToast();
  const [currentView, setCurrentView] = useState('orders');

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
        setCurrentView('orders');
    }
  };

  const handleCancelOrder = (orderId: string) => {
    toast({
      title: "Order Cancelled",
      description: "Your order has been cancelled and refund will be processed within 24 hours",
    });
  };

  const handleRefundRequest = (orderId: string) => {
    toast({
      title: "Refund Requested",
      description: "Your refund request has been submitted and will be reviewed",
    });
  };

  const handleTrackOrder = (orderId: string) => {
    toast({
      title: "Track Order",
      description: "Opening tracking details...",
    });
  };

  // Mock active orders data
  const activeOrders = [
    {
      id: 'ORD001',
      productName: 'Wireless Bluetooth Earbuds',
      creatorStore: '@techstore_mumbai',
      price: 2499,
      status: 'pending',
      orderDate: '2024-09-10',
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=100&h=100&fit=crop',
      canCancel: true,
    },
    {
      id: 'ORD002',
      productName: 'Summer Cotton Dress',
      creatorStore: '@fashionista_delhi',
      price: 1899,
      status: 'processing',
      orderDate: '2024-09-09',
      image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=100&h=100&fit=crop',
      canCancel: true,
    },
    {
      id: 'ORD003',
      productName: 'Ceramic Coffee Mug Set',
      creatorStore: '@homestyle_bangalore',
      price: 899,
      status: 'shipped',
      orderDate: '2024-09-08',
      trackingId: 'TRK123456789',
      estimatedDelivery: '2024-09-12',
      image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcf33e?w=100&h=100&fit=crop',
      canCancel: false,
    },
    {
      id: 'ORD004',
      productName: 'Yoga Mat Premium',
      creatorStore: '@fitness_guru',
      price: 1299,
      status: 'delivered',
      orderDate: '2024-09-05',
      deliveredDate: '2024-09-07',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=100&h=100&fit=crop',
      canCancel: false,
    },
  ];

  // Mock cancelled/refunded orders data
  const cancelledOrders = [
    {
      id: 'ORD005',
      productName: 'Gaming Headset',
      creatorStore: '@gaming_hub',
      price: 3499,
      status: 'cancelled',
      orderDate: '2024-09-06',
      cancelledDate: '2024-09-06',
      refundStatus: 'processed',
      refundAmount: 3499,
      image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=100&h=100&fit=crop',
    },
    {
      id: 'ORD006',
      productName: 'Designer Handbag',
      creatorStore: '@luxury_bags',
      price: 4999,
      status: 'refunded',
      orderDate: '2024-09-03',
      refundDate: '2024-09-04',
      refundStatus: 'processed',
      refundAmount: 4999,
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=100&h=100&fit=crop',
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <Clock className="text-orange-500" size={16} />;
      case 'processing':
        return <Package className="text-blue-500" size={16} />;
      case 'shipped':
        return <Truck className="text-purple-500" size={16} />;
      case 'delivered':
        return <CheckCircle className="text-green-500" size={16} />;
      case 'cancelled':
      case 'refunded':
        return <XCircle className="text-red-500" size={16} />;
      default:
        return <Clock className="text-gray-500" size={16} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-orange-100 text-orange-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
      case 'refunded':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <MobileLayout 
      currentView={currentView} 
      onViewChange={handleViewChange}
      cartItemCount={0}
    >
      <div className="p-4">
        <h1 className="text-2xl font-bold mb-6" data-testid="text-orders-title">My Orders</h1>
        
        <Tabs defaultValue="active" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="active" data-testid="tab-active-orders">
              Active Orders
            </TabsTrigger>
            <TabsTrigger value="cancelled" data-testid="tab-cancelled-orders">
              Cancelled / Refunded
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="active" className="mt-6">
            <div className="space-y-4">
              {activeOrders.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <Package size={48} className="mx-auto mb-4 opacity-50" />
                  <p>No active orders</p>
                </div>
              ) : (
                activeOrders.map((order) => (
                  <div 
                    key={order.id}
                    className="bg-card border border-border rounded-lg p-4 space-y-3"
                    data-testid={`card-order-${order.id}`}
                  >
                    <div className="flex items-start space-x-3">
                      <img
                        src={order.image}
                        alt={order.productName}
                        className="w-16 h-16 rounded-lg object-cover"
                        data-testid={`img-order-${order.id}`}
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium truncate" data-testid={`text-order-product-${order.id}`}>
                          {order.productName}
                        </h3>
                        <p className="text-sm text-muted-foreground" data-testid={`text-order-store-${order.id}`}>
                          {order.creatorStore}
                        </p>
                        <p className="font-semibold text-sm" data-testid={`text-order-price-${order.id}`}>
                          ₹{order.price.toLocaleString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-1 mb-1">
                          {getStatusIcon(order.status)}
                          <Badge 
                            className={getStatusColor(order.status)}
                            data-testid={`badge-order-status-${order.id}`}
                          >
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Order ID: {order.id}
                        </p>
                      </div>
                    </div>

                    {/* Additional Info for Shipped Orders */}
                    {order.status === 'shipped' && (
                      <div className="bg-muted/30 rounded-lg p-3 text-sm">
                        <p className="font-medium">Tracking ID: {order.trackingId}</p>
                        <p className="text-muted-foreground">
                          Expected delivery: {order.estimatedDelivery}
                        </p>
                      </div>
                    )}

                    {/* Additional Info for Delivered Orders */}
                    {order.status === 'delivered' && (
                      <div className="bg-green-50 rounded-lg p-3 text-sm">
                        <p className="font-medium text-green-800">
                          Delivered on {order.deliveredDate}
                        </p>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex space-x-2 pt-2">
                      {order.status === 'shipped' || order.status === 'delivered' ? (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1"
                          onClick={() => handleTrackOrder(order.id)}
                          data-testid={`button-track-${order.id}`}
                        >
                          <Truck size={14} className="mr-1" />
                          Track Order
                        </Button>
                      ) : null}
                      
                      {order.canCancel && (order.status === 'pending' || order.status === 'processing') && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1 border-red-200 text-red-600 hover:bg-red-50"
                          onClick={() => handleCancelOrder(order.id)}
                          data-testid={`button-cancel-${order.id}`}
                        >
                          <XCircle size={14} className="mr-1" />
                          Cancel & Instant Refund
                        </Button>
                      )}
                      
                      {order.status === 'shipped' && (
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="flex-1 border-orange-200 text-orange-600 hover:bg-orange-50"
                          onClick={() => handleRefundRequest(order.id)}
                          data-testid={`button-refund-request-${order.id}`}
                        >
                          <RotateCcw size={14} className="mr-1" />
                          Refund Request
                        </Button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="cancelled" className="mt-6">
            <div className="space-y-4">
              {cancelledOrders.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                  <XCircle size={48} className="mx-auto mb-4 opacity-50" />
                  <p>No cancelled or refunded orders</p>
                </div>
              ) : (
                cancelledOrders.map((order) => (
                  <div 
                    key={order.id}
                    className="bg-card border border-border rounded-lg p-4 space-y-3 opacity-75"
                    data-testid={`card-cancelled-order-${order.id}`}
                  >
                    <div className="flex items-start space-x-3">
                      <img
                        src={order.image}
                        alt={order.productName}
                        className="w-16 h-16 rounded-lg object-cover grayscale"
                        data-testid={`img-cancelled-order-${order.id}`}
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium truncate" data-testid={`text-cancelled-order-product-${order.id}`}>
                          {order.productName}
                        </h3>
                        <p className="text-sm text-muted-foreground" data-testid={`text-cancelled-order-store-${order.id}`}>
                          {order.creatorStore}
                        </p>
                        <p className="font-semibold text-sm" data-testid={`text-cancelled-order-price-${order.id}`}>
                          ₹{order.price.toLocaleString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="flex items-center space-x-1 mb-1">
                          {getStatusIcon(order.status)}
                          <Badge 
                            className={getStatusColor(order.status)}
                            data-testid={`badge-cancelled-order-status-${order.id}`}
                          >
                            {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          Order ID: {order.id}
                        </p>
                      </div>
                    </div>

                    {/* Refund Information */}
                    <div className="bg-red-50 rounded-lg p-3 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-red-800">
                          Refund Status: {order.refundStatus === 'processed' ? 'Processed' : 'Pending'}
                        </span>
                        <span className="font-semibold text-red-800">
                          ₹{order.refundAmount.toLocaleString()}
                        </span>
                      </div>
                      {order.refundDate && (
                        <p className="text-red-600 mt-1">
                          Refunded on {order.refundDate}
                        </p>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </MobileLayout>
  );
}