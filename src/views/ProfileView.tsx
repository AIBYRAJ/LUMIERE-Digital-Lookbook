import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { OrderRecord, ProductSize, ProfileData } from '../types';
import { formatPrice } from '../data/catalog';
import { EditorialImage } from '../components/EditorialImage';

interface ProfileViewProps {
  profile: ProfileData;
  orders: OrderRecord[];
  wishlistCount: number;
  onSaveProfile: (next: ProfileData) => void;
  onOpenWishlist: () => void;
  onOpenCollection: () => void;
  onOpenProduct: (productId: string) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  orders,
  wishlistCount,
  onSaveProfile,
  onOpenWishlist,
  onOpenCollection,
  onOpenProduct,
}) => {
  const [form, setForm] = useState<ProfileData>(profile);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProfile(form);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="pt-24 pb-32 px-6 max-w-screen-xl mx-auto animate-fade-in-up">
      <header className="mb-16">
        <p className="font-label text-[0.6875rem] uppercase tracking-[0.2em] text-outline mb-4">
          Private Client
        </p>
        <h2 className="font-headline text-5xl md:text-6xl leading-tight text-primary">
          Profile
        </h2>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-16 lg:gap-x-16">
        {/* Left: Client Details Form */}
        <section className="lg:col-span-7">
          <div className="border-t border-outline-variant/25 pt-8">
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-8">
              Atelier Preferences & Delivery
            </p>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-label text-[10px] uppercase tracking-[0.15em] text-on-surface-variant mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full bg-surface-container-lowest border border-outline-variant/50 px-4 py-3 text-sm text-on-surface focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block font-label text-[10px] uppercase tracking-[0.15em] text-on-surface-variant mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-surface-container-lowest border border-outline-variant/50 px-4 py-3 text-sm text-on-surface focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-label text-[10px] uppercase tracking-[0.15em] text-on-surface-variant mb-2">
                    Telephone
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-surface-container-lowest border border-outline-variant/50 px-4 py-3 text-sm text-on-surface focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block font-label text-[10px] uppercase tracking-[0.15em] text-on-surface-variant mb-2">
                    Preferred Size
                  </label>
                  <select
                    value={form.preferredSize}
                    onChange={(e) =>
                      setForm({ ...form, preferredSize: e.target.value as ProductSize })
                    }
                    className="w-full bg-surface-container-lowest border border-outline-variant/50 px-4 py-3 text-sm text-on-surface focus:border-primary"
                  >
                    <option value="XS">XS</option>
                    <option value="S">S</option>
                    <option value="M">M</option>
                    <option value="L">L</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-label text-[10px] uppercase tracking-[0.15em] text-on-surface-variant mb-2">
                  Street Address
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full bg-surface-container-lowest border border-outline-variant/50 px-4 py-3 text-sm text-on-surface focus:border-primary"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block font-label text-[10px] uppercase tracking-[0.15em] text-on-surface-variant mb-2">
                    City
                  </label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full bg-surface-container-lowest border border-outline-variant/50 px-4 py-3 text-sm text-on-surface focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block font-label text-[10px] uppercase tracking-[0.15em] text-on-surface-variant mb-2">
                    Postal Code
                  </label>
                  <input
                    type="text"
                    value={form.postalCode}
                    onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                    className="w-full bg-surface-container-lowest border border-outline-variant/50 px-4 py-3 text-sm text-on-surface focus:border-primary"
                  />
                </div>
              </div>

              <div className="pt-4">
                <button
                  type="submit"
                  className="bg-primary text-on-primary px-10 py-4 font-label text-xs uppercase tracking-[0.2em] hover:bg-primary-container transition-colors inline-flex items-center gap-2"
                >
                  {savedNotice ? (
                    <>
                      <Check className="w-4 h-4" strokeWidth={1.6} />
                      <span>Preferences Saved</span>
                    </>
                  ) : (
                    <span>Save Details</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* Right: Quick Access & Orders */}
        <section className="lg:col-span-5 space-y-12">
          <div className="border-t border-outline-variant/25 pt-8 space-y-4">
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-4">
              Quick Access
            </p>
            <button
              type="button"
              onClick={onOpenWishlist}
              className="w-full py-4 border-b border-outline-variant/25 flex items-center justify-between group"
            >
              <span className="font-headline text-xl text-primary">
                Saved Wishlist
              </span>
              <span className="inline-flex items-center gap-3 font-label text-xs tabular-nums text-outline group-hover:text-primary transition-colors">
                {wishlistCount} {wishlistCount === 1 ? 'Piece' : 'Pieces'}
                <ArrowRight className="w-4 h-4" strokeWidth={1.3} />
              </span>
            </button>
            <button
              type="button"
              onClick={onOpenCollection}
              className="w-full py-4 border-b border-outline-variant/25 flex items-center justify-between group"
            >
              <span className="font-headline text-xl text-primary">
                Collection 004
              </span>
              <span className="inline-flex items-center gap-3 font-label text-xs text-outline group-hover:text-primary transition-colors">
                Explore
                <ArrowRight className="w-4 h-4" strokeWidth={1.3} />
              </span>
            </button>
          </div>

          <div className="border-t border-outline-variant/25 pt-8">
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-6">
              Order Archive
            </p>
            {orders.length === 0 ? (
              <p className="font-body text-sm text-on-surface-variant leading-relaxed">
                No orders placed yet. Pieces confirmed through your shopping bag will appear here with dispatch summaries.
              </p>
            ) : (
              <div className="space-y-8">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="border-b border-outline-variant/25 pb-6 space-y-4"
                  >
                    <div className="flex justify-between items-baseline">
                      <span className="font-label text-xs uppercase tracking-[0.15em] text-primary">
                        {order.id}
                      </span>
                      <span className="font-body text-xs text-outline">
                        {order.date}
                      </span>
                    </div>
                    <p className="font-label text-[10px] uppercase tracking-[0.15em] text-on-surface-variant">
                      {order.status}
                    </p>
                    <div className="space-y-3">
                      {order.items.map((item) => (
                        <button
                          key={`${order.id}-${item.productId}-${item.size}`}
                          type="button"
                          onClick={() => onOpenProduct(item.productId)}
                          className="w-full flex items-center gap-4 text-left hover:opacity-75 transition-opacity"
                        >
                          <div className="w-12 aspect-[3/4] bg-surface-container shrink-0 overflow-hidden">
                            <EditorialImage
                              src={item.image}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-headline text-base text-primary truncate">
                              {item.name}
                            </p>
                            <p className="font-label text-[10px] uppercase tracking-widest text-outline">
                              Size {item.size} × {item.quantity}
                            </p>
                          </div>
                          <span className="font-body text-sm tabular-nums text-primary shrink-0">
                            {formatPrice(item.price * item.quantity, true)}
                          </span>
                        </button>
                      ))}
                    </div>
                    <div className="flex justify-between pt-2 text-sm">
                      <span className="font-label text-[10px] uppercase tracking-[0.15em] text-outline">
                        Total
                      </span>
                      <span className="tabular-nums text-primary font-medium">
                        {formatPrice(order.subtotal, true)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
