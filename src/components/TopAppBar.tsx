import React from 'react';
import { Menu, ShoppingBag } from 'lucide-react';
import { ViewId } from '../types';

interface TopAppBarProps {
  activeView: ViewId;
  cartCount: number;
  onOpenMenu: () => void;
  onOpenCart: () => void;
  onGoHome: () => void;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({
  activeView,
  cartCount,
  onOpenMenu,
  onOpenCart,
  onGoHome,
}) => {
  const isProduct = activeView === 'product';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 glass-nav border-b border-outline-variant/10 ${
        isProduct ? 'h-20' : 'h-16'
      }`}
    >
      <div className="max-w-screen-xl mx-auto px-6 h-full flex items-center justify-between">
        <div className="flex-1 flex justify-start">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="w-11 h-11 -ml-2 flex items-center justify-center text-on-surface hover:opacity-60 transition-opacity duration-200 whitespace-nowrap shrink-0"
          >
            <Menu className="w-5 h-5" strokeWidth={1.3} />
          </button>
        </div>

        <button
          type="button"
          onClick={onGoHome}
          aria-label="LUMIERE Home"
          className={`font-headline text-primary whitespace-nowrap shrink-0 hover:opacity-70 transition-opacity duration-200 ${
            isProduct
              ? 'text-2xl tracking-[0.22em] font-normal'
              : 'text-xl md:text-2xl tracking-[0.28em] font-bold'
          }`}
        >
          LUMIERE
        </button>

        <div className="flex-1 flex justify-end">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag${cartCount > 0 ? ` (${cartCount} items)` : ''}`}
            className="relative w-11 h-11 -mr-2 flex items-center justify-center text-on-surface hover:opacity-60 transition-opacity duration-200 whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-5 h-5" strokeWidth={1.3} />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 bg-primary text-on-primary text-[9px] font-medium tabular-nums flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
