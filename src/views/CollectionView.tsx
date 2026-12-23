import React, { useState } from 'react';
import { ChevronDown, Heart, SlidersHorizontal } from 'lucide-react';
import { FilterState, Product } from '../types';
import { formatPrice } from '../data/catalog';
import { EditorialImage } from '../components/EditorialImage';

interface CollectionViewProps {
  products: Product[];
  wishlistIds: string[];
  filters: FilterState;
  onToggleWishlist: (productId: string) => void;
  onOpenProduct: (productId: string) => void;
  onOpenFilters: () => void;
  onResetFilters: () => void;
}

const SLOT_LAYOUTS = [
  { col: 'md:col-span-7', aspect: 'aspect-[4/5]' },
  { col: 'md:col-span-5 md:mt-32', aspect: 'aspect-square' },
  { col: 'md:col-span-4', aspect: 'aspect-[2/3]' },
  { col: 'md:col-span-8 md:mt-16', aspect: 'aspect-[16/9]' },
  { col: 'md:col-span-5', aspect: 'aspect-square' },
  { col: 'md:col-span-7', aspect: 'aspect-[4/3]' },
];

export const CollectionView: React.FC<CollectionViewProps> = ({
  products,
  wishlistIds,
  filters,
  onToggleWishlist,
  onOpenProduct,
  onOpenFilters,
  onResetFilters,
}) => {
  const [visibleCount, setVisibleCount] = useState(6);

  const visibleProducts = products.slice(0, visibleCount);
  const hasMore = products.length > visibleCount;

  const activeCategoryHeading =
    filters.category === 'all'
      ? "Collection 004 / L'Essence"
      : `Collection 004 / ${filters.category.charAt(0).toUpperCase() + filters.category.slice(1)}`;

  const colorDisplay =
    filters.color === 'ALL'
      ? 'MONO'
      : filters.color;

  const fabricDisplay =
    filters.fabric === 'ALL'
      ? 'WOOL, SILK'
      : filters.fabric;

  const colorSwatch =
    filters.color === 'CHALK'
      ? 'bg-surface-container-high border border-outline-variant'
      : filters.color === 'GRAPHITE'
      ? 'bg-primary-fixed'
      : 'bg-black';

  return (
    <div className="pt-24 pb-44 md:pb-48 max-w-screen-xl mx-auto px-6 animate-fade-in-up">
      {/* Editorial Header */}
      <section className="mb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <p className="font-label text-[0.6875rem] uppercase tracking-[0.2rem] text-outline">
            {activeCategoryHeading}
          </p>
          {(filters.category !== 'all' ||
            filters.size !== 'ALL' ||
            filters.color !== 'ALL' ||
            filters.fabric !== 'ALL') && (
            <button
              type="button"
              onClick={onResetFilters}
              className="editorial-underline font-label text-[10px] uppercase tracking-[0.2em] text-primary"
            >
              Clear Filters
            </button>
          )}
        </div>
        <h2 className="font-headline text-5xl md:text-7xl max-w-2xl leading-tight text-primary [text-wrap:balance]">
          Quiet Elegance in Monochrome.
        </h2>
      </section>

      {/* Asymmetrical Product Grid */}
      {visibleProducts.length === 0 ? (
        <div className="py-24 text-center space-y-6 border-t border-outline-variant/20">
          <p className="font-headline text-3xl italic text-on-surface/80">
            No silhouettes match your selection.
          </p>
          <p className="font-body text-sm text-outline">
            Refine your size, palette, or fabric criteria to explore Collection 004.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="px-10 py-4 bg-primary text-on-primary font-label text-xs uppercase tracking-[0.2em] hover:bg-primary-container transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-y-20 md:gap-y-24 md:gap-x-12">
          {visibleProducts.map((product, index) => {
            const layout = SLOT_LAYOUTS[index % SLOT_LAYOUTS.length];
            const isSaved = wishlistIds.includes(product.id);
            return (
              <article key={product.id} className={`${layout.col} group`}>
                <div className="relative bg-surface-container-lowest overflow-hidden">
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product.id)}
                    className="block w-full text-left"
                    aria-label={`View details for ${product.name}`}
                  >
                    <EditorialImage
                      src={product.images[0]}
                      alt={product.name}
                      className={`w-full ${layout.aspect} object-cover ${
                        product.grayscale ? 'grayscale' : ''
                      } transition-transform duration-700 group-hover:scale-105`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={
                      isSaved
                        ? `Remove ${product.name} from wishlist`
                        : `Save ${product.name} to wishlist`
                    }
                    className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center glass-button hover:bg-surface-container-lowest transition-colors"
                  >
                    <Heart
                      className="w-4 h-4 text-primary"
                      strokeWidth={1.5}
                      fill={isSaved ? 'currentColor' : 'none'}
                    />
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenProduct(product.id)}
                  className="mt-6 md:mt-8 w-full flex justify-between items-start gap-4 text-left group/meta"
                >
                  <div>
                    <h3 className="font-headline text-2xl text-primary group-hover/meta:opacity-70 transition-opacity">
                      {product.name}
                    </h3>
                    <p className="font-label text-xs uppercase tracking-widest text-outline mt-1">
                      {product.subtitle}
                    </p>
                  </div>
                  <span className="font-body text-lg tabular-nums text-primary shrink-0">
                    {formatPrice(product.price)}
                  </span>
                </button>
              </article>
            );
          })}
        </div>
      )}

      {/* Pagination / Load More */}
      {hasMore && (
        <div className="mt-32 md:mt-40 mb-12 flex flex-col items-center">
          <button
            type="button"
            onClick={() => setVisibleCount(products.length)}
            className="px-12 py-5 bg-primary text-on-primary font-label text-xs uppercase tracking-[0.3em] transition-colors hover:bg-primary-container"
          >
            Discover More
          </button>
        </div>
      )}

      {/* Floating Filter Trigger */}
      <div className="fixed bottom-32 md:bottom-36 right-6 z-40">
        <button
          type="button"
          onClick={onOpenFilters}
          aria-label="Open collection filters"
          className="w-12 h-12 md:w-14 md:h-14 bg-primary text-on-primary flex items-center justify-center shadow-xl hover:bg-primary-container transition-colors"
        >
          <SlidersHorizontal className="w-5 h-5" strokeWidth={1.4} />
        </button>
      </div>

      {/* Sticky Sleek Filter Bar */}
      <div className="fixed bottom-16 md:bottom-20 left-0 w-full z-40 glass-surface border-t border-outline-variant/15">
        <div className="max-w-screen-xl mx-auto px-6 py-3.5 flex items-center justify-between gap-6 overflow-x-auto hide-scrollbar">
          <div className="flex items-center space-x-8 shrink-0">
            <button
              type="button"
              onClick={onOpenFilters}
              className="flex items-center space-x-2 hover:opacity-65 transition-opacity whitespace-nowrap"
            >
              <span className="font-label text-[10px] uppercase tracking-widest text-outline">
                Size:
              </span>
              <span className="font-label text-xs font-semibold text-primary">
                {filters.size}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-primary" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={onOpenFilters}
              className="flex items-center space-x-2 hover:opacity-65 transition-opacity whitespace-nowrap"
            >
              <span className="font-label text-[10px] uppercase tracking-widest text-outline">
                Color:
              </span>
              <span className={`w-3 h-3 ${colorSwatch}`} />
              <span className="font-label text-xs font-semibold text-primary">
                {colorDisplay}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-primary" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={onOpenFilters}
              className="flex items-center space-x-2 hover:opacity-65 transition-opacity whitespace-nowrap"
            >
              <span className="font-label text-[10px] uppercase tracking-widest text-outline">
                Fabric:
              </span>
              <span className="font-label text-xs font-semibold text-primary">
                {fabricDisplay}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-primary" strokeWidth={1.5} />
            </button>
          </div>
          <div className="hidden md:block shrink-0">
            <p className="font-label text-[0.6875rem] uppercase tracking-[0.2rem] text-primary tabular-nums">
              {products.length} {products.length === 1 ? 'Item' : 'Items'} Found
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
