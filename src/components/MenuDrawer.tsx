import React from 'react';
import { X, ArrowRight } from 'lucide-react';
import { CategorySlug, ViewId } from '../types';
import { CATEGORIES, DEFAULT_PRODUCT_ID } from '../data/catalog';

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: ViewId) => void;
  onSelectCategory: (category: CategorySlug) => void;
  onOpenProduct: (productId: string) => void;
}

export const MenuDrawer: React.FC<MenuDrawerProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onSelectCategory,
  onOpenProduct,
}) => {
  if (!isOpen) return null;

  const handleNav = (fn: () => void) => {
    fn();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] flex" role="dialog" aria-modal="true" aria-label="Site navigation">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
      />
      <aside className="relative w-full max-w-sm bg-surface h-full flex flex-col justify-between p-8 md:p-10 shadow-2xl animate-slide-in-left overflow-y-auto">
        <div>
          <div className="flex items-center justify-between pb-8 border-b border-outline-variant/25">
            <span className="font-headline text-xl tracking-[0.28em] font-bold text-primary">
              LUMIERE
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="w-10 h-10 -mr-2 flex items-center justify-center text-on-surface hover:opacity-60 transition-opacity"
            >
              <X className="w-5 h-5" strokeWidth={1.3} />
            </button>
          </div>

          <div className="mt-10 space-y-6">
            <p className="font-label text-[10px] tracking-[0.25em] uppercase text-outline">
              Index
            </p>
            <nav className="flex flex-col space-y-4">
              <button
                type="button"
                onClick={() => handleNav(() => onNavigate('home'))}
                className="text-left font-headline text-3xl text-primary hover:italic transition-all flex items-center justify-between group"
              >
                <span>Lookbook</span>
                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" strokeWidth={1.3} />
              </button>
              <button
                type="button"
                onClick={() => handleNav(() => onSelectCategory('all'))}
                className="text-left font-headline text-3xl text-primary hover:italic transition-all flex items-center justify-between group"
              >
                <span>Collection 004</span>
                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" strokeWidth={1.3} />
              </button>
              <button
                type="button"
                onClick={() => handleNav(() => onOpenProduct(DEFAULT_PRODUCT_ID))}
                className="text-left font-headline text-3xl text-primary hover:italic transition-all flex items-center justify-between group"
              >
                <span>Featured Piece</span>
                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" strokeWidth={1.3} />
              </button>
              <button
                type="button"
                onClick={() => handleNav(() => onNavigate('wishlist'))}
                className="text-left font-headline text-3xl text-primary hover:italic transition-all flex items-center justify-between group"
              >
                <span>Wishlist</span>
                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" strokeWidth={1.3} />
              </button>
              <button
                type="button"
                onClick={() => handleNav(() => onNavigate('profile'))}
                className="text-left font-headline text-3xl text-primary hover:italic transition-all flex items-center justify-between group"
              >
                <span>Client Profile</span>
                <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" strokeWidth={1.3} />
              </button>
            </nav>
          </div>

          <div className="mt-12 pt-8 border-t border-outline-variant/25">
            <p className="font-label text-[10px] tracking-[0.25em] uppercase text-outline mb-5">
              Categories
            </p>
            <div className="flex flex-col space-y-3">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => handleNav(() => onSelectCategory(cat.slug))}
                  className="text-left font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant hover:text-primary transition-colors py-1"
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-outline-variant/25 space-y-2">
          <p className="font-label text-[10px] tracking-[0.2em] uppercase text-outline">
            Paris · Milan · Tokyo
          </p>
          <p className="font-body text-xs text-on-surface-variant">
            Winter Anthology — Issue No. 04
          </p>
        </div>
      </aside>
    </div>
  );
};
