import React, { useState } from 'react';
import { ArrowRight, SlidersHorizontal, X } from 'lucide-react';
import { Product, ProductSize } from '../types';
import { formatPrice } from '../data/catalog';
import { EditorialImage } from '../components/EditorialImage';

interface WishlistViewProps {
  items: Product[];
  onRemove: (productId: string) => void;
  onMoveToBag: (productId: string, size: ProductSize) => void;
  onOpenProduct: (productId: string) => void;
  onBrowseCollection: () => void;
  onOpenFilters: () => void;
}

export const WishlistView: React.FC<WishlistViewProps> = ({
  items,
  onRemove,
  onMoveToBag,
  onOpenProduct,
  onBrowseCollection,
  onOpenFilters,
}) => {
  const [showAll, setShowAll] = useState(false);

  const visibleItems = showAll ? items : items.slice(0, 4);
  const hasMore = items.length > 4 && !showAll;

  return (
    <div className="pt-24 pb-36 px-6 max-w-screen-xl mx-auto animate-fade-in-up">
      {/* Header Section */}
      <header className="mb-16">
        <p className="font-label text-[0.6875rem] uppercase tracking-[0.2em] text-outline mb-4">
          Curated Selection
        </p>
        <h2 className="font-headline text-5xl md:text-6xl italic leading-tight text-primary">
          Wishlist
        </h2>
      </header>

      {items.length === 0 ? (
        <div className="py-24 border-t border-outline-variant/20 text-center space-y-6">
          <p className="font-headline text-3xl italic text-on-surface/80">
            Your curation is currently empty.
          </p>
          <p className="font-body text-sm text-outline max-w-md mx-auto leading-relaxed">
            Save garments and accessories from Collection 004 to assemble your personal seasonal archive.
          </p>
          <button
            type="button"
            onClick={onBrowseCollection}
            className="px-10 py-4 bg-primary text-on-primary font-label text-xs uppercase tracking-[0.2em] hover:bg-primary-container transition-colors"
          >
            Explore Collection
          </button>
        </div>
      ) : (
        <>
          {/* Asymmetric Layout matching My_Wishlist.html */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-20 md:gap-y-24 md:gap-x-12">
            {visibleItems.map((product, index) => {
              const slot = index % 4;

              // Item 1: Large Offset
              if (slot === 0) {
                return (
                  <article key={product.id} className="md:col-span-7 group">
                    <div className="relative overflow-hidden bg-surface-dim aspect-square mb-8">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product.id)}
                        className="block w-full h-full"
                        aria-label={`Open ${product.name}`}
                      >
                        <EditorialImage
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="absolute top-6 right-6 p-3 glass-button hover:bg-surface-container-lowest transition-colors"
                      >
                        <X className="w-4 h-4 text-primary" strokeWidth={1.4} />
                      </button>
                    </div>
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-6">
                      <div className="space-y-1">
                        <button
                          type="button"
                          onClick={() => onOpenProduct(product.id)}
                          className="font-headline text-2xl text-primary text-left hover:opacity-70 transition-opacity"
                        >
                          {product.name}
                        </button>
                        <p className="font-label text-sm uppercase tracking-widest text-on-surface-variant">
                          {product.season || product.subtitle}
                        </p>
                        <p className="text-lg pt-3 font-light tabular-nums text-primary">
                          {formatPrice(product.price, true)}
                        </p>
                      </div>
                      <div className="flex flex-row sm:flex-col items-center sm:items-end gap-6">
                        <button
                          type="button"
                          onClick={() => onMoveToBag(product.id, product.defaultSize)}
                          className="bg-primary text-on-primary px-8 py-4 font-label text-xs uppercase tracking-widest transition-colors hover:bg-primary-container whitespace-nowrap"
                        >
                          Move to Bag
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemove(product.id)}
                          className="editorial-underline font-label text-[0.6875rem] uppercase tracking-widest text-primary"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                );
              }

              // Item 2: Smaller, Offset Right
              if (slot === 1) {
                return (
                  <article
                    key={product.id}
                    className="md:col-start-9 md:col-span-4 md:mt-12 group"
                  >
                    <div className="relative overflow-hidden bg-surface-dim aspect-square mb-8">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product.id)}
                        className="block w-full h-full"
                        aria-label={`Open ${product.name}`}
                      >
                        <EditorialImage
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="absolute top-4 right-4 p-2.5 glass-button hover:bg-surface-container-lowest transition-colors"
                      >
                        <X className="w-4 h-4 text-primary" strokeWidth={1.4} />
                      </button>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <button
                          type="button"
                          onClick={() => onOpenProduct(product.id)}
                          className="font-headline text-xl text-primary text-left hover:opacity-70 transition-opacity"
                        >
                          {product.name}
                        </button>
                        <p className="text-base font-light tabular-nums text-on-surface mt-1">
                          {formatPrice(product.price, true)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onMoveToBag(product.id, product.defaultSize)}
                        className="w-full border-b border-outline-variant hover:border-primary py-4 text-left flex justify-between items-center group/btn transition-colors"
                      >
                        <span className="font-label text-xs uppercase tracking-widest text-primary">
                          Move to Bag
                        </span>
                        <ArrowRight
                          className="w-4 h-4 text-primary transform group-hover/btn:translate-x-2 transition-transform"
                          strokeWidth={1.3}
                        />
                      </button>
                    </div>
                  </article>
                );
              }

              // Item 3: Tall Left Offset
              if (slot === 2) {
                return (
                  <article
                    key={product.id}
                    className={`md:col-span-5 ${
                      index === 2 ? 'md:mt-[-6rem]' : ''
                    } group`}
                  >
                    <div className="relative overflow-hidden bg-surface-dim aspect-[4/5] mb-8">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product.id)}
                        className="block w-full h-full"
                        aria-label={`Open ${product.name}`}
                      >
                        <EditorialImage
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="absolute top-6 right-6 p-3 glass-button hover:bg-surface-container-lowest transition-colors"
                      >
                        <X className="w-4 h-4 text-primary" strokeWidth={1.4} />
                      </button>
                    </div>
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product.id)}
                        className="font-headline text-2xl text-primary text-left hover:opacity-70 transition-opacity"
                      >
                        {product.name}
                      </button>
                      <p className="text-lg font-light tabular-nums text-on-surface">
                        {formatPrice(product.price, true)}
                      </p>
                      <div className="pt-5 flex gap-8 items-center">
                        <button
                          type="button"
                          onClick={() => onMoveToBag(product.id, product.defaultSize)}
                          className="editorial-underline font-label text-xs uppercase tracking-widest text-primary"
                        >
                          Add to Bag
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemove(product.id)}
                          className="text-outline hover:text-primary transition-colors font-label text-xs uppercase tracking-widest"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                );
              }

              // Item 4: High Contrast Module
              return (
                <article
                  key={product.id}
                  className="md:col-start-7 md:col-span-6 group"
                >
                  <div className="relative overflow-hidden bg-surface-dim aspect-square mb-8">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product.id)}
                      className="block w-full h-full"
                      aria-label={`Open ${product.name}`}
                    >
                      <EditorialImage
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(product.id)}
                      aria-label={`Remove ${product.name}`}
                      className="absolute top-6 right-6 p-3 glass-button hover:bg-surface-container-lowest transition-colors"
                    >
                      <X className="w-4 h-4 text-primary" strokeWidth={1.4} />
                    </button>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 border-t border-outline-variant/25 pt-8">
                    <div>
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product.id)}
                        className="font-headline text-3xl text-primary text-left hover:opacity-70 transition-opacity"
                      >
                        {product.name}
                      </button>
                      <p className="font-label text-[0.6875rem] uppercase tracking-[0.2rem] text-outline mt-2">
                        {product.editionLabel || product.subtitle}
                      </p>
                    </div>
                    <div className="sm:text-right">
                      <p className="text-2xl font-light mb-4 tabular-nums text-primary">
                        {formatPrice(product.price, true)}
                      </p>
                      <button
                        type="button"
                        onClick={() => onMoveToBag(product.id, product.defaultSize)}
                        className="bg-primary text-on-primary px-10 py-4 font-label text-xs uppercase tracking-widest hover:bg-primary-container transition-colors whitespace-nowrap"
                      >
                        Move to Bag
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Pagination / Footer Context */}
          <div className="mt-28 md:mt-32 border-t border-outline-variant/15 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="font-label text-xs uppercase tracking-[0.3em] text-outline tabular-nums">
              Viewing {visibleItems.length} of {items.length}{' '}
              {items.length === 1 ? 'item' : 'items'}
            </p>
            {hasMore ? (
              <button
                type="button"
                onClick={() => setShowAll(true)}
                className="editorial-underline font-label text-xs uppercase tracking-widest py-2 text-primary"
              >
                Load More Saved Items
              </button>
            ) : (
              <button
                type="button"
                onClick={onBrowseCollection}
                className="editorial-underline font-label text-xs uppercase tracking-widest py-2 text-primary"
              >
                Continue Exploring Collection
              </button>
            )}
          </div>
        </>
      )}

      {/* Floating Filter Trigger */}
      <div className="fixed bottom-24 right-6 z-40">
        <button
          type="button"
          onClick={onOpenFilters}
          aria-label="Filter collection"
          className="w-12 h-12 md:w-14 md:h-14 bg-primary text-on-primary flex items-center justify-center shadow-xl hover:bg-primary-container transition-colors"
        >
          <SlidersHorizontal className="w-5 h-5" strokeWidth={1.4} />
        </button>
      </div>
    </div>
  );
};
