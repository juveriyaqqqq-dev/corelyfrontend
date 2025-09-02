import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { OrderType } from "@/lib/types";

interface OrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
  orders: OrderType[];
  onTrackOrder: (orderId: string) => void;
  onCancelOrder: (orderId: string) => void;
}

export default function OrdersModal({
  isOpen,
  onClose,
  orders,
  onTrackOrder,
  onCancelOrder
}: OrdersModalProps) {
  if (!isOpen) return null;

  // Mock orders data
  const mockOrders = [
    {
      id: 'CR2024001',
      productName: 'Summer Dress',
      seller: 'fashionista',
      amount: 1999,
      status: 'packed' as const,
      image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&w=60&h=60&fit=crop',
      statusSteps: ['placed', 'packed', 'shipped', 'delivered']
    }
  ];

  const getStatusColor = (status: string, currentStatus: string) => {
    const statusOrder = ['placed', 'packed', 'shipped', 'delivered'];
    const currentIndex = statusOrder.indexOf(currentStatus);
    const stepIndex = statusOrder.indexOf(status);
    
    return stepIndex <= currentIndex ? 'bg-green-500' : 'bg-border';
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 animate-fade-in"
      onClick={onClose}
      data-testid="orders-modal"
    >
      <div 
        className="absolute bottom-0 left-0 right-0 bg-background rounded-t-3xl max-h-[90vh] overflow-y-auto animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="font-semibold text-lg" data-testid="text-orders-title">My Orders</h3>
          <Button
            variant="secondary"
            size="icon"
            className="rounded-full"
            onClick={onClose}
            data-testid="button-close-orders"
          >
            <X size={16} />
          </Button>
        </div>

        <Tabs defaultValue="buyer" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="buyer" data-testid="tab-buyer-orders">As Buyer</TabsTrigger>
            <TabsTrigger value="seller" data-testid="tab-seller-orders">As Seller</TabsTrigger>
          </TabsList>
          
          <TabsContent value="buyer" className="p-4 space-y-4">
            {mockOrders.map((order) => (
              <div 
                key={order.id} 
                className="border border-border rounded-lg p-4 space-y-3"
                data-testid={`order-${order.id}`}
              >
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-sm" data-testid={`text-order-id-${order.id}`}>
                    Order #{order.id}
                  </p>
                  <span 
                    className={`px-2 py-1 rounded-full text-xs font-medium ${
                      order.status === 'packed' 
                        ? 'bg-yellow-100 text-yellow-800' 
                        : 'bg-green-100 text-green-800'
                    }`}
                    data-testid={`status-${order.id}`}
                  >
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>
                
                <div className="flex items-center space-x-3">
                  <img
                    src={order.image}
                    alt="Ordered item"
                    className="w-12 h-12 rounded-lg object-cover"
                    data-testid={`img-order-item-${order.id}`}
                  />
                  <div className="flex-1">
                    <p className="font-medium text-sm" data-testid={`text-order-product-${order.id}`}>
                      {order.productName}
                    </p>
                    <p className="text-xs text-muted-foreground" data-testid={`text-order-seller-${order.id}`}>
                      Sold by {order.seller}
                    </p>
                    <p className="text-sm font-semibold" data-testid={`text-order-amount-${order.id}`}>
                      ₹{order.amount.toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Order Status Timeline */}
                <div className="flex items-center space-x-2 text-xs">
                  {order.statusSteps.map((step, index) => (
                    <div key={step} className="flex items-center space-x-1">
                      <div className={`w-2 h-2 rounded-full ${getStatusColor(step, order.status)}`}></div>
                      <span className={getStatusColor(step, order.status) === 'bg-green-500' ? 'text-green-600' : 'text-muted-foreground'}>
                        {step.charAt(0).toUpperCase() + step.slice(1)}
                      </span>
                      {index < order.statusSteps.length - 1 && (
                        <div className={`w-8 h-0.5 ${getStatusColor(step, order.status)}`}></div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex space-x-2">
                  <Button
                    variant="secondary"
                    className="flex-1"
                    onClick={() => onTrackOrder(order.id)}
                    data-testid={`button-track-${order.id}`}
                  >
                    Track Order
                  </Button>
                  {order.status === 'placed' || order.status === 'packed' ? (
                    <Button
                      variant="destructive"
                      className="flex-1"
                      onClick={() => onCancelOrder(order.id)}
                      data-testid={`button-cancel-${order.id}`}
                    >
                      Cancel
                    </Button>
                  ) : null}
                </div>
              </div>
            ))}
          </TabsContent>
          
          <TabsContent value="seller" className="p-4">
            <div className="text-center py-8">
              <p className="text-muted-foreground" data-testid="text-no-seller-orders">
                No seller orders yet. Start creating products to see orders here.
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
