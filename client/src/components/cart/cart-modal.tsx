import { X, Plus, Minus } from "lucide-react";
import { CartItemType } from "@/lib/types";
import { Button } from "@/components/ui/button";

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItemType[];
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onCheckout: () => void;
}

export default function CartModal({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}: CartModalProps) {
  if (!isOpen) return null;

  // Mock cart item with product details
  const mockCartItems = [
    {
      id: '1',
      quantity: 1,
      product: {
        id: '1',
        name: 'Summer Dress',
        price: 1999,
        images: ['https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&w=80&h=80&fit=crop'],
        details: 'Size M, Blue'
      }
    }
  ];

  const total = mockCartItems.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 animate-fade-in"
      onClick={onClose}
      data-testid="cart-modal"
    >
      <div 
        className="absolute bottom-0 left-0 right-0 bg-background rounded-t-3xl max-h-[80vh] overflow-y-auto animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="font-semibold text-lg" data-testid="text-cart-title">Shopping Cart</h3>
          <Button
            variant="secondary"
            size="icon"
            className="rounded-full"
            onClick={onClose}
            data-testid="button-close-cart"
          >
            <X size={16} />
          </Button>
        </div>

        <div className="p-4 space-y-4">
          {mockCartItems.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-muted-foreground" data-testid="text-empty-cart">Your cart is empty</p>
            </div>
          ) : (
            <>
              {mockCartItems.map((item) => (
                <div 
                  key={item.id} 
                  className="flex items-center space-x-3 p-3 border border-border rounded-lg"
                  data-testid={`cart-item-${item.id}`}
                >
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-16 h-16 rounded-lg object-cover"
                    data-testid={`img-cart-item-${item.id}`}
                  />
                  <div className="flex-1">
                    <p className="font-medium text-sm" data-testid={`text-cart-item-name-${item.id}`}>
                      {item.product.name}
                    </p>
                    <p className="text-xs text-muted-foreground" data-testid={`text-cart-item-details-${item.id}`}>
                      {item.product.details}
                    </p>
                    <p className="font-semibold text-sm" data-testid={`text-cart-item-price-${item.id}`}>
                      ₹{item.product.price.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="secondary"
                      size="icon"
                      className="w-8 h-8 rounded-full"
                      onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                      data-testid={`button-decrease-${item.id}`}
                    >
                      <Minus size={12} />
                    </Button>
                    <span className="font-medium" data-testid={`text-quantity-${item.id}`}>
                      {item.quantity}
                    </span>
                    <Button
                      variant="secondary"
                      size="icon"
                      className="w-8 h-8 rounded-full"
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      data-testid={`button-increase-${item.id}`}
                    >
                      <Plus size={12} />
                    </Button>
                  </div>
                </div>
              ))}

              <div className="border-t border-border pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-semibold text-lg">Total</span>
                  <span className="font-bold text-xl" data-testid="text-cart-total">
                    ₹{total.toLocaleString()}
                  </span>
                </div>
                <Button
                  className="w-full"
                  onClick={onCheckout}
                  data-testid="button-proceed-checkout"
                >
                  Proceed to Checkout
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
