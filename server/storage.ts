import { 
  type User, type InsertUser,
  type Address, type InsertAddress,
  type Product, type InsertProduct,
  type Post, type InsertPost,
  type Order, type InsertOrder,
  type CartItem, type InsertCartItem,
  users, addresses, products, posts, orders, cartItems
} from "@shared/schema";
import { randomUUID } from "crypto";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { eq } from "drizzle-orm";

// Database connection
const client = postgres(process.env.DATABASE_URL!);
const db = drizzle(client);

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, user: Partial<User>): Promise<User | undefined>;

  // Addresses
  getAddressesByUserId(userId: string): Promise<Address[]>;
  createAddress(address: InsertAddress): Promise<Address>;
  updateAddress(id: string, address: Partial<Address>): Promise<Address | undefined>;
  deleteAddress(id: string): Promise<boolean>;

  // Products
  getProducts(): Promise<Product[]>;
  getProductsByCreator(creatorId: string): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<Product>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;

  // Posts
  getPosts(): Promise<Post[]>;
  getPostsByUser(userId: string): Promise<Post[]>;
  createPost(post: InsertPost): Promise<Post>;
  updatePost(id: string, post: Partial<Post>): Promise<Post | undefined>;

  // Orders
  getOrdersByUser(userId: string): Promise<Order[]>;
  getOrdersByCreator(creatorId: string): Promise<Order[]>;
  getOrder(id: string): Promise<Order | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrder(id: string, order: Partial<Order>): Promise<Order | undefined>;

  // Cart
  getCartByUser(userId: string): Promise<CartItem[]>;
  addToCart(item: InsertCartItem): Promise<CartItem>;
  updateCartItem(id: string, quantity: number): Promise<CartItem | undefined>;
  removeFromCart(id: string): Promise<boolean>;
  clearCart(userId: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {

  // Users
  async getUser(id: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.id, id)).limit(1);
    return result[0];
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.email, email)).limit(1);
    return result[0];
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const result = await db.select().from(users).where(eq(users.username, username)).limit(1);
    return result[0];
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const result = await db.insert(users).values({
      ...insertUser,
      role: insertUser.role || 'user',
      deliveryZones: insertUser.deliveryZones || []
    }).returning();
    return result[0];
  }

  async updateUser(id: string, userUpdate: Partial<User>): Promise<User | undefined> {
    const result = await db.update(users).set(userUpdate).where(eq(users.id, id)).returning();
    return result[0];
  }

  // Addresses
  async getAddressesByUserId(userId: string): Promise<Address[]> {
    return await db.select().from(addresses).where(eq(addresses.userId, userId));
  }

  async createAddress(insertAddress: InsertAddress): Promise<Address> {
    const result = await db.insert(addresses).values({
      ...insertAddress,
      addressLine2: insertAddress.addressLine2 || null,
      isDefault: insertAddress.isDefault || false
    }).returning();
    return result[0];
  }

  async updateAddress(id: string, addressUpdate: Partial<Address>): Promise<Address | undefined> {
    const result = await db.update(addresses).set(addressUpdate).where(eq(addresses.id, id)).returning();
    return result[0];
  }

  async deleteAddress(id: string): Promise<boolean> {
    try {
      await db.delete(addresses).where(eq(addresses.id, id));
      return true;
    } catch {
      return false;
    }
  }

  // Products
  async getProducts(): Promise<Product[]> {
    return await db.select().from(products).where(eq(products.isActive, true));
  }

  async getProductsByCreator(creatorId: string): Promise<Product[]> {
    return await db.select().from(products)
      .where(eq(products.creatorId, creatorId) && eq(products.isActive, true));
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const result = await db.select().from(products).where(eq(products.id, id)).limit(1);
    return result[0];
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const result = await db.insert(products).values({
      ...insertProduct,
      description: insertProduct.description || null,
      stock: insertProduct.stock || null,
      deliveryZones: insertProduct.deliveryZones || [],
      images: insertProduct.images || []
    }).returning();
    return result[0];
  }

  async updateProduct(id: string, productUpdate: Partial<Product>): Promise<Product | undefined> {
    const result = await db.update(products).set(productUpdate).where(eq(products.id, id)).returning();
    return result[0];
  }

  async deleteProduct(id: string): Promise<boolean> {
    const result = await db.update(products).set({ isActive: false }).where(eq(products.id, id)).returning();
    return result.length > 0;
  }

  // Posts
  async getPosts(): Promise<Post[]> {
    return await db.select().from(posts).orderBy(posts.createdAt);
  }

  async getPostsByUser(userId: string): Promise<Post[]> {
    return await db.select().from(posts)
      .where(eq(posts.userId, userId))
      .orderBy(posts.createdAt);
  }

  async createPost(insertPost: InsertPost): Promise<Post> {
    const result = await db.insert(posts).values({
      ...insertPost,
      caption: insertPost.caption || null,
      images: insertPost.images || [],
      productIds: insertPost.productIds || []
    }).returning();
    return result[0];
  }

  async updatePost(id: string, postUpdate: Partial<Post>): Promise<Post | undefined> {
    const result = await db.update(posts).set(postUpdate).where(eq(posts.id, id)).returning();
    return result[0];
  }

  // Orders
  async getOrdersByUser(userId: string): Promise<Order[]> {
    return await db.select().from(orders)
      .where(eq(orders.userId, userId))
      .orderBy(orders.createdAt);
  }

  async getOrdersByCreator(creatorId: string): Promise<Order[]> {
    return await db.select().from(orders)
      .where(eq(orders.creatorId, creatorId))
      .orderBy(orders.createdAt);
  }

  async getOrder(id: string): Promise<Order | undefined> {
    const result = await db.select().from(orders).where(eq(orders.id, id)).limit(1);
    return result[0];
  }

  async createOrder(insertOrder: InsertOrder): Promise<Order> {
    const result = await db.insert(orders).values({
      ...insertOrder,
      status: insertOrder.status || 'pending',
      quantity: insertOrder.quantity || 1,
      paymentStatus: insertOrder.paymentStatus || 'pending'
    }).returning();
    return result[0];
  }

  async updateOrder(id: string, orderUpdate: Partial<Order>): Promise<Order | undefined> {
    const result = await db.update(orders).set(orderUpdate).where(eq(orders.id, id)).returning();
    return result[0];
  }

  // Cart
  async getCartByUser(userId: string): Promise<CartItem[]> {
    return await db.select().from(cartItems).where(eq(cartItems.userId, userId));
  }

  async addToCart(insertCartItem: InsertCartItem): Promise<CartItem> {
    // Check if item already exists in cart
    const existingItem = await db.select().from(cartItems)
      .where(eq(cartItems.userId, insertCartItem.userId) && eq(cartItems.productId, insertCartItem.productId))
      .limit(1);
    
    if (existingItem.length > 0) {
      const item = existingItem[0];
      const result = await db.update(cartItems)
        .set({ quantity: (item.quantity || 0) + (insertCartItem.quantity || 1) })
        .where(eq(cartItems.id, item.id))
        .returning();
      return result[0];
    }

    const result = await db.insert(cartItems).values({
      ...insertCartItem,
      quantity: insertCartItem.quantity || 1
    }).returning();
    return result[0];
  }

  async updateCartItem(id: string, quantity: number): Promise<CartItem | undefined> {
    const result = await db.update(cartItems).set({ quantity }).where(eq(cartItems.id, id)).returning();
    return result[0];
  }

  async removeFromCart(id: string): Promise<boolean> {
    try {
      await db.delete(cartItems).where(eq(cartItems.id, id));
      return true;
    } catch {
      return false;
    }
  }

  async clearCart(userId: string): Promise<boolean> {
    try {
      await db.delete(cartItems).where(eq(cartItems.userId, userId));
      return true;
    } catch {
      return false;
    }
  }
}

export const storage = new DatabaseStorage();
