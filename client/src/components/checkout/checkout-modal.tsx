import { X, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AddressType } from "@/lib/types";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPlaceOrder: () => void;
  total: number;
  userAddress?: AddressType;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  onPlaceOrder,
  total,
  userAddress
}: CheckoutModalProps) {
  if (!isOpen) return null;

  const mockAddress = {
    name: 'John Doe',
    full: '123 MG Road, Sector 15, Gurgaon, Haryana 122001'
  };

  const mockCartItem = {
    name: 'Summer Dress (M)',
    creator: 'fashionista',
    price: 1999,
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&w=60&h=60&fit=crop'
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 animate-fade-in"
      onClick={onClose}
      data-testid="checkout-modal"
    >
      <div 
        className="absolute bottom-0 left-0 right-0 bg-background rounded-t-3xl max-h-[90vh] overflow-y-auto animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Checkout Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="font-semibold text-lg" data-testid="text-checkout-title">Checkout</h3>
          <Button
            variant="secondary"
            size="icon"
            className="rounded-full"
            onClick={onClose}
            data-testid="button-close-checkout"
          >
            <X size={16} />
          </Button>
        </div>

        <div className="p-4 space-y-6">
          {/* Order Summary */}
          <div className="space-y-3">
            <h4 className="font-medium">Order Summary</h4>
            <div className="flex items-center space-x-3 p-3 bg-muted rounded-lg">
              <img
                src={mockCartItem.image}
                alt="Cart item"
                className="w-12 h-12 rounded-lg object-cover"
                data-testid="img-checkout-item"
              />
              <div className="flex-1">
                <p className="font-medium text-sm" data-testid="text-checkout-item-name">
                  {mockCartItem.name}
                </p>
                <p className="text-xs text-muted-foreground" data-testid="text-checkout-item-creator">
                  by {mockCartItem.creator}
                </p>
              </div>
              <p className="font-semibold" data-testid="text-checkout-item-price">
                ₹{mockCartItem.price.toLocaleString()}
              </p>
            </div>
            
            <div className="border-t border-border pt-3">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Total</span>
                <span className="font-bold text-lg" data-testid="text-checkout-total">
                  ₹{total.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Delivery Address */}
          <div className="space-y-3">
            <h4 className="font-medium">Delivery Address</h4>
            <div className="bg-muted rounded-lg p-3">
              <p className="font-medium text-sm" data-testid="text-address-name">
                {mockAddress.name}
              </p>
              <p className="text-sm text-muted-foreground" data-testid="text-address-full">
                {mockAddress.full}
              </p>
              <button 
                className="text-primary text-sm mt-2" 
                data-testid="button-change-address"
              >
                Change Address
              </button>
            </div>
          </div>

          {/* Payment Method */}
          <div className="space-y-3">
            <h4 className="font-medium">Payment Method</h4>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 border border-primary bg-primary bg-opacity-5 rounded-lg">
                <div className="flex items-center space-x-3">
                  <i className="fab fa-google-pay text-xl text-primary"></i>
                  <span className="text-sm">UPI Payment</span>
                </div>
                <CheckCircle size={20} className="text-primary" />
              </div>
              <div className="flex items-center justify-between p-3 border border-border rounded-lg cursor-pointer hover:bg-accent">
                <div className="flex items-center space-x-3">
                  <i className="fas fa-credit-card text-xl text-muted-foreground"></i>
                  <span className="text-sm">Card Payment</span>
                </div>
              </div>
            </div>
          </div>

          {/* Place Order Button */}
          <Button
            className="w-full py-4 text-lg font-semibold"
            onClick={onPlaceOrder}
            data-testid="button-place-order"
          >
            Place Order - ₹{total.toLocaleString()}
          </Button>
        </div>
      </div>
    </div>
  );
}
