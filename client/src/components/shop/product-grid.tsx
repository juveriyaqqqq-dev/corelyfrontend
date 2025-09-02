import { useQuery } from "@tanstack/react-query";
import { ProductType } from "@/lib/types";
import { Download, Calendar } from "lucide-react";

interface ProductGridProps {
  onProductClick: (product: ProductType) => void;
  selectedCategory?: string;
}

export default function ProductGrid({ onProductClick, selectedCategory = "All" }: ProductGridProps) {
  const { data: apiProducts = [] } = useQuery({
    queryKey: ['/api/products'],
  });

  // Mock products data for fallback
  const mockProducts: ProductType[] = [
    {
      id: '1',
      name: 'Summer Dress',
      price: 1999,
      category: 'Fashion',
      type: 'physical',
      images: ['https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&w=300&h=300&fit=crop'],
      stock: 10,
      deliveryZones: ['Mumbai', 'Delhi'],
      creatorId: '2',
      isActive: true,
      description: 'Beautiful summer dress perfect for casual outings'
    },
    {
      id: '2',
      name: 'Wireless Headphones',
      price: 4999,
      category: 'Tech',
      type: 'physical',
      images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&w=300&h=300&fit=crop'],
      stock: 5,
      deliveryZones: ['Bangalore', 'Chennai'],
      creatorId: '3',
      isActive: true,
      description: 'Premium wireless headphones with noise cancellation'
    },
    {
      id: '3',
      name: 'Design Course',
      price: 999,
      category: 'Digital',
      type: 'digital',
      images: ['https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&w=300&h=300&fit=crop'],
      deliveryZones: [],
      creatorId: '3',
      isActive: true,
      description: 'Complete design course with practical exercises'
    },
    {
      id: '4',
      name: 'Photo Session',
      price: 5000,
      category: 'Services',
      type: 'service',
      images: ['https://images.unsplash.com/photo-1502920917128-1aa500764cbd?ixlib=rb-4.0.3&w=300&h=300&fit=crop'],
      deliveryZones: ['Delhi'],
      creatorId: '4',
      isActive: true,
      description: 'Professional photography session for special occasions'
    },
  ];

  // Use real API data if available, otherwise fallback to mock data
  const products = apiProducts.length > 0 ? apiProducts : mockProducts;
  
  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(product => product.category === selectedCategory);

  return (
    <div className="grid grid-cols-2 gap-1 p-1">
      {filteredProducts.map((product) => (
        <div
          key={product.id}
          className="relative group cursor-pointer"
          onClick={() => onProductClick(product)}
          data-testid={`product-card-${product.id}`}
        >
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full aspect-square object-cover"
          />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-200"></div>
          
          {/* Product Type Badge */}
          {product.type === 'digital' && (
            <div className="absolute top-2 right-2 bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs">
              <Download size={12} />
            </div>
          )}
          {product.type === 'service' && (
            <div className="absolute top-2 right-2 bg-accent text-accent-foreground px-2 py-1 rounded-full text-xs">
              <Calendar size={12} />
            </div>
          )}
          
          <div className="absolute bottom-2 left-2 right-2">
            <div className="bg-white bg-opacity-90 rounded-lg p-2">
              <p className="text-xs font-semibold text-gray-800 truncate" data-testid={`text-product-name-${product.id}`}>
                {product.name}
              </p>
              <p className="text-xs text-gray-600" data-testid={`text-product-price-${product.id}`}>
                ₹{product.price.toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
