import { Heart, MessageCircle, Send, Bookmark, ShoppingBag } from "lucide-react";
import { PostType } from "@/lib/types";
import { Button } from "@/components/ui/button";

interface PostCardProps {
  post: PostType;
  onLike: (postId: string) => void;
  onViewProducts: (productIds: string[]) => void;
}

export default function PostCard({ post, onLike, onViewProducts }: PostCardProps) {
  const mockPost = {
    user: {
      username: 'fashionista',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&w=40&h=40&fit=crop&crop=face',
      location: 'Mumbai, India'
    },
    image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&w=400&h=400&fit=crop',
    caption: 'Perfect outfit for Mumbai weather! Loving this comfortable yet stylish look ✨ #OOTD #MumbaiStyle',
    likes: 1247,
    productCount: 3,
    totalPrice: 2999
  };

  return (
    <article className="bg-card border-b border-border" data-testid={`post-${post.id}`}>
      {/* Post Header */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center space-x-3">
          <img
            src={mockPost.user.avatar}
            alt="Creator profile"
            className="w-10 h-10 rounded-full object-cover"
            data-testid="img-creator-avatar"
          />
          <div>
            <p className="font-semibold text-sm" data-testid="text-creator-username">
              {mockPost.user.username}
            </p>
            <p className="text-xs text-muted-foreground" data-testid="text-creator-location">
              {mockPost.user.location}
            </p>
          </div>
        </div>
        <i className="fas fa-ellipsis-h text-foreground cursor-pointer" data-testid="button-post-menu"></i>
      </div>

      {/* Post Image with Product Tags */}
      <div className="relative">
        <img
          src={mockPost.image}
          alt="Post content"
          className="w-full aspect-square object-cover"
          data-testid="img-post-content"
        />
        
        {/* Product Count Overlay */}
        <div className="absolute top-4 right-4 bg-black bg-opacity-60 text-white px-2 py-1 rounded-full text-xs">
          <ShoppingBag size={12} className="inline mr-1" />
          <span data-testid="text-product-count">{mockPost.productCount} products</span>
        </div>
        
        {/* Clickable product dots */}
        <div className="absolute top-20 left-16 w-6 h-6 bg-white rounded-full border-2 border-primary flex items-center justify-center cursor-pointer">
          <div className="w-2 h-2 bg-primary rounded-full"></div>
        </div>
        <div className="absolute bottom-32 right-20 w-6 h-6 bg-white rounded-full border-2 border-primary flex items-center justify-center cursor-pointer">
          <div className="w-2 h-2 bg-primary rounded-full"></div>
        </div>
      </div>

      {/* Post Actions */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-4">
            <button onClick={() => onLike(post.id)} data-testid="button-like">
              <Heart size={24} className="text-foreground hover:text-red-500" />
            </button>
            <button data-testid="button-comment">
              <MessageCircle size={24} className="text-foreground" />
            </button>
            <button data-testid="button-share">
              <Send size={24} className="text-foreground" />
            </button>
          </div>
          <button data-testid="button-bookmark">
            <Bookmark size={24} className="text-foreground" />
          </button>
        </div>

        {/* Likes and Caption */}
        <p className="font-semibold text-sm mb-2" data-testid="text-likes-count">
          {mockPost.likes.toLocaleString()} likes
        </p>
        <p className="text-sm">
          <span className="font-semibold" data-testid="text-post-username">
            {mockPost.user.username}
          </span>{' '}
          <span data-testid="text-post-caption">{mockPost.caption}</span>
        </p>
        
        {/* View Products Button */}
        <Button
          className="w-full mt-3"
          onClick={() => onViewProducts(post.productIds || [])}
          data-testid="button-view-products"
        >
          <ShoppingBag size={16} className="mr-2" />
          View Products (₹{mockPost.totalPrice.toLocaleString()})
        </Button>
      </div>
    </article>
  );
}
