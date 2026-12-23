import React, { useState } from 'react';
import { X, Minus, Plus, ArrowLeft, Check } from 'lucide-react';
import { CartItem, OrderRecord, Product, ProductSize, ProfileData } from '../types';
import { formatPrice } from '../data/catalog';
import { EditorialImage } from './EditorialImage';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  products: Product[];
  profile: ProfileData;
  onClose: () => void;
  onUpdateQty: (productId: string, size: ProductSize, delta: number) => void;
  onRemoveItem: (productId: string, size: ProductSize) => void;
  onOpenProduct: (productId: string) => void;
  onCompleteOrder: (order: OrderRecord) => void;
  onBrowseCollection: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  products,
  profile,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onOpenProduct,
  onCompleteOrder,
  onBrowseCollection,
}) => {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [fullName, setFullName] = useState(profile.fullName);
  const [address, setAddress] = useState(profile.address);
  const [city, setCity] = useState(profile.city);
  const [postalCode, setPostalCode] = useState(profile.postalCode);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const detailedItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      if (!product) return null;
      return { ...item, product };
    })
    .filter(Boolean) as Array<CartItem & { product: Product }>;

  const subtotal = detailedItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleClose = () => {
    setErrorMsg('');
    if (step === 'confirmed') {
      setStep('bag');
    }
    onClose();
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !address.trim() || !city.trim() || !postalCode.trim()) {
      setErrorMsg('Please complete all delivery details.');
      return;
    }
    setErrorMsg('');
    const orderNumber = `LM-${String(Math.floor(1000 + Math.random() * 9000))}`;
    const order: OrderRecord = {
      id: orderNumber,
      date: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      items: detailedItems.map((entry) => ({
        productId: entry.product.id,
        name: entry.product.name,
        size: entry.size,
        quantity: entry.quantity,
        price: entry.product.price,
        image: entry.product.images[0],
      })),
      subtotal,
      shippingAddress: `${fullName.trim()}, ${address.trim()}, ${city.trim()} ${postalCode.trim()}`,
      status: 'Confirmed — Preparing Shipment',
    };
    setLastOrder(order);
    onCompleteOrder(order);
    setStep('confirmed');
  };

  return (
    <div className="fixed inset-0 z-[70] flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"
        onClick={handleClose}
      />
      <aside className="relative w-full max-w-md bg-surface h-full flex flex-col shadow-2xl animate-slide-in-right">
        {/* Header */}
        <div className="flex items-center justify-between px-8 h-20 border-b border-outline-variant/20 shrink-0">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => {
                  setErrorMsg('');
                  setStep('bag');
                }}
                aria-label="Back to bag"
                className="p-1 -ml-1 text-on-surface hover:opacity-60 transition-opacity"
              >
                <ArrowLeft className="w-4 h-4" strokeWidth={1.4} />
              </button>
            )}
            <h2 className="font-headline text-2xl text-primary">
              {step === 'bag' && 'Shopping Bag'}
              {step === 'checkout' && 'Checkout'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="w-10 h-10 -mr-2 flex items-center justify-center text-on-surface hover:opacity-60 transition-opacity"
          >
            <X className="w-5 h-5" strokeWidth={1.3} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          {step === 'confirmed' && lastOrder ? (
            <div className="py-10 space-y-8">
              <div className="w-12 h-12 bg-primary text-on-primary flex items-center justify-center">
                <Check className="w-6 h-6" strokeWidth={1.5} />
              </div>
              <div className="space-y-2">
                <p className="font-label text-[10px] tracking-[0.25em] uppercase text-outline">
                  Order {lastOrder.id}
                </p>
                <h3 className="font-headline text-3xl text-primary leading-tight">
                  Thank you for your curated order.
                </h3>
                <p className="font-body text-sm text-on-surface-variant leading-relaxed pt-2">
                  Preparing express dispatch from our Milan atelier. Your confirmation receipt is saved under Profile.
                </p>
              </div>
              <div className="border-t border-outline-variant/25 pt-6 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="font-label text-[10px] uppercase tracking-[0.15em] text-outline">
                    Delivery
                  </span>
                  <span className="text-right text-on-surface max-w-[220px]">
                    {lastOrder.shippingAddress}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="font-label text-[10px] uppercase tracking-[0.15em] text-outline">
                    Total
                  </span>
                  <span className="tabular-nums text-primary font-medium">
                    {formatPrice(lastOrder.subtotal, true)}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full bg-primary text-on-primary py-4 font-label text-xs uppercase tracking-[0.2em] hover:bg-primary-container transition-colors"
              >
                Continue Exploring
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form id="lumiere-checkout-form" onSubmit={handlePlaceOrder} className="space-y-6">
              <p className="font-label text-[10px] uppercase tracking-[0.2em] text-outline">
                Express Courier Details
              </p>

              <div className="space-y-4">
                <div>
                  <label className="block font-label text-[10px] uppercase tracking-[0.15em] text-on-surface-variant mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Claire Moreau"
                    className="w-full bg-surface-container-lowest border border-outline-variant/50 px-4 py-3 text-sm text-on-surface focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block font-label text-[10px] uppercase tracking-[0.15em] text-on-surface-variant mb-2">
                    Street Address
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="24 Rue de Turenne"
                    className="w-full bg-surface-container-lowest border border-outline-variant/50 px-4 py-3 text-sm text-on-surface focus:border-primary"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block font-label text-[10px] uppercase tracking-[0.15em] text-on-surface-variant mb-2">
                      City
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Paris"
                      className="w-full bg-surface-container-lowest border border-outline-variant/50 px-4 py-3 text-sm text-on-surface focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block font-label text-[10px] uppercase tracking-[0.15em] text-on-surface-variant mb-2">
                      Postal Code
                    </label>
                    <input
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="75003"
                      className="w-full bg-surface-container-lowest border border-outline-variant/50 px-4 py-3 text-sm text-on-surface focus:border-primary"
                    />
                  </div>
                </div>
              </div>

              {errorMsg && (
                <p className="font-body text-xs text-error">{errorMsg}</p>
              )}

              <div className="border-t border-outline-variant/25 pt-5 space-y-2">
                <p className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-3">
                  Summary ({detailedItems.reduce((a, b) => a + b.quantity, 0)} pieces)
                </p>
                {detailedItems.map((entry) => (
                  <div
                    key={`${entry.productId}-${entry.size}`}
                    className="flex justify-between text-xs text-on-surface-variant"
                  >
                    <span className="truncate pr-4">
                      {entry.product.name} · {entry.size} × {entry.quantity}
                    </span>
                    <span className="tabular-nums shrink-0">
                      {formatPrice(entry.product.price * entry.quantity, true)}
                    </span>
                  </div>
                ))}
              </div>
            </form>
          ) : detailedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-20 space-y-6">
              <p className="font-headline text-2xl italic text-on-surface/70">
                Your bag is currently empty.
              </p>
              <p className="font-body text-xs text-outline max-w-[240px] leading-relaxed">
                Explore Collection 004 for monochrome silhouettes tailored in Milan and Paris.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBrowseCollection();
                }}
                className="editorial-underline font-label text-xs uppercase tracking-[0.2em] text-primary py-1"
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-outline-variant/20">
              {detailedItems.map(({ product, size, quantity }) => (
                <li
                  key={`${product.id}-${size}`}
                  className="py-6 first:pt-2 flex gap-5"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenProduct(product.id);
                    }}
                    className="w-20 aspect-[3/4] bg-surface-container shrink-0 overflow-hidden"
                  >
                    <EditorialImage
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <div className="flex-1 flex flex-col justify-between min-w-0">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onOpenProduct(product.id);
                          }}
                          className="font-headline text-lg text-primary text-left leading-snug hover:opacity-70 transition-opacity"
                        >
                          {product.name}
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id, size)}
                          aria-label={`Remove ${product.name}`}
                          className="text-outline hover:text-primary transition-colors p-0.5"
                        >
                          <X className="w-4 h-4" strokeWidth={1.3} />
                        </button>
                      </div>
                      <p className="font-label text-[10px] uppercase tracking-[0.15em] text-outline mt-1">
                        Size {size} · {product.colorLabel}
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="inline-flex items-center border border-outline-variant/40 bg-surface-container-lowest">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, size, -1)}
                          aria-label="Decrease quantity"
                          className="w-8 h-8 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors"
                        >
                          <Minus className="w-3 h-3" strokeWidth={1.5} />
                        </button>
                        <span className="w-8 text-center text-xs tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, size, 1)}
                          aria-label="Increase quantity"
                          className="w-8 h-8 flex items-center justify-center text-on-surface hover:bg-surface-container transition-colors"
                        >
                          <Plus className="w-3 h-3" strokeWidth={1.5} />
                        </button>
                      </div>
                      <span className="font-body text-sm tabular-nums text-primary">
                        {formatPrice(product.price * quantity, true)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {step !== 'confirmed' && detailedItems.length > 0 && (
          <div className="border-t border-outline-variant/25 px-8 py-6 bg-surface space-y-4 shrink-0">
            <div className="space-y-2">
              <div className="flex justify-between items-baseline">
                <span className="font-label text-[10px] uppercase tracking-[0.2em] text-outline">
                  Subtotal
                </span>
                <span className="font-body text-lg tabular-nums text-primary">
                  {formatPrice(subtotal, true)}
                </span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="font-label text-[10px] uppercase tracking-[0.2em] text-outline">
                  Express Shipping
                </span>
                <span className="font-label text-[10px] uppercase tracking-[0.15em] text-on-surface">
                  Complimentary
                </span>
              </div>
            </div>

            {step === 'bag' ? (
              <button
                type="button"
                onClick={() => {
                  setFullName(profile.fullName);
                  setAddress(profile.address);
                  setCity(profile.city);
                  setPostalCode(profile.postalCode);
                  setStep('checkout');
                }}
                className="w-full bg-primary text-on-primary py-5 font-label text-xs uppercase tracking-[0.2em] hover:bg-primary-container transition-colors"
              >
                Proceed to Checkout
              </button>
            ) : (
              <button
                type="submit"
                form="lumiere-checkout-form"
                className="w-full bg-primary text-on-primary py-5 font-label text-xs uppercase tracking-[0.2em] hover:bg-primary-container transition-colors"
              >
                Confirm Order · {formatPrice(subtotal, true)}
              </button>
            )}
          </div>
        )}
      </aside>
    </div>
  );
};
