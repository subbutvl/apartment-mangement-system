import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Users, DollarSign, MessageSquare, AlertCircle, UserCheck, Calendar, FileText, Wrench, Settings, BarChart3, PenTool as Tool, User } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
  roles?: string[];
}

const navigation: NavItem[] = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Residents', href: '/residents', icon: Users, roles: ['admin', 'owner'] },
  { name: 'Financial', href: '/financial', icon: DollarSign },
  { name: 'Communication', href: '/communication', icon: MessageSquare },
  { name: 'Complaints', href: '/complaints', icon: AlertCircle },
  { name: 'Services', href: '/services', icon: Tool },
  { name: 'Visitors', href: '/visitors', icon: UserCheck, roles: ['admin', 'tenant', 'owner', 'security'] },
  { name: 'Amenities', href: '/amenities', icon: Calendar },
  { name: 'Vendors', href: '/vendors', icon: Wrench, roles: ['admin', 'staff'] },
  { name: 'Documents', href: '/documents', icon: FileText },
  { name: 'Reports', href: '/reports', icon: BarChart3, roles: ['admin'] },
  { name: 'Settings', href: '/settings', icon: Settings, roles: ['admin'] },
  { name: 'Profile', href: '/profile', icon: User },
];

interface SidebarProps {
  onNavItemClick?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onNavItemClick }) => {
  const { user } = useAuth();

  const filteredNavigation = navigation.filter(item => 
    !item.roles || item.roles.includes(user?.role || '')
  );

  return (
    <div className="w-64 bg-card border-r border-border overflow-y-auto h-full">
      {/* User Profile Summary */}
      {user && (
        <div className="p-4 border-b border-border">
          <div className="flex items-center space-x-3">
            <Avatar>
              <AvatarImage src="" />
              <AvatarFallback className="bg-primary text-primary-foreground">
                {user.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-medium truncate">{user.name}</h3>
              <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
            </div>
          </div>
          {user.unitNumber && (
            <div className="mt-2 px-2 py-1 bg-muted rounded text-xs text-center">
              Unit: {user.unitNumber}
            </div>
          )}
        </div>
      )}
      
      <nav className="p-4 space-y-1">
        {filteredNavigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              cn(
                'flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 hover:scale-[1.02]',
                isActive
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              )
            }
            onClick={onNavItemClick}
          >
            <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
            {item.name}
          </NavLink>
        ))}
      </nav>
    </div>
  );
};