import React, { useEffect, useState } from 'react';
import { ChevronDown, Heart, ArrowLeft, Check } from 'lucide-react';
import { Product, ProductSize } from '../types';
import { formatPrice } from '../data/catalog';
import { EditorialImage } from '../components/EditorialImage';

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToBag: (productId: string, size: ProductSize) => void;
  onOpenProduct: (productId: string) => void;
  onOpenSizeGuide: () => void;
  onBackToCollection: () => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  relatedProducts,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
  onOpenProduct,
  onOpenSizeGuide,
  onBackToCollection,
}) => {
  const [selectedSize, setSelectedSize] = useState<ProductSize>(product.defaultSize);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    setSelectedSize(product.defaultSize);
    setAddedFeedback(false);
  }, [product.id, product.defaultSize]);

  const handleAdd = () => {
    onAddToBag(product.id, selectedSize);
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const primaryImg = product.images[0];
  const secondaryImg = product.images[1] ?? null;
  const tertiaryImg = product.images[2] ?? null;
  const fourthImg = product.images[3] ?? null;

  return (
    <div className="pt-24 pb-32 max-w-7xl mx-auto px-6 animate-fade-in-up">
      {/* Quiet back navigation */}
      <div className="mb-8">
        <button
          type="button"
          onClick={onBackToCollection}
          className="inline-flex items-center gap-2 font-label text-[10px] uppercase tracking-[0.2em] text-outline hover:text-primary transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.4} />
          <span>Back to Collection</span>
        </button>
      </div>

      {/* Editorial Layout: Product Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-16 items-start">
        {/* Product Gallery: Asymmetric Grid */}
        <div className="lg:col-span-7 space-y-10 md:space-y-12">
          <div className="relative aspect-[3/4] overflow-hidden bg-surface-dim">
            <EditorialImage
              src={primaryImg}
              alt={product.name}
              loading="eager"
              className={`w-full h-full object-cover ${
                product.grayscale ? 'grayscale hover:grayscale-0' : ''
              } transition-all duration-700 ease-in-out`}
            />
          </div>

          {(secondaryImg || tertiaryImg) && (
            <div className="grid grid-cols-2 gap-6 md:gap-8">
              {secondaryImg && (
                <div className="aspect-[4/5] overflow-hidden bg-surface-dim">
                  <EditorialImage
                    src={secondaryImg}
                    alt={`${product.name} fabric detail`}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              {tertiaryImg && (
                <div className="aspect-[4/5] overflow-hidden bg-surface-dim mt-8 md:mt-12">
                  <EditorialImage
                    src={tertiaryImg}
                    alt={`${product.name} silhouette detail`}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
            </div>
          )}

          {fourthImg && (
            <div className="aspect-[16/9] overflow-hidden bg-surface-dim">
              <EditorialImage
                src={fourthImg}
                alt={`${product.name} editorial view`}
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>

        {/* Product Information (Sticky Right Module) */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 self-start flex flex-col space-y-10 md:space-y-12">
          <div>
            <div className="flex justify-between items-start mb-4">
              <p className="font-label text-xs tracking-[0.2em] text-outline uppercase">
                {product.collection}
              </p>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={
                  isWishlisted
                    ? `Remove ${product.name} from wishlist`
                    : `Save ${product.name} to wishlist`
                }
                className={`p-1 transition-colors ${
                  isWishlisted ? 'text-primary' : 'text-on-surface hover:text-error'
                }`}
              >
                <Heart
                  className="w-5 h-5"
                  strokeWidth={1.4}
                  fill={isWishlisted ? 'currentColor' : 'none'}
                />
              </button>
            </div>
            <h1 className="font-headline text-5xl md:text-6xl mb-6 leading-tight text-primary [text-wrap:balance]">
              {product.name}
            </h1>
            <p className="font-label text-xl tracking-tight text-on-surface-variant tabular-nums">
              {formatPrice(product.price, true)}
            </p>
          </div>

          <div className="space-y-4">
            <p className="font-body text-sm leading-relaxed text-on-surface-variant max-w-md">
              {product.description}
            </p>
            <div className="pt-4 flex flex-col">
              <div className="flex justify-between items-center py-4 border-b border-outline-variant/25">
                <span className="font-label text-[10px] uppercase tracking-[0.15em] text-outline">
                  Material
                </span>
                <span className="font-body text-sm italic text-on-surface">
                  {product.fabricLabel}
                </span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-outline-variant/25">
                <span className="font-label text-[10px] uppercase tracking-[0.15em] text-outline">
                  Origin
                </span>
                <span className="font-body text-sm text-on-surface">
                  {product.origin}
                </span>
              </div>
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-5">
            <div className="flex justify-between items-end">
              <span className="font-label text-[10px] uppercase tracking-[0.15em] text-outline">
                Select Size
              </span>
              {product.sizes.length > 1 && (
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="font-label text-[10px] underline underline-offset-4 uppercase tracking-[0.1em] text-outline hover:text-primary transition-colors"
                >
                  Size Guide
                </button>
              )}
            </div>
            <div
              className={`grid gap-2 ${
                product.sizes.length === 1 ? 'grid-cols-2' : 'grid-cols-4'
              }`}
            >
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`py-4 text-xs font-label border transition-all ${
                      active
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-lowest text-on-surface border-primary/15 hover:border-primary'
                    }`}
                  >
                    {size === 'OS' ? 'One Size' : size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col space-y-4">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full bg-primary text-on-primary py-6 px-8 font-label text-xs uppercase tracking-[0.2em] hover:bg-primary-fixed transition-colors flex items-center justify-center gap-2"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-4 h-4" strokeWidth={1.6} />
                  <span>Added to Bag</span>
                </>
              ) : (
                <span>Add to Bag</span>
              )}
            </button>
            <p className="text-center font-label text-[10px] text-outline tracking-wider pt-2">
              Free express shipping on all curated orders.
            </p>
          </div>

          {/* Secondary Info Accordions */}
          <div className="pt-8 space-y-1">
            <details className="group cursor-pointer">
              <summary className="list-none flex justify-between items-center py-4 border-t border-outline-variant/25 select-none">
                <span className="font-label text-[10px] uppercase tracking-[0.15em] text-on-surface">
                  Sustainability
                </span>
                <ChevronDown
                  className="w-4 h-4 text-on-surface transition-transform duration-200 group-open:rotate-180"
                  strokeWidth={1.3}
                />
              </summary>
              <div className="pb-6 font-body text-xs text-on-surface-variant leading-relaxed">
                {product.sustainability}
              </div>
            </details>
            <details className="group cursor-pointer border-b border-outline-variant/25">
              <summary className="list-none flex justify-between items-center py-4 border-t border-outline-variant/25 select-none">
                <span className="font-label text-[10px] uppercase tracking-[0.15em] text-on-surface">
                  Care Instructions
                </span>
                <ChevronDown
                  className="w-4 h-4 text-on-surface transition-transform duration-200 group-open:rotate-180"
                  strokeWidth={1.3}
                />
              </summary>
              <div className="pb-6 font-body text-xs text-on-surface-variant leading-relaxed">
                {product.care}
              </div>
            </details>
          </div>
        </div>
      </div>

      {/* Editorial Section: Related Items */}
      {relatedProducts.length > 0 && (
        <section className="mt-32 md:mt-40">
          <h3 className="font-headline text-3xl mb-14 md:mb-16 text-center text-primary">
            Complete the Look
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
            {relatedProducts.slice(0, 3).map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenProduct(item.id)}
                className={`space-y-4 group text-left ${
                  idx === 1 ? 'mt-12 md:mt-0' : ''
                } ${idx === 2 ? 'hidden md:block' : ''}`}
              >
                <div className="aspect-[3/4] overflow-hidden bg-surface-container">
                  <EditorialImage
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                  />
                </div>
                <div className="space-y-1">
                  <h4 className="font-label text-[11px] uppercase tracking-wider text-primary">
                    {item.name}
                  </h4>
                  <p className="font-body text-sm text-outline tabular-nums">
                    {formatPrice(item.price, true)}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
