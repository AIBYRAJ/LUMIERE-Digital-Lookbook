import React from 'react';
import { X } from 'lucide-react';
import {
  CategorySlug,
  ColorFilter,
  FabricFilter,
  FilterState,
  ProductSize,
} from '../types';

interface FilterDrawerProps {
  isOpen: boolean;
  filters: FilterState;
  matchCount: number;
  onClose: () => void;
  onChange: (next: FilterState) => void;
  onReset: () => void;
}

const CATEGORY_OPTIONS: Array<{ value: CategorySlug; label: string }> = [
  { value: 'all', label: 'All Pieces' },
  { value: 'dresses', label: 'Dresses' },
  { value: 'outerwear', label: 'Outerwear' },
  { value: 'tailoring', label: 'Tailoring' },
  { value: 'accessories', label: 'Accessories' },
  { value: 'footwear', label: 'Footwear' },
];

const SIZE_OPTIONS: Array<'ALL' | ProductSize> = ['ALL', 'XS', 'S', 'M', 'L', 'OS'];

const COLOR_OPTIONS: Array<{ value: ColorFilter; label: string; swatch: string }> = [
  { value: 'ALL', label: 'All', swatch: 'linear-gradient(135deg, #000000 50%, #e8e8e8 50%)' },
  { value: 'MONO', label: 'Mono', swatch: '#474747' },
  { value: 'OBSIDIAN', label: 'Obsidian', swatch: '#000000' },
  { value: 'GRAPHITE', label: 'Graphite', swatch: '#5f5e5e' },
  { value: 'CHALK', label: 'Chalk', swatch: '#e8e8e8' },
];

const FABRIC_OPTIONS: Array<{ value: FabricFilter; label: string }> = [
  { value: 'ALL', label: 'All Fabrics' },
  { value: 'WOOL', label: 'Wool' },
  { value: 'SILK', label: 'Silk' },
  { value: 'LEATHER', label: 'Leather' },
  { value: 'COTTON', label: 'Cotton' },
  { value: 'CANVAS', label: 'Canvas' },
];

const SORT_OPTIONS: Array<{ value: FilterState['sortBy']; label: string }> = [
  { value: 'editorial', label: 'Editorial Order' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

export const FilterDrawer: React.FC<FilterDrawerProps> = ({
  isOpen,
  filters,
  matchCount,
  onClose,
  onChange,
  onReset,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex justify-end" role="dialog" aria-modal="true" aria-label="Filter collection">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <aside className="relative w-full max-w-sm bg-surface h-full flex flex-col shadow-2xl animate-slide-in-right">
        <div className="flex items-center justify-between px-8 h-20 border-b border-outline-variant/20 shrink-0">
          <h2 className="font-headline text-2xl text-primary">Refine</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="w-10 h-10 -mr-2 flex items-center justify-center text-on-surface hover:opacity-60 transition-opacity"
          >
            <X className="w-5 h-5" strokeWidth={1.3} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-8 py-8 space-y-10">
          {/* Category */}
          <div>
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-4">
              Category
            </p>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORY_OPTIONS.map((opt) => {
                const active = filters.category === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChange({ ...filters, category: opt.value })}
                    className={`py-3 px-3 text-xs font-label border text-left transition-colors whitespace-nowrap truncate ${
                      active
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-lowest text-on-surface border-outline-variant/40 hover:border-primary'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size */}
          <div>
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-4">
              Size
            </p>
            <div className="grid grid-cols-3 gap-2">
              {SIZE_OPTIONS.map((size) => {
                const active = filters.size === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => onChange({ ...filters, size })}
                    className={`py-3 text-xs font-label border transition-colors ${
                      active
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-lowest text-on-surface border-outline-variant/40 hover:border-primary'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Color */}
          <div>
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-4">
              Palette
            </p>
            <div className="flex flex-wrap gap-2">
              {COLOR_OPTIONS.map((opt) => {
                const active = filters.color === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChange({ ...filters, color: opt.value })}
                    className={`flex items-center gap-2.5 py-2.5 px-3.5 text-xs font-label border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-lowest text-on-surface border-outline-variant/40 hover:border-primary'
                    }`}
                  >
                    <span
                      className="w-3 h-3 border border-outline-variant/50 shrink-0"
                      style={{ background: opt.swatch }}
                    />
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fabric */}
          <div>
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-4">
              Fabric
            </p>
            <div className="grid grid-cols-2 gap-2">
              {FABRIC_OPTIONS.map((opt) => {
                const active = filters.fabric === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChange({ ...filters, fabric: opt.value })}
                    className={`py-3 px-3 text-xs font-label border text-left transition-colors ${
                      active
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-container-lowest text-on-surface border-outline-variant/40 hover:border-primary'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sort */}
          <div>
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-4">
              Order
            </p>
            <div className="flex flex-col divide-y divide-outline-variant/20 border-t border-b border-outline-variant/20">
              {SORT_OPTIONS.map((opt) => {
                const active = filters.sortBy === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChange({ ...filters, sortBy: opt.value })}
                    className={`py-3.5 text-left text-xs font-label tracking-wider uppercase flex justify-between items-center transition-colors ${
                      active ? 'text-primary font-medium' : 'text-outline hover:text-primary'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {active && <span className="w-2 h-2 bg-primary" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-outline-variant/25 px-8 py-6 bg-surface flex items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={onReset}
            className="editorial-underline font-label text-[10px] uppercase tracking-[0.2em] text-primary py-2 shrink-0"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={onClose}
            className="flex-1 bg-primary text-on-primary py-4 font-label text-xs uppercase tracking-[0.2em] hover:bg-primary-container transition-colors whitespace-nowrap tabular-nums"
          >
            Show {matchCount} {matchCount === 1 ? 'Item' : 'Items'}
          </button>
        </div>
      </aside>
    </div>
  );
};
