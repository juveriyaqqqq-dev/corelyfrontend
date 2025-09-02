import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ShoppingBag, Users, Building } from "lucide-react";

interface RoleSelectionProps {
  onSelectRole: (role: 'user' | 'creator' | 'brand') => void;
}

export default function RoleSelection({ onSelectRole }: RoleSelectionProps) {
  const roles = [
    {
      id: 'user' as const,
      title: 'Shopper',
      description: 'Browse and buy amazing products from creators',
      icon: ShoppingBag,
      color: 'text-blue-500'
    },
    {
      id: 'creator' as const,
      title: 'Creator',
      description: 'Sell your products and build your brand',
      icon: Users,
      color: 'text-purple-500'
    },
    {
      id: 'brand' as const,
      title: 'Brand',
      description: 'Partner with creators to showcase your products',
      icon: Building,
      color: 'text-green-500'
    }
  ];

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold mb-2">Choose Your Role</h2>
        <p className="text-muted-foreground">How would you like to use Corely?</p>
      </div>

      <div className="space-y-3">
        {roles.map((role) => {
          const Icon = role.icon;
          return (
            <Card 
              key={role.id} 
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => onSelectRole(role.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 bg-opacity-10 rounded-lg flex items-center justify-center ${role.color.replace('text-', 'bg-')}`}>
                    <Icon className={`text-xl ${role.color}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold" data-testid={`text-role-${role.id}`}>
                      {role.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {role.description}
                    </p>
                  </div>
                  <i className="fas fa-chevron-right text-muted-foreground"></i>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
