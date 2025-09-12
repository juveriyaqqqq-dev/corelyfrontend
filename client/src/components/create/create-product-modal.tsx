import { X, Camera, Upload, Trash2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { useState, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/lib/auth";

interface CreateProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  productType: 'physical' | 'digital' | 'service' | null;
}

export default function CreateProductModal({
  isOpen,
  onClose,
  productType
}: CreateProductModalProps) {
  // Early return before any hooks are called to avoid hooks order issues
  if (!isOpen || !productType) return null;

  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [productData, setProductData] = useState({
    name: '',
    price: '',
    category: '',
    description: '',
    stock: '',
    deliveryZones: ['Local City']
  });
  
  const [selectedImages, setSelectedImages] = useState<File[]>([]);
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const uploadImageMutation = useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append('image', file);
      
      const backendUrl = import.meta.env.VITE_API_BASE_URL || "https://4f08b322-ff3e-4c61-8851-93c3e395f85c-00-1bd239erw6w9y.worf.replit.dev";
      const response = await fetch(`${backendUrl}/api/upload`, {
        method: 'POST',
        body: formData,
        mode: 'cors',
      });
      
      if (!response.ok) {
        throw new Error('Upload failed');
      }
      
      return await response.json();
    },
  });

  const createProductMutation = useMutation({
    mutationFn: async (productData: any) => {
      return await apiRequest('POST', '/api/products', productData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
      queryClient.invalidateQueries({ queryKey: ['/api/products/creator', user?.id] });
      toast({
        title: "Success!",
        description: `${productType} product created successfully`,
      });
      onClose();
      resetForm();
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to create product. Please try again.",
        variant: "destructive",
      });
    },
  });

  const resetForm = () => {
    setProductData({
      name: '',
      price: '',
      category: '',
      description: '',
      stock: '',
      deliveryZones: ['Local City']
    });
    setSelectedImages([]);
    setImageUrls([]);
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (selectedImages.length + files.length > 5) {
      toast({
        title: "Too many images",
        description: "You can upload maximum 5 images per product",
        variant: "destructive",
      });
      return;
    }
    setSelectedImages(prev => [...prev, ...files]);
  };

  const handleImageRemove = (index: number) => {
    setSelectedImages(prev => prev.filter((_, i) => i !== index));
    setImageUrls(prev => prev.filter((_, i) => i !== index));
  };

  const uploadImages = async (): Promise<string[]> => {
    if (selectedImages.length === 0) return [];
    
    setIsUploading(true);
    try {
      const uploadPromises = selectedImages.map(file => 
        uploadImageMutation.mutateAsync(file)
      );
      
      const results = await Promise.all(uploadPromises);
      const urls = results.map((result: any) => result.url);
      setImageUrls(urls);
      return urls;
    } catch (error) {
      toast({
        title: "Upload Error",
        description: "Failed to upload images. Please try again.",
        variant: "destructive",
      });
      return [];
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;
    
    if (!productData.name || !productData.price || !productData.category) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }
    
    // Upload images first
    const uploadedImageUrls = await uploadImages();
    
    const product = {
      creatorId: user.id,
      name: productData.name,
      description: productData.description || undefined,
      price: parseFloat(productData.price),
      category: productData.category,
      type: productType,
      stock: productType === 'physical' ? parseInt(productData.stock) || undefined : undefined,
      deliveryZones: productData.deliveryZones,
      images: uploadedImageUrls,
    };
    
    createProductMutation.mutate(product);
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
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageSelect}
              className="hidden"
            />
            <div className="grid grid-cols-3 gap-2">
              {selectedImages.map((file, index) => (
                <div key={index} className="aspect-square relative rounded-lg overflow-hidden bg-muted">
                  <img
                    src={URL.createObjectURL(file)}
                    alt={`Product ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => handleImageRemove(index)}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                  >
                    <Trash2 size={12} />
                  </button>
                  {isUploading && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                      <Loader2 size={16} className="animate-spin text-white" />
                    </div>
                  )}
                </div>
              ))}
              {selectedImages.length < 5 && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="aspect-square border-2 border-dashed border-border rounded-lg flex items-center justify-center cursor-pointer hover:bg-accent transition-colors"
                  data-testid="button-add-image"
                >
                  <div className="text-center">
                    <Upload size={20} className="text-muted-foreground mx-auto mb-1" />
                    <span className="text-xs text-muted-foreground">Add Image</span>
                  </div>
                </button>
              )}
            </div>
            {selectedImages.length > 0 && (
              <p className="text-xs text-muted-foreground">
                {selectedImages.length}/5 images selected
              </p>
            )}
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
                    value={productData.deliveryZones[0]} 
                    onValueChange={(value) => setProductData(prev => ({ ...prev, deliveryZones: [value] }))}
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
            disabled={createProductMutation.isPending || isUploading}
            data-testid="button-create-product"
          >
            {createProductMutation.isPending ? (
              <>
                <Loader2 size={16} className="animate-spin mr-2" />
                Creating Product...
              </>
            ) : isUploading ? (
              <>
                <Loader2 size={16} className="animate-spin mr-2" />
                Uploading Images...
              </>
            ) : (
              'Create Product'
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
