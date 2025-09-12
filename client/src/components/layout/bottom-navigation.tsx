import { Home, Search, Plus, ShoppingBag, User } from "lucide-react";

interface BottomNavigationProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export default function BottomNavigation({ currentView, onViewChange }: BottomNavigationProps) {
  const navItems = [
    { id: 'home', icon: Home, label: 'Home' },
    { id: 'explore', icon: Search, label: 'Explore' },
    { id: 'create', icon: Plus, label: 'Create' },
    { id: 'orders', icon: ShoppingBag, label: 'Orders' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-background border-t border-border">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          const Icon = item.icon;
          
          return (
            <button
              key={item.id}
              className={`flex flex-col items-center py-2 px-4 relative ${
                isActive ? 'text-foreground' : 'text-muted-foreground'
              }`}
              onClick={() => onViewChange(item.id)}
              data-testid={`button-nav-${item.id}`}
            >
              {item.id === 'create' ? (
                <div className="w-6 h-6 border-2 border-foreground rounded-lg flex items-center justify-center">
                  <Icon size={12} />
                </div>
              ) : (
                <Icon size={24} className="mb-1" />
              )}
              {isActive && <div className="tab-indicator"></div>}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
