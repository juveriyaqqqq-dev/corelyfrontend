import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import MobileLayout from "@/components/layout/mobile-layout";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { 
  Settings, 
  Grid3x3, 
  Play, 
  Bookmark,
  MoreHorizontal,
  UserPlus,
  LogOut,
  User,
  Shield
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Profile() {
  const [location, navigate] = useLocation();
  const { user, logout } = useAuth();
  const { toast } = useToast();
  const [currentView, setCurrentView] = useState('profile');

  const handleViewChange = (view: string) => {
    setCurrentView(view);
    switch (view) {
      case 'home':
        navigate('/');
        break;
      case 'explore':
        navigate('/explore');
        break;
      case 'create':
        navigate('/create');
        break;
      case 'orders':
        navigate('/orders');
        break;
      case 'profile':
        navigate('/profile');
        break;
      default:
        setCurrentView('profile');
    }
  };

  const handleEditProfile = () => {
    toast({
      title: "Edit Profile",
      description: "Opening profile editor...",
    });
  };

  const handleFollow = () => {
    toast({
      title: "Follow",
      description: "Following user...",
    });
  };

  const handleLogout = () => {
    logout();
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out",
    });
    navigate('/auth', { replace: true });
  };

  // Mock user profile data
  const profileData = {
    id: user?.id || '1',
    username: user?.name || 'johndoe',
    displayName: 'John Doe',
    bio: '✨ Creator | Tech Enthusiast | Mumbai 📍\n🎯 Building amazing products\n💼 Entrepreneur | Content Creator\n🌟 Spreading positivity every day',
    profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    followers: '2,854',
    following: '1,291',
    posts: '142',
    isOwnProfile: true,
    isFollowing: false,
    isVerified: true,
  };

  // Mock posts data
  const mockPosts = [
    {
      id: '1',
      image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300&h=300&fit=crop',
      likes: 1247,
      comments: 89,
    },
    {
      id: '2',
      image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=300&fit=crop',
      likes: 892,
      comments: 156,
    },
    {
      id: '3',
      image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcf33e?w=300&h=300&fit=crop',
      likes: 654,
      comments: 72,
    },
    {
      id: '4',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=300&fit=crop',
      likes: 1023,
      comments: 203,
    },
    {
      id: '5',
      image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&h=300&fit=crop',
      likes: 789,
      comments: 134,
    },
    {
      id: '6',
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=300&h=300&fit=crop',
      likes: 2156,
      comments: 345,
    },
  ];

  // Mock reels data
  const mockReels = [
    {
      id: '1',
      thumbnail: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=300&h=300&fit=crop',
      views: '12.5K',
    },
    {
      id: '2',
      thumbnail: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=300&fit=crop',
      views: '8.9K',
    },
    {
      id: '3',
      thumbnail: 'https://images.unsplash.com/photo-1514228742587-6b1558fcf33e?w=300&h=300&fit=crop',
      views: '5.2K',
    },
  ];

  // Mock tagged posts data
  const mockTaggedPosts = [
    {
      id: '1',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300&h=300&fit=crop',
      likes: 1547,
      comments: 231,
    },
    {
      id: '2',
      image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&h=300&fit=crop',
      likes: 987,
      comments: 167,
    },
  ];

  return (
    <MobileLayout 
      currentView={currentView} 
      onViewChange={handleViewChange}
      cartItemCount={0}
    >
      <div className="min-h-screen bg-background">
        {/* Profile Header */}
        <div className="px-4 py-4">
          {/* Profile Section */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <img
                  src={profileData.profileImage}
                  alt={profileData.displayName}
                  className="w-20 h-20 rounded-full object-cover border-2 border-gray-200"
                  data-testid="img-profile-picture"
                />
                {profileData.isVerified && (
                  <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-xs">✓</span>
                  </div>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <h1 className="text-xl font-semibold" data-testid="text-username">
                    {profileData.username}
                  </h1>
                  <MoreHorizontal size={16} className="text-muted-foreground" />
                </div>
                <p className="text-sm text-muted-foreground" data-testid="text-display-name">
                  {profileData.displayName}
                </p>
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="text-muted-foreground hover:text-foreground" 
                  data-testid="button-settings"
                  aria-label="Open settings"
                >
                  <Settings size={24} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem 
                  className="cursor-pointer"
                  data-testid="menu-edit-profile"
                  onClick={handleEditProfile}
                >
                  <User size={16} className="mr-2" />
                  Edit Profile
                </DropdownMenuItem>
                <DropdownMenuItem 
                  className="cursor-pointer"
                  data-testid="menu-account-settings"
                >
                  <Shield size={16} className="mr-2" />
                  Account Settings
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  className="cursor-pointer text-red-600 focus:text-red-600 focus:bg-red-50"
                  data-testid="menu-logout"
                  onClick={handleLogout}
                >
                  <LogOut size={16} className="mr-2" />
                  Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Stats */}
          <div className="flex justify-around mb-4">
            <div className="text-center">
              <p className="text-xl font-semibold" data-testid="text-posts-count">{profileData.posts}</p>
              <p className="text-sm text-muted-foreground">Posts</p>
            </div>
            <div className="text-center cursor-pointer" data-testid="button-followers">
              <p className="text-xl font-semibold" data-testid="text-followers-count">{profileData.followers}</p>
              <p className="text-sm text-muted-foreground">Followers</p>
            </div>
            <div className="text-center cursor-pointer" data-testid="button-following">
              <p className="text-xl font-semibold" data-testid="text-following-count">{profileData.following}</p>
              <p className="text-sm text-muted-foreground">Following</p>
            </div>
          </div>

          {/* Bio */}
          <div className="mb-4">
            <p className="text-sm whitespace-pre-line" data-testid="text-bio">
              {profileData.bio}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-2 mb-6">
            {profileData.isOwnProfile ? (
              <>
                <Button 
                  variant="outline" 
                  className="flex-1" 
                  onClick={handleEditProfile}
                  data-testid="button-edit-profile"
                >
                  Edit Profile
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1"
                  data-testid="button-share-profile"
                >
                  Share Profile
                </Button>
              </>
            ) : (
              <>
                <Button 
                  className="flex-1 bg-blue-500 hover:bg-blue-600" 
                  onClick={handleFollow}
                  data-testid="button-follow"
                >
                  <UserPlus size={16} className="mr-2" />
                  {profileData.isFollowing ? 'Following' : 'Follow'}
                </Button>
                <Button 
                  variant="outline" 
                  className="px-4"
                  data-testid="button-message"
                >
                  Message
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="posts" className="w-full">
          <TabsList className="w-full grid grid-cols-3 rounded-none border-b bg-transparent h-12">
            <TabsTrigger 
              value="posts" 
              className="data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none bg-transparent"
              data-testid="tab-posts"
            >
              <Grid3x3 size={20} />
            </TabsTrigger>
            <TabsTrigger 
              value="reels" 
              className="data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none bg-transparent"
              data-testid="tab-reels"
            >
              <Play size={20} />
            </TabsTrigger>
            <TabsTrigger 
              value="tagged" 
              className="data-[state=active]:border-b-2 data-[state=active]:border-foreground rounded-none bg-transparent"
              data-testid="tab-tagged"
            >
              <Bookmark size={20} />
            </TabsTrigger>
          </TabsList>

          {/* Posts Grid */}
          <TabsContent value="posts" className="mt-0">
            {mockPosts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <Grid3x3 size={48} className="text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No Posts Yet</h3>
                <p className="text-muted-foreground">When you share photos, they'll appear on your profile.</p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-1">
                {mockPosts.map((post) => (
                  <div 
                    key={post.id}
                    className="aspect-square relative cursor-pointer group"
                    data-testid={`card-post-${post.id}`}
                  >
                    <img
                      src={post.image}
                      alt={`Post ${post.id}`}
                      className="w-full h-full object-cover"
                      data-testid={`img-post-${post.id}`}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="text-white text-sm font-medium flex items-center space-x-4">
                        <span>❤️ {post.likes}</span>
                        <span>💬 {post.comments}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Reels Grid */}
          <TabsContent value="reels" className="mt-0">
            {mockReels.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <Play size={48} className="text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No Reels Yet</h3>
                <p className="text-muted-foreground">Create your first reel to get started.</p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-1">
                {mockReels.map((reel) => (
                  <div 
                    key={reel.id}
                    className="aspect-square relative cursor-pointer group"
                    data-testid={`card-reel-${reel.id}`}
                  >
                    <img
                      src={reel.thumbnail}
                      alt={`Reel ${reel.id}`}
                      className="w-full h-full object-cover"
                      data-testid={`img-reel-${reel.id}`}
                    />
                    <div className="absolute top-2 right-2">
                      <Play size={16} className="text-white fill-white" />
                    </div>
                    <div className="absolute bottom-2 left-2 text-white text-xs font-medium">
                      {reel.views}
                    </div>
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200"></div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          {/* Tagged Posts Grid */}
          <TabsContent value="tagged" className="mt-0">
            {mockTaggedPosts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <Bookmark size={48} className="text-muted-foreground mb-4" />
                <h3 className="text-lg font-medium mb-2">No Tagged Posts</h3>
                <p className="text-muted-foreground">When people tag you in photos, they'll appear here.</p>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-1">
                {mockTaggedPosts.map((post) => (
                  <div 
                    key={post.id}
                    className="aspect-square relative cursor-pointer group"
                    data-testid={`card-tagged-${post.id}`}
                  >
                    <img
                      src={post.image}
                      alt={`Tagged Post ${post.id}`}
                      className="w-full h-full object-cover"
                      data-testid={`img-tagged-${post.id}`}
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="text-white text-sm font-medium flex items-center space-x-4">
                        <span>❤️ {post.likes}</span>
                        <span>💬 {post.comments}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </MobileLayout>
  );
}