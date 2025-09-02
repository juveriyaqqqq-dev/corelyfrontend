import { X, Plus, Minus } from "lucide-react";
import { ProductType } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface ProductModalProps {
  product: ProductType | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (productId: string, quantity: number) => void;
  onBuyNow: (productId: string, quantity: number) => void;
}

export default function ProductModal({ 
  product, 
  isOpen, 
  onClose, 
  onAddToCart, 
  onBuyNow 
}: ProductModalProps) {
  const [selectedSize, setSelectedSize] = useState('M');
  const [quantity, setQuantity] = useState(1);

  if (!isOpen || !product) return null;

  const sizes = ['S', 'M', 'L', 'XL'];

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 animate-fade-in"
      onClick={onClose}
      data-testid="product-modal"
    >
      <div 
        className="absolute bottom-0 left-0 right-0 bg-background rounded-t-3xl max-h-[80vh] overflow-y-auto animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="font-semibold text-lg" data-testid="text-product-modal-title">
            {product.name}
          </h3>
          <Button
            variant="secondary"
            size="icon"
            className="rounded-full"
            onClick={onClose}
            data-testid="button-close-product-modal"
          >
            <X size={16} />
          </Button>
        </div>

        {/* Product Details */}
        <div className="p-4 space-y-4">
          {/* Creator Info */}
          <div className="flex items-center space-x-3">
            <img
              src="https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&w=40&h=40&fit=crop&crop=face"
              alt="Product creator"
              className="w-10 h-10 rounded-full object-cover"
              data-testid="img-creator-avatar-modal"
            />
            <div>
              <p className="font-semibold text-sm" data-testid="text-creator-name">
                fashionista
              </p>
              <p className="text-xs text-muted-foreground">Verified Creator</p>
            </div>
          </div>

          {/* Product Images */}
          <div className="space-y-3">
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full aspect-square object-cover rounded-lg"
              data-testid="img-product-main"
            />
            
            {/* Product thumbnails */}
            <div className="flex space-x-2 overflow-x-auto scrollbar-hide">
              {product.images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`${product.name} view ${index + 1}`}
                  className="w-16 h-16 rounded-lg object-cover border border-border flex-shrink-0"
                  data-testid={`img-product-thumb-${index}`}
                />
              ))}
            </div>
          </div>

          {/* Price and Availability */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <p className="text-2xl font-bold" data-testid="text-product-price">
                ₹{product.price.toLocaleString()}
              </p>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-green-600">Available in your area</span>
              </div>
            </div>
            <p className="text-sm text-muted-foreground" data-testid="text-product-description">
              {product.description}
            </p>
          </div>

          {/* Size Selection for Physical Products */}
          {product.type === 'physical' && (
            <div className="space-y-2">
              <p className="font-medium text-sm">Size</p>
              <div className="flex space-x-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border rounded-lg text-sm transition-colors ${
                      selectedSize === size
                        ? 'border-primary bg-primary text-primary-foreground'
                        : 'border-border hover:bg-accent'
                    }`}
                    data-testid={`button-size-${size}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          <div className="space-y-2">
            <p className="font-medium text-sm">Quantity</p>
            <div className="flex items-center space-x-3">
              <Button
                variant="secondary"
                size="icon"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                data-testid="button-decrease-quantity"
              >
                <Minus size={16} />
              </Button>
              <span className="font-medium text-lg w-8 text-center" data-testid="text-quantity">
                {quantity}
              </span>
              <Button
                variant="secondary"
                size="icon"
                onClick={() => setQuantity(quantity + 1)}
                data-testid="button-increase-quantity"
              >
                <Plus size={16} />
              </Button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-4">
            <Button
              variant="secondary"
              className="flex-1"
              onClick={() => onAddToCart(product.id, quantity)}
              data-testid="button-add-to-cart"
            >
              Add to Cart
            </Button>
            <Button
              className="flex-1"
              onClick={() => onBuyNow(product.id, quantity)}
              data-testid="button-buy-now"
            >
              Buy Now
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
