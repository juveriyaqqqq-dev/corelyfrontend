export interface UserRole {
  id: string;
  name: string;
  username: string;
  role: 'user' | 'creator' | 'brand';
  email: string;
  phone?: string;
  avatar?: string;
  bio?: string;
  isVerified: boolean;
}

export interface ProductType {
  id: string;
  name: string;
  description?: string;
  price: number;
  category: string;
  type: 'physical' | 'digital' | 'service';
  images: string[];
  stock?: number;
  deliveryZones: string[];
  creatorId: string;
  isActive: boolean;
}

export interface PostType {
  id: string;
  userId: string;
  caption?: string;
  images: string[];
  productIds: string[];
  likes: number;
  createdAt: Date;
  user?: UserRole;
  products?: ProductType[];
}

export interface CartItemType {
  id: string;
  userId: string;
  productId: string;
  quantity: number;
  product?: ProductType;
}

export interface OrderType {
  id: string;
  userId: string;
  creatorId: string;
  productId: string;
  quantity: number;
  totalAmount: number;
  status: 'pending' | 'accepted' | 'packed' | 'shipped' | 'delivered' | 'cancelled';
  shippingAddress: any;
  paymentMethod: string;
  paymentStatus: string;
  createdAt: Date;
  product?: ProductType;
  creator?: UserRole;
}

export interface AddressType {
  id: string;
  userId: string;
  name: string;
  phone: string;
  addressLine1: string;
  addressLine2?: string;
  city: string;
  state: string;
  pincode: string;
  isDefault: boolean;
}
