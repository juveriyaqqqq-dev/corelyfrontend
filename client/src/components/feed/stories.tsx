import { useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { UserRole } from "@/lib/types";

export default function Stories() {
  const { data: allUsers = [] } = useQuery({
    queryKey: ['/api/users'],
  });

  // Filter for creators and verified users, plus add "Your Story" at the beginning
  const creators: UserRole[] = [
    {
      id: 'your-story',
      name: 'Your Story',
      username: 'you',
      email: 'you@example.com',
      role: 'user',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&w=64&h=64&fit=crop&crop=face',
      isVerified: false,
    },
    ...allUsers.filter((user: UserRole) => 
      user.role === 'creator' && user.isVerified
    ).slice(0, 5) // Show up to 5 creators
  ];

  // Fallback to mock data if no creators available
  const mockCreators: UserRole[] = [
    {
      id: '1',
      name: 'Your Story',
      username: 'you',
      email: 'you@example.com',
      role: 'user',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&w=64&h=64&fit=crop&crop=face',
      isVerified: false,
    },
    {
      id: '2',
      name: 'Fashion Creator',
      username: 'fashionista',
      email: 'fashion@example.com',
      role: 'creator',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&w=64&h=64&fit=crop&crop=face',
      isVerified: true,
    },
    {
      id: '3',
      name: 'Tech Guru',
      username: 'techguru',
      email: 'tech@example.com',
      role: 'creator',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&w=64&h=64&fit=crop&crop=face',
      isVerified: true,
    },
    {
      id: '4',
      name: 'Food Lover',
      username: 'foodielove',
      email: 'food@example.com',
      role: 'creator',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&w=64&h=64&fit=crop&crop=face',
      isVerified: true,
    },
  ];

  return (
    <section className="px-4 py-3 border-b border-border">
      <div className="flex space-x-4 overflow-x-auto scrollbar-hide">
        {(creators.length > 1 ? creators : mockCreators).map((creator, index) => (
          <div
            key={creator.id}
            className="flex flex-col items-center space-y-1 min-w-0 cursor-pointer"
            data-testid={`story-${creator.username}`}
          >
            <div className={index === 0 ? "relative" : "story-ring"}>
              <div className={index === 0 ? "" : "story-inner"}>
                <img
                  src={creator.avatar}
                  alt={`${creator.name} story`}
                  className="w-14 h-14 rounded-full object-cover"
                />
                {index === 0 && (
                  <div className="absolute bottom-0 right-0 w-5 h-5 bg-primary rounded-full border-2 border-background flex items-center justify-center">
                    <Plus size={12} className="text-primary-foreground" />
                  </div>
                )}
              </div>
            </div>
            <span className="text-xs text-foreground truncate w-16 text-center">
              {index === 0 ? 'Your Story' : creator.username}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
