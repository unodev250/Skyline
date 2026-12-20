import { useEffect } from 'react';
import { ArrowRight, Check, FileText, Phone, X } from 'lucide-react';
import { BRAND_INFO, type ServiceItem } from '../data/skylineData';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onRequestService: (serviceId: string) => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onRequestService,
}: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;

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
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#09101D]/70 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-sm bg-white border border-slate-200 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-slate-200 bg-white px-6 py-5 sm:px-8">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#855C1D] tabular-nums">
              {service.number} · {service.categoryLabel}
            </p>
            <h3
              id="service-modal-title"
              className="mt-1.5 text-2xl font-semibold tracking-tight text-[#0D1526]"
            >
              {service.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm text-slate-600 hover:bg-slate-100 hover:text-[#0D1526] transition-colors cursor-pointer"
            aria-label="Close service details"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-6 py-6 sm:px-8 sm:py-7 space-y-7">
          <p className="text-base leading-relaxed text-[#3B4559]">
            {service.detailedOverview}
          </p>

          <div className="border-t border-slate-200 pt-6">
            <h4 className="text-sm font-semibold text-[#0D1526] mb-3.5">
              What You Receive
            </h4>
            <ul className="grid gap-3 sm:grid-cols-2">
              {service.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3B4559]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9F7028]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6 border-t border-slate-200 pt-6 sm:grid-cols-2">
            <div>
              <h4 className="text-sm font-semibold text-[#0D1526] mb-3">
                Typical Documents Helpful
              </h4>
              <ul className="space-y-2.5">
                {service.typicalDocuments.map((doc) => (
                  <li key={doc} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4E596E]">
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-[#0D1526] mb-3">
                Ideal For
              </h4>
              <ul className="space-y-2.5">
                {service.idealFor.map((audience) => (
                  <li key={audience} className="text-sm leading-relaxed text-[#4E596E]">
                    {audience}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-slate-200 pt-6">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={BRAND_INFO.phoneHref}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-slate-300 px-4 py-2.5 text-sm font-medium text-[#0D1526] hover:border-[#9F7028] hover:text-[#855C1D] transition-colors whitespace-nowrap shrink-0 tabular-nums"
              >
                <Phone className="h-4 w-4 text-[#9F7028]" aria-hidden="true" />
                <span>{BRAND_INFO.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] items-center justify-center px-3 py-2.5 text-sm font-medium text-[#4E596E] hover:text-[#0D1526] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Close
              </button>
            </div>
            <button
              type="button"
              onClick={() => onRequestService(service.id)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#0D1526] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#1A2844] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Inquire About This Service</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
