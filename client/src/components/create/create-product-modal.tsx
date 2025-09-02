import { X, Camera, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState, useRef } from "react";

interface CreateProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateProduct: (productData: any) => void;
  productType: 'physical' | 'digital' | 'service' | null;
}

export default function CreateProductModal({
  isOpen,
  onClose,
  onCreateProduct,
  productType
}: CreateProductModalProps) {
  const [productData, setProductData] = useState({
    name: '',
    price: '',
    category: '',
    description: '',
    stock: '',
    deliveryZone: 'Local City'
  });

  if (!isOpen || !productType) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateProduct({
      ...productData,
      type: productType,
      price: parseFloat(productData.price),
      stock: productType === 'physical' ? parseInt(productData.stock) : undefined
    });
    onClose();
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 z-50 animate-fade-in"
      onClick={onClose}
      data-testid="create-product-modal"
    >
      <div 
        className="absolute bottom-0 left-0 right-0 bg-background rounded-t-3xl max-h-[90vh] overflow-y-auto animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <h3 className="font-semibold text-lg" data-testid="text-create-product-title">
            Add New {productType} Product
          </h3>
          <Button
            variant="secondary"
            size="icon"
            className="rounded-full"
            onClick={onClose}
            data-testid="button-close-create-product"
          >
            <X size={16} />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          {/* Product Images */}
          <div className="space-y-2">
            <label className="font-medium text-sm">Product Images</label>
            <div className="grid grid-cols-3 gap-2">
              <div className="aspect-square border-2 border-dashed border-border rounded-lg flex items-center justify-center cursor-pointer hover:bg-accent transition-colors">
                <Camera size={24} className="text-muted-foreground" />
              </div>
              <div className="aspect-square bg-muted rounded-lg"></div>
              <div className="aspect-square bg-muted rounded-lg"></div>
            </div>
          </div>

          {/* Product Details */}
          <div className="space-y-4">
            <div>
              <label className="font-medium text-sm block mb-2">Product Name</label>
              <Input
                type="text"
                placeholder="Enter product name"
                value={productData.name}
                onChange={(e) => setProductData(prev => ({ ...prev, name: e.target.value }))}
                required
                data-testid="input-product-name"
              />
            </div>

            <div>
              <label className="font-medium text-sm block mb-2">Price (₹)</label>
              <Input
                type="number"
                placeholder="0"
                value={productData.price}
                onChange={(e) => setProductData(prev => ({ ...prev, price: e.target.value }))}
                required
                data-testid="input-product-price"
              />
            </div>

            <div>
              <label className="font-medium text-sm block mb-2">Category</label>
              <Select 
                value={productData.category} 
                onValueChange={(value) => setProductData(prev => ({ ...prev, category: value }))}
              >
                <SelectTrigger data-testid="select-product-category">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Fashion">Fashion</SelectItem>
                  <SelectItem value="Electronics">Electronics</SelectItem>
                  <SelectItem value="Digital Products">Digital Products</SelectItem>
                  <SelectItem value="Services">Services</SelectItem>
                  <SelectItem value="Home & Garden">Home & Garden</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="font-medium text-sm block mb-2">Description</label>
              <Textarea
                placeholder="Describe your product..."
                rows={3}
                value={productData.description}
                onChange={(e) => setProductData(prev => ({ ...prev, description: e.target.value }))}
                className="resize-none"
                data-testid="textarea-product-description"
              />
            </div>

            {/* Stock and Delivery (for physical products) */}
            {productType === 'physical' && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="font-medium text-sm block mb-2">Stock</label>
                  <Input
                    type="number"
                    placeholder="Available quantity"
                    value={productData.stock}
                    onChange={(e) => setProductData(prev => ({ ...prev, stock: e.target.value }))}
                    data-testid="input-product-stock"
                  />
                </div>
                <div>
                  <label className="font-medium text-sm block mb-2">Delivery Zone</label>
                  <Select 
                    value={productData.deliveryZone} 
                    onValueChange={(value) => setProductData(prev => ({ ...prev, deliveryZone: value }))}
                  >
                    <SelectTrigger data-testid="select-delivery-zone">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Local City">Local City</SelectItem>
                      <SelectItem value="State Wide">State Wide</SelectItem>
                      <SelectItem value="Pan India">Pan India</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <Button 
            type="submit" 
            className="w-full py-3 font-semibold"
            data-testid="button-create-product"
          >
            Create Product
          </Button>
        </form>
      </div>
    </div>
  );
}
