import React from 'react';
import { Home, Store, Heart, User } from 'lucide-react';
import { ViewId } from '../types';

interface BottomNavBarProps {
  activeView: ViewId;
  wishlistCount: number;
  onNavigate: (view: ViewId) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({
  activeView,
  wishlistCount,
  onNavigate,
}) => {
  const navItems: Array<{
    id: ViewId;
    label: string;
    icon: React.ComponentType<{ className?: string; strokeWidth?: number; fill?: string }>;
  }> = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'collection', label: 'Shop', icon: Store },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const isActiveTab = (id: ViewId) => {
    if (activeView === 'product' && id === 'collection') return true;
    return activeView === id;
  };

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 left-0 right-0 z-50 glass-nav h-16 md:h-20 border-t border-outline-variant/15"
    >
      <div className="max-w-screen-xl mx-auto h-full px-6">
        <div className="grid grid-cols-4 h-full max-w-md mx-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActiveTab(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`relative flex flex-col items-center justify-center gap-1 transition-all duration-200 whitespace-nowrap shrink-0 ${
                  active
                    ? 'text-primary'
                    : 'text-outline hover:text-primary'
                }`}
              >
                {active && item.id === 'wishlist' && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-[2px] bg-primary"
                  />
                )}
                <span className="relative">
                  <Icon
                    className="w-5 h-5"
                    strokeWidth={active ? 1.8 : 1.25}
                    fill={active && (item.id === 'home' || item.id === 'wishlist') ? 'currentColor' : 'none'}
                  />
                  {item.id === 'wishlist' && wishlistCount > 0 && (
                    <span className="absolute -top-1 -right-2.5 text-[9px] font-label font-medium tabular-nums text-primary leading-none">
                      {wishlistCount}
                    </span>
                  )}
                </span>
                <span
                  className={`font-label text-[10px] tracking-wider ${
                    active ? 'font-medium text-primary' : 'font-normal text-outline'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
