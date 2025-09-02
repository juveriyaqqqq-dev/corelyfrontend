import { ReactNode } from "react";
import BottomNavigation from "./bottom-navigation";

interface MobileLayoutProps {
  children: ReactNode;
  currentView: string;
  onViewChange: (view: string) => void;
  cartItemCount?: number;
}

export default function MobileLayout({ 
  children, 
  currentView, 
  onViewChange, 
  cartItemCount = 0 
}: MobileLayoutProps) {
  return (
    <div className="max-w-md mx-auto bg-background min-h-screen relative">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background border-b border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <h1 className="text-2xl font-bold instagram-gradient bg-clip-text text-transparent">
              Corely
            </h1>
            <i className="fas fa-chevron-down text-xs text-muted-foreground"></i>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <i 
                className="fas fa-shopping-cart text-xl text-foreground cursor-pointer" 
                data-testid="button-cart"
              ></i>
              {cartItemCount > 0 && (
                <span className="cart-badge" data-testid="text-cart-count">
                  {cartItemCount}
                </span>
              )}
            </div>
            <i 
              className="fas fa-paper-plane text-xl text-foreground cursor-pointer" 
              data-testid="button-messages"
            ></i>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation 
        currentView={currentView} 
        onViewChange={onViewChange} 
      />
    </div>
  );
}
