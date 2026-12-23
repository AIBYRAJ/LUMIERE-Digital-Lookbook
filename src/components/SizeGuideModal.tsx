import React from 'react';
import { X } from 'lucide-react';

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SIZE_ROWS = [
  { size: 'XS', fr: '34', bust: '82 cm', waist: '64 cm', hip: '90 cm' },
  { size: 'S', fr: '36', bust: '86 cm', waist: '68 cm', hip: '94 cm' },
  { size: 'M', fr: '38', bust: '90 cm', waist: '72 cm', hip: '98 cm' },
  { size: 'L', fr: '40', bust: '94 cm', waist: '76 cm', hip: '102 cm' },
];

export const SizeGuideModal: React.FC<SizeGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Size guide"
    >
      <div
        className="absolute inset-0 bg-black/35 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div className="relative bg-surface w-full max-w-lg p-8 md:p-10 shadow-2xl animate-slide-in-up">
        <div className="flex items-start justify-between pb-6 border-b border-outline-variant/25">
          <div>
            <p className="font-label text-[10px] uppercase tracking-[0.25em] text-outline mb-2">
              Atelier Measurements
            </p>
            <h3 className="font-headline text-3xl text-primary">Size Guide</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close size guide"
            className="w-10 h-10 -mr-2 flex items-center justify-center text-on-surface hover:opacity-60 transition-opacity"
          >
            <X className="w-5 h-5" strokeWidth={1.3} />
          </button>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-outline-variant/30">
                <th className="py-3 font-label text-[10px] uppercase tracking-[0.15em] text-outline font-normal">
                  Size
                </th>
                <th className="py-3 font-label text-[10px] uppercase tracking-[0.15em] text-outline font-normal">
                  FR / EU
                </th>
                <th className="py-3 font-label text-[10px] uppercase tracking-[0.15em] text-outline font-normal">
                  Bust
                </th>
                <th className="py-3 font-label text-[10px] uppercase tracking-[0.15em] text-outline font-normal">
                  Waist
                </th>
                <th className="py-3 font-label text-[10px] uppercase tracking-[0.15em] text-outline font-normal">
                  Hip
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/20 text-sm tabular-nums">
              {SIZE_ROWS.map((row) => (
                <tr key={row.size}>
                  <td className="py-4 font-medium text-primary">{row.size}</td>
                  <td className="py-4 text-on-surface-variant">{row.fr}</td>
                  <td className="py-4 text-on-surface-variant">{row.bust}</td>
                  <td className="py-4 text-on-surface-variant">{row.waist}</td>
                  <td className="py-4 text-on-surface-variant">{row.hip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="mt-6 font-body text-xs text-on-surface-variant leading-relaxed">
          Bias-cut silk garments drape slightly closer through the hip while outerwear is tailored for architectural layering. For personal styling guidance, select your standard European size.
        </p>

        <button
          type="button"
          onClick={onClose}
          className="mt-8 w-full bg-primary text-on-primary py-4 font-label text-xs uppercase tracking-[0.2em] hover:bg-primary-container transition-colors"
        >
          Close Guide
        </button>
      </div>
    </div>
  );
};
