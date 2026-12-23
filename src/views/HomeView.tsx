import React from 'react';
import { CategorySlug } from '../types';
import { CATEGORIES, DEFAULT_PRODUCT_ID, LOOKBOOK_ASSETS } from '../data/catalog';
import { EditorialImage } from '../components/EditorialImage';

interface HomeViewProps {
  onShopLook: (productId: string) => void;
  onViewCollection: (category?: CategorySlug) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onShopLook,
  onViewCollection,
}) => {
  return (
    <div className="pt-16 pb-28 md:pb-32 animate-fade-in-up">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[600px] w-full overflow-hidden bg-surface-dim">
        <EditorialImage
          src={LOOKBOOK_ASSETS.hero}
          alt="Seasonal Editorial Collection"
          loading="eager"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-20 md:pb-24 text-center px-6">
          <h2 className="font-headline text-5xl md:text-7xl text-on-primary-fixed mb-8 leading-tight max-w-2xl [text-wrap:balance]">
            The Winter <br /> Anthology
          </h2>
          <button
            type="button"
            onClick={() => onShopLook(DEFAULT_PRODUCT_ID)}
            className="bg-primary text-on-primary px-10 py-5 text-sm tracking-[0.2em] font-label hover:bg-primary-container transition-colors duration-300 whitespace-nowrap"
          >
            SHOP THE LOOK
          </button>
        </div>
      </section>

      {/* Category Carousel */}
      <section className="mt-20 px-6 max-w-screen-xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h3 className="font-headline text-2xl text-primary">Collections</h3>
          <button
            type="button"
            onClick={() => onViewCollection('all')}
            className="font-label text-xs tracking-widest border-b border-primary pb-1 hover:opacity-60 transition-opacity whitespace-nowrap"
          >
            VIEW ALL
          </button>
        </div>
        <div className="flex overflow-x-auto hide-scrollbar gap-10 md:gap-12 pb-4 md:justify-between">
          {CATEGORIES.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => onViewCollection(category.slug)}
              className="flex flex-col items-center flex-shrink-0 group focus-visible:outline-offset-4"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden border border-outline-variant/30 p-1 mb-4 transition-colors duration-300 group-hover:border-primary">
                <EditorialImage
                  src={category.image}
                  alt={category.alt}
                  className="w-full h-full object-cover rounded-full transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <span className="font-label text-xs tracking-widest uppercase text-on-surface group-hover:opacity-70 transition-opacity whitespace-nowrap">
                {category.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Editorial Grid */}
      <section className="mt-24 px-6 max-w-screen-xl mx-auto grid grid-cols-12 gap-y-12 md:gap-y-16">
        <div className="col-span-12 mb-2">
          <h3 className="font-label text-[10px] tracking-[0.4em] text-outline uppercase">
            Issue No. 04 — Essentialism
          </h3>
        </div>
        <div className="col-span-12 sm:col-span-7 sm:pr-4">
          <button
            type="button"
            onClick={() => onShopLook('monolith-coat')}
            className="block w-full text-left group"
          >
            <div className="bg-surface-container-lowest h-[380px] sm:h-[420px] md:h-[520px] w-full overflow-hidden">
              <EditorialImage
                src={LOOKBOOK_ASSETS.editorial1}
                alt="The Monolith Coat editorial portrait"
                className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="mt-6">
              <h4 className="font-headline text-xl md:text-2xl mb-2 text-primary">
                The Monolith Coat
              </h4>
              <p className="font-body text-sm text-on-surface-variant leading-relaxed max-w-md">
                Structural integrity meets raw silk. A study in architectural volume for the modern nomad.
              </p>
            </div>
          </button>
        </div>
        <div className="col-span-12 sm:col-span-4 sm:col-start-9 sm:pt-20">
          <button
            type="button"
            onClick={() => onViewCollection('all')}
            className="block w-full text-left group"
          >
            <div className="bg-surface-container-lowest h-[300px] md:h-[380px] w-full overflow-hidden">
              <EditorialImage
                src={LOOKBOOK_ASSETS.editorial2}
                alt="Minimalist fashion editorial detail"
                className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div className="mt-6">
              <span className="font-label text-[10px] tracking-widest text-primary border-b border-primary pb-1 group-hover:opacity-60 transition-opacity">
                DISCOVER
              </span>
            </div>
          </button>
        </div>
      </section>

      {/* Quote / Brand Statement */}
      <section className="my-28 md:my-32 px-8 md:px-12 text-center">
        <p className="font-headline italic text-2xl md:text-3xl leading-relaxed text-on-surface/80 max-w-xl mx-auto">
          &ldquo;Fashion is the most powerful art we have. It is how we present our souls to the world.&rdquo;
        </p>
        <div className="h-16 w-px bg-outline-variant mx-auto mt-12 opacity-40" />
      </section>
    </div>
  );
};
