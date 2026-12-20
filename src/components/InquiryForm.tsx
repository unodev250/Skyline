import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Phone, Trash2 } from 'lucide-react';
import { BRAND_INFO, SERVICES, VALUATION_PURPOSES } from '../data/skylineData';

interface InquiryFormProps {
  selectedServiceId: string;
  onServiceChange: (serviceId: string) => void;
  selectedValuationPurpose: string;
  onValuationPurposeChange: (purposeId: string) => void;
}

interface SavedInquiry {
  referenceId: string;
  submittedAt: string;
  fullName: string;
  email: string;
  phone: string;
  serviceTitle: string;
  propertyType: string;
  valuationPurpose?: string;
  location: string;
  details: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  location?: string;
  details?: string;
}

const STORAGE_KEY = 'skyline_home_saved_inquiries_v1';

const PROPERTY_TYPES = [
  'Residential Home / Apartment',
  'Commercial Building / Office',
  'Vacant Land / Plot',
  'Mixed-Use Property',
  'Agricultural Land',
  'Development Project',
  'Other Property Type',
];

function loadSavedInquiries(): SavedInquiry[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function InquiryForm({
  selectedServiceId,
  onServiceChange,
  selectedValuationPurpose,
  onValuationPurposeChange,
}: InquiryFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [propertyType, setPropertyType] = useState(PROPERTY_TYPES[0]);
  const [location, setLocation] = useState('');
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [latestReceipt, setLatestReceipt] = useState<SavedInquiry | null>(null);
  const [savedInquiries, setSavedInquiries] = useState<SavedInquiry[]>(() =>
    loadSavedInquiries()
  );
  const [showSavedList, setShowSavedList] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedInquiries));
    } catch {
      // Ignore storage quota issues gracefully.
    }
  }, [savedInquiries]);

  const isValuation = selectedServiceId === 'property-valuation';

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (phone.trim().length > 0 && phone.trim().replace(/\D/g, '').length < 7) {
      next.phone = 'Please enter a valid phone number or leave it blank.';
    }
    if (location.trim().length < 2) {
      next.location = 'Please provide the property area, city, or district.';
    }
    if (details.trim().length < 10) {
      next.details = 'Please briefly describe your request (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const matchedService = SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];
    const matchedPurpose = isValuation
      ? VALUATION_PURPOSES.find((p) => p.id === selectedValuationPurpose)?.label
      : undefined;

    const code = Math.floor(1000 + Math.random() * 9000);
    const receipt: SavedInquiry = {
      referenceId: `SHL-${code}`,
      submittedAt: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      }),
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      serviceTitle: matchedService.title,
      propertyType,
      valuationPurpose: matchedPurpose,
      location: location.trim(),
      details: details.trim(),
    };

    setSavedInquiries((prev) => [receipt, ...prev].slice(0, 10));
    setLatestReceipt(receipt);
    setFullName('');
    setEmail('');
    setPhone('');
    setLocation('');
    setDetails('');
    setErrors({});
  };

  const handleDeleteSaved = (referenceId: string) => {
    setSavedInquiries((prev) => prev.filter((item) => item.referenceId !== referenceId));
    if (latestReceipt?.referenceId === referenceId) {
      setLatestReceipt(null);
    }
  };

  if (latestReceipt) {
    return (
      <div className="rounded-sm border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#855C1D]" aria-hidden="true" />
          <div>
            <p className="text-xs font-medium text-[#855C1D] tabular-nums">
              Reference {latestReceipt.referenceId} · {latestReceipt.submittedAt}
            </p>
            <h3 className="mt-1 text-2xl font-semibold tracking-tight text-[#0D1526]">
              Request Recorded
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#3B4559]">
              Thank you, {latestReceipt.fullName}. Your inquiry for{' '}
              <strong className="font-semibold text-[#0D1526]">
                {latestReceipt.serviceTitle}
              </strong>{' '}
              has been saved locally in this browser preview. For immediate assistance,
              call us directly at{' '}
              <a
                href={BRAND_INFO.phoneHref}
                className="inline-flex items-center gap-1 font-semibold text-[#855C1D] underline underline-offset-4 hover:text-[#0D1526] tabular-nums"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{BRAND_INFO.phoneDisplay}</span>
              </a>
              .
            </p>
          </div>
        </div>

        <dl className="mt-6 grid gap-4 border-t border-slate-200 pt-6 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-xs text-[#5F6A7E]">Service</dt>
            <dd className="mt-1 font-medium text-[#0D1526]">{latestReceipt.serviceTitle}</dd>
          </div>
          {latestReceipt.valuationPurpose && (
            <div>
              <dt className="text-xs text-[#5F6A7E]">Valuation Purpose</dt>
              <dd className="mt-1 font-medium text-[#0D1526]">{latestReceipt.valuationPurpose}</dd>
            </div>
          )}
          <div>
            <dt className="text-xs text-[#5F6A7E]">Property Type</dt>
            <dd className="mt-1 font-medium text-[#0D1526]">{latestReceipt.propertyType}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#5F6A7E]">Location</dt>
            <dd className="mt-1 font-medium text-[#0D1526]">{latestReceipt.location}</dd>
          </div>
          <div>
            <dt className="text-xs text-[#5F6A7E]">Reply Email</dt>
            <dd className="mt-1 font-medium text-[#0D1526]">{latestReceipt.email}</dd>
          </div>
          {latestReceipt.phone && (
            <div>
              <dt className="text-xs text-[#5F6A7E]">Phone</dt>
              <dd className="mt-1 font-medium text-[#0D1526] tabular-nums">{latestReceipt.phone}</dd>
            </div>
          )}
        </dl>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-6">
          <button
            type="button"
            onClick={() => setLatestReceipt(null)}
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#0D1526] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#1A2844] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Submit Another Request
          </button>
          <button
            type="button"
            onClick={() => {
              setLatestReceipt(null);
              setShowSavedList(true);
            }}
            className="inline-flex min-h-[44px] items-center justify-center rounded-sm border border-slate-300 px-5 py-2.5 text-sm font-medium text-[#0D1526] hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            View Saved Requests ({savedInquiries.length})
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-sm border border-slate-200 bg-white p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-5 mb-6">
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-[#0D1526]">
            {showSavedList ? 'Saved Local Inquiries' : 'Request a Valuation or Consultation'}
          </h3>
          <p className="mt-1 text-sm text-[#5F6A7E]">
            {showSavedList
              ? 'Stored locally in this browser for review.'
              : 'Share your property details to outline scope and next steps.'}
          </p>
        </div>
        {savedInquiries.length > 0 && (
          <button
            type="button"
            onClick={() => setShowSavedList((prev) => !prev)}
            className="text-xs font-medium text-[#855C1D] underline underline-offset-4 hover:text-[#0D1526] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showSavedList
              ? 'Back to Request Form'
              : `Saved Requests (${savedInquiries.length})`}
          </button>
        )}
      </div>

      {showSavedList ? (
        <div className="space-y-4">
          {savedInquiries.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#5F6A7E]">
              No requests saved yet.
            </p>
          ) : (
            <ul className="divide-y divide-slate-200">
              {savedInquiries.map((entry) => (
                <li key={entry.referenceId} className="py-4 first:pt-0 last:pb-0">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs text-[#5F6A7E] tabular-nums">
                        {entry.referenceId} · {entry.submittedAt}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-[#0D1526]">
                        {entry.serviceTitle}
                        {entry.valuationPurpose ? ` — ${entry.valuationPurpose}` : ''}
                      </p>
                      <p className="mt-0.5 text-sm text-[#3B4559]">
                        {entry.fullName} · {entry.location}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#5F6A7E]">
                        {entry.details}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteSaved(entry.referenceId)}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm text-slate-400 hover:bg-slate-100 hover:text-red-700 transition-colors cursor-pointer"
                      aria-label={`Remove inquiry ${entry.referenceId}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="inquiry-name" className="block text-sm font-medium text-[#0D1526]">
                Full Name
              </label>
              <input
                id="inquiry-name"
                name="fullName"
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value);
                  if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                }}
                placeholder="Enter your full name"
                className={`mt-1.5 block w-full min-h-[44px] rounded-sm border bg-white px-3.5 py-2.5 text-sm text-[#0D1526] placeholder:text-slate-400 transition-colors ${
                  errors.fullName
                    ? 'border-red-600 focus:border-red-600'
                    : 'border-slate-300 focus:border-[#0D1526]'
                }`}
                aria-invalid={Boolean(errors.fullName)}
                aria-describedby={errors.fullName ? 'error-name' : undefined}
              />
              {errors.fullName && (
                <p id="error-name" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.fullName}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="inquiry-email" className="block text-sm font-medium text-[#0D1526]">
                Email Address
              </label>
              <input
                id="inquiry-email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="you@example.com"
                className={`mt-1.5 block w-full min-h-[44px] rounded-sm border bg-white px-3.5 py-2.5 text-sm text-[#0D1526] placeholder:text-slate-400 transition-colors ${
                  errors.email
                    ? 'border-red-600 focus:border-red-600'
                    : 'border-slate-300 focus:border-[#0D1526]'
                }`}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'error-email' : undefined}
              />
              {errors.email && (
                <p id="error-email" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.email}</span>
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="inquiry-phone" className="block text-sm font-medium text-[#0D1526]">
                Phone Number <span className="font-normal text-[#5F6A7E]">(Optional)</span>
              </label>
              <input
                id="inquiry-phone"
                name="phone"
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder="Include country or area code"
                className={`mt-1.5 block w-full min-h-[44px] rounded-sm border bg-white px-3.5 py-2.5 text-sm text-[#0D1526] placeholder:text-slate-400 transition-colors ${
                  errors.phone
                    ? 'border-red-600 focus:border-red-600'
                    : 'border-slate-300 focus:border-[#0D1526]'
                }`}
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'error-phone' : undefined}
              />
              {errors.phone && (
                <p id="error-phone" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="inquiry-service" className="block text-sm font-medium text-[#0D1526]">
                Service Required
              </label>
              <select
                id="inquiry-service"
                name="service"
                value={selectedServiceId}
                onChange={(e) => onServiceChange(e.target.value)}
                className="mt-1.5 block w-full min-h-[44px] rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0D1526] focus:border-[#0D1526]"
              >
                {SERVICES.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="inquiry-type" className="block text-sm font-medium text-[#0D1526]">
                Property Type
              </label>
              <select
                id="inquiry-type"
                name="propertyType"
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                className="mt-1.5 block w-full min-h-[44px] rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0D1526] focus:border-[#0D1526]"
              >
                {PROPERTY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            {isValuation ? (
              <div>
                <label htmlFor="inquiry-purpose" className="block text-sm font-medium text-[#0D1526]">
                  Valuation Purpose
                </label>
                <select
                  id="inquiry-purpose"
                  name="valuationPurpose"
                  value={selectedValuationPurpose}
                  onChange={(e) => onValuationPurposeChange(e.target.value)}
                  className="mt-1.5 block w-full min-h-[44px] rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0D1526] focus:border-[#0D1526]"
                >
                  {VALUATION_PURPOSES.map((purpose) => (
                    <option key={purpose.id} value={purpose.id}>
                      {purpose.label}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <label htmlFor="inquiry-location" className="block text-sm font-medium text-[#0D1526]">
                  Property Location
                </label>
                <input
                  id="inquiry-location"
                  name="location"
                  type="text"
                  value={location}
                  onChange={(e) => {
                    setLocation(e.target.value);
                    if (errors.location) setErrors((prev) => ({ ...prev, location: undefined }));
                  }}
                  placeholder="City, district, or neighborhood"
                  className={`mt-1.5 block w-full min-h-[44px] rounded-sm border bg-white px-3.5 py-2.5 text-sm text-[#0D1526] placeholder:text-slate-400 transition-colors ${
                    errors.location
                      ? 'border-red-600 focus:border-red-600'
                      : 'border-slate-300 focus:border-[#0D1526]'
                  }`}
                  aria-invalid={Boolean(errors.location)}
                  aria-describedby={errors.location ? 'error-location' : undefined}
                />
                {errors.location && (
                  <p id="error-location" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.location}</span>
                  </p>
                )}
              </div>
            )}
          </div>

          {isValuation && (
            <div>
              <label htmlFor="inquiry-location" className="block text-sm font-medium text-[#0D1526]">
                Property Location
              </label>
              <input
                id="inquiry-location"
                name="location"
                type="text"
                value={location}
                onChange={(e) => {
                  setLocation(e.target.value);
                  if (errors.location) setErrors((prev) => ({ ...prev, location: undefined }));
                }}
                placeholder="City, district, neighborhood, or plot reference"
                className={`mt-1.5 block w-full min-h-[44px] rounded-sm border bg-white px-3.5 py-2.5 text-sm text-[#0D1526] placeholder:text-slate-400 transition-colors ${
                  errors.location
                    ? 'border-red-600 focus:border-red-600'
                    : 'border-slate-300 focus:border-[#0D1526]'
                }`}
                aria-invalid={Boolean(errors.location)}
                aria-describedby={errors.location ? 'error-location' : undefined}
              />
              {errors.location && (
                <p id="error-location" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.location}</span>
                </p>
              )}
            </div>
          )}

          <div>
            <label htmlFor="inquiry-details" className="block text-sm font-medium text-[#0D1526]">
              Brief Project or Property Details
            </label>
            <textarea
              id="inquiry-details"
              name="details"
              rows={4}
              value={details}
              onChange={(e) => {
                setDetails(e.target.value);
                if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }));
              }}
              placeholder="Outline approximate size, current use, timeline, or specific questions..."
              className={`mt-1.5 block w-full rounded-sm border bg-white px-3.5 py-2.5 text-sm text-[#0D1526] placeholder:text-slate-400 transition-colors resize-y ${
                errors.details
                  ? 'border-red-600 focus:border-red-600'
                  : 'border-slate-300 focus:border-[#0D1526]'
              }`}
              aria-invalid={Boolean(errors.details)}
              aria-describedby={errors.details ? 'error-details' : undefined}
            />
            {errors.details && (
              <p id="error-details" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{errors.details}</span>
              </p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
            <p className="text-xs text-[#5F6A7E]">
              Inquiries are stored locally in this preview. No external data is transmitted.
            </p>
            <button
              type="submit"
              className="inline-flex min-h-[46px] items-center justify-center rounded-sm bg-[#0D1526] px-7 py-3 text-sm font-medium text-white hover:bg-[#1A2844] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Send Service Request
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
