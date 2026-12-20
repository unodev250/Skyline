import { useEffect, useState } from 'react';
import { FileImage, X } from 'lucide-react';
import { BRAND_INFO } from '../data/skylineData';

interface FlyerPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FlyerPreviewModal({ isOpen, onClose }: FlyerPreviewModalProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#09101D]/80 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="flyer-modal-title"
    >
      <div
        className="relative w-full max-w-xl max-h-[90vh] flex flex-col overflow-hidden rounded-sm bg-[#0D1526] border border-[#243352] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#1E2C47] px-5 py-4">
          <div className="min-w-0">
            <h3 id="flyer-modal-title" className="text-base font-semibold text-white truncate">
              Skyline Home Ltd — Company Services Flyer
            </h3>
            <p className="text-xs text-slate-300">
              Original service reference sheet
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm text-slate-300 hover:bg-[#1A2844] hover:text-white transition-colors cursor-pointer"
            aria-label="Close flyer preview"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 bg-[#09101D]">
          {imageError ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 rounded-sm border border-[#1E2C47] bg-[#0D1526] p-8 text-center">
              <FileImage className="h-8 w-8 text-[#D1A356]" aria-hidden="true" />
              <p className="text-sm font-medium text-white">Company flyer preview unavailable</p>
              <p className="max-w-xs text-xs text-slate-400">
                All eight services and brand details from the flyer are presented across this website.
              </p>
            </div>
          ) : (
            <img
              src={BRAND_INFO.flyerAssetPath}
              alt="Skyline Home Ltd original company services flyer showing all eight real estate and valuation services"
              referrerPolicy="no-referrer"
              onError={() => setImageError(true)}
              className="mx-auto w-full max-h-[72vh] object-contain rounded-sm"
            />
          )}
        </div>
      </div>
    </div>
  );
}
