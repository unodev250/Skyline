import { useState } from 'react';
import {
  ArrowRight,
  Award,
  Building2,
  Check,
  ClipboardCheck,
  Compass,
  FileCheck2,
  FileImage,
  Handshake,
  Home,
  Lightbulb,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import {
  BRAND_INFO,
  CORE_VALUES,
  PROCESS_STEPS,
  SERVICE_CATEGORIES,
  SERVICES,
  VALUATION_PURPOSES,
  type CoreValue,
  type ServiceCategory,
  type ServiceItem,
} from './data/skylineData';
import { SkylineLogo } from './components/SkylineLogo';
import { ArchitecturalHeroVisual } from './components/ArchitecturalHeroVisual';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { FlyerPreviewModal } from './components/FlyerPreviewModal';
import { InquiryForm } from './components/InquiryForm';

function ServiceIcon({ iconKey, className }: { iconKey: ServiceItem['iconKey']; className?: string }) {
  switch (iconKey) {
    case 'valuation':
      return <Home className={className} aria-hidden="true" />;
    case 'home-search':
      return <Compass className={className} aria-hidden="true" />;
    case 'land-search':
      return <MapPin className={className} aria-hidden="true" />;
    case 'development':
      return <Building2 className={className} aria-hidden="true" />;
    case 'sales':
      return <Handshake className={className} aria-hidden="true" />;
    case 'documentation':
      return <FileCheck2 className={className} aria-hidden="true" />;
    case 'management':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'investment':
      return <TrendingUp className={className} aria-hidden="true" />;
  }
}

function ValueIcon({ iconKey, className }: { iconKey: CoreValue['iconKey']; className?: string }) {
  switch (iconKey) {
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'users':
      return <Users className={className} aria-hidden="true" />;
    case 'award':
      return <Award className={className} aria-hidden="true" />;
    case 'lightbulb':
      return <Lightbulb className={className} aria-hidden="true" />;
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>('all');
  const [activePurposeId, setActivePurposeId] = useState<string>(VALUATION_PURPOSES[0].id);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [inquiryServiceId, setInquiryServiceId] = useState<string>('property-valuation');
  const [inquiryPurposeId, setInquiryPurposeId] = useState<string>(VALUATION_PURPOSES[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [flyerModalOpen, setFlyerModalOpen] = useState(false);

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const activePurpose =
    VALUATION_PURPOSES.find((purpose) => purpose.id === activePurposeId) ?? VALUATION_PURPOSES[0];

  const scrollToInquiry = (serviceId: string, purposeId?: string) => {
    setInquiryServiceId(serviceId);
    if (purposeId) {
      setInquiryPurposeId(purposeId);
    }
    setSelectedService(null);
    setMobileMenuOpen(false);
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const navItems = [
    { href: '#valuation', label: 'Valuation' },
    { href: '#services', label: 'Services' },
    { href: '#process', label: 'Process' },
    { href: '#about', label: 'About' },
  ];

  return (
    <div id="top" className="min-h-screen bg-[#F8F7F4] text-[#0D1526]">
      {/* Top Bar Contract: exact 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-[#F8F7F4]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#top"
            className="flex items-center gap-2.5 text-lg font-semibold tracking-tight text-[#0D1526] whitespace-nowrap shrink-0"
          >
            <SkylineLogo variant="light" className="h-7 w-7 shrink-0" />
            <span className="font-display">Skyline Home Ltd</span>
          </a>

          {/* Zone 2: 4 concise single-line text navigation links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3B4559]" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 hover:text-[#0D1526] transition-colors whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-[#B8863B] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action (+ mobile menu toggle on small screens) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToInquiry('property-valuation')}
              className="hidden sm:inline-flex min-h-[40px] items-center justify-center rounded-sm bg-[#0D1526] px-4 py-2 text-xs font-medium text-white hover:bg-[#1A2844] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Request Valuation
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-sm border border-slate-300 text-[#0D1526] hover:bg-white transition-colors cursor-pointer"
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation panel */}
        {mobileMenuOpen && (
          <nav
            className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1"
            aria-label="Mobile navigation"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center px-2 text-sm font-medium text-[#0D1526] hover:bg-[#F8F7F4] rounded-sm transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => scrollToInquiry('property-valuation')}
                className="flex min-h-[44px] w-full items-center justify-center rounded-sm bg-[#0D1526] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1A2844] transition-colors cursor-pointer"
              >
                Request Valuation
              </button>
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* Hero Section: balanced 2-column architectural split */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-stretch">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium text-[#855C1D]">
                Property Valuation · Real Estate Advisory
              </p>

              <h1 className="mt-4 text-[clamp(2.35rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#0D1526] text-balance">
                Your Property.
                <br />
                Our Priority.
              </h1>

              <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#3B4559]">
                {BRAND_INFO.overview}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => scrollToInquiry('property-valuation')}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#0D1526] px-6 py-3 text-sm font-medium text-white hover:bg-[#1A2844] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Request a Valuation</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href="#services"
                  className="inline-flex min-h-[48px] items-center justify-center px-2 py-3 text-sm font-medium text-[#0D1526] underline underline-offset-4 decoration-[#B8863B] hover:text-[#855C1D] transition-colors whitespace-nowrap shrink-0"
                >
                  Explore All 8 Services
                </a>
              </div>

              <div className="mt-10 border-t border-slate-200 pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-[#0D1526]">
                    {BRAND_INFO.pillars.join('  ·  ')}
                  </p>
                  <p className="mt-1 text-sm text-[#5F6A7E]">
                    {BRAND_INFO.pillarStatement}
                  </p>
                </div>
                <a
                  href={BRAND_INFO.phoneHref}
                  className="inline-flex min-h-[42px] items-center gap-2 self-start sm:self-auto rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0D1526] hover:border-[#9F7028] hover:text-[#855C1D] transition-colors whitespace-nowrap shrink-0 tabular-nums"
                >
                  <Phone className="h-4 w-4 text-[#9F7028]" aria-hidden="true" />
                  <span>{BRAND_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ArchitecturalHeroVisual />
            </div>
          </div>
        </section>

        {/* Flagship Spotlight: Property Valuation Practice */}
        <section
          id="valuation"
          className="border-y border-slate-200 bg-white py-16 sm:py-20 lg:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-[#855C1D]">
                  Core Practice · 01
                </p>
                <h2 className="mt-3 text-3xl sm:text-4xl font-semibold leading-tight tracking-tight text-[#0D1526] text-balance">
                  Independent Property Valuation You Can Stand Behind
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[#3B4559]">
                  Skyline Home Ltd delivers thorough, evidence-based valuation of land,
                  residential homes, commercial buildings, and specialized assets. Select a
                  valuation purpose to review what our report covers and what records help get
                  started.
                </p>

                <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200" role="tablist" aria-label="Valuation purposes">
                  {VALUATION_PURPOSES.map((purpose) => {
                    const isActive = purpose.id === activePurpose.id;
                    return (
                      <button
                        key={purpose.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActivePurposeId(purpose.id)}
                        className={`flex min-h-[48px] w-full items-center justify-between gap-4 py-3.5 text-left text-sm transition-colors cursor-pointer ${
                          isActive
                            ? 'font-semibold text-[#0D1526]'
                            : 'font-normal text-[#4E596E] hover:text-[#0D1526]'
                        }`}
                      >
                        <span>{purpose.label}</span>
                        <ArrowRight
                          className={`h-4 w-4 shrink-0 transition-transform ${
                            isActive
                              ? 'text-[#9F7028] translate-x-0.5'
                              : 'text-slate-300'
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div
                  role="tabpanel"
                  className="rounded-sm border border-slate-200 bg-[#F8F7F4] p-6 sm:p-8 lg:p-10"
                >
                  <p className="text-xs font-medium text-[#855C1D]">
                    Valuation Basis · {activePurpose.basis}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#0D1526]">
                    {activePurpose.label}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#3B4559]">
                    {activePurpose.description}
                  </p>

                  <div className="mt-8 grid gap-8 border-t border-slate-200 pt-7 sm:grid-cols-2">
                    <div>
                      <h4 className="text-sm font-semibold text-[#0D1526] mb-3.5">
                        Key Report Deliverables
                      </h4>
                      <ul className="space-y-3">
                        {activePurpose.deliverables.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3B4559]">
                            <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9F7028]" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-[#0D1526] mb-3.5">
                        Documents to Prepare
                      </h4>
                      <ul className="space-y-3">
                        {activePurpose.documentsNeeded.map((doc) => (
                          <li key={doc} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#4E596E]">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B8863B]" aria-hidden="true" />
                            <span>{doc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-200 pt-6">
                    <button
                      type="button"
                      onClick={() => scrollToInquiry('property-valuation', activePurpose.id)}
                      className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#0D1526] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1A2844] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Request {activePurpose.label} Valuation</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* All 8 Services Section */}
        <section id="services" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-slate-200 pb-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#855C1D]">
                Full Service Portfolio · 8 Disciplines
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#0D1526] text-balance">
                Our Services
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#3B4559]">
                From independent land and building valuations to advisory, acquisition,
                documentation, and ongoing asset management. Select any service to inspect
                scope and deliverables.
              </p>
            </div>

            {/* Interactive filter controls */}
            <div
              className="flex flex-wrap items-center gap-1 rounded-sm bg-[#ECE9E1] p-1"
              role="group"
              aria-label="Filter services by category"
            >
              {SERVICE_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => setActiveCategory(category.id)}
                    className={`min-h-[38px] rounded-sm px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-white text-[#0D1526] shadow-xs'
                        : 'text-[#4E596E] hover:text-[#0D1526]'
                    }`}
                  >
                    {category.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => {
              const isFeaturedCard = activeCategory === 'all' && service.featured;
              return (
                <article
                  key={service.id}
                  onClick={() => setSelectedService(service)}
                  className={`group flex flex-col justify-between rounded-sm border p-6 sm:p-7 transition-colors cursor-pointer ${
                    isFeaturedCard
                      ? 'sm:col-span-2 bg-[#0D1526] border-[#1E2C47] text-white hover:border-[#B8863B]'
                      : 'bg-white border-slate-200 text-[#0D1526] hover:border-[#9F7028]'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <p
                        className={`text-xs font-medium tabular-nums ${
                          isFeaturedCard ? 'text-[#D1A356]' : 'text-[#855C1D]'
                        }`}
                      >
                        {service.number} · {service.categoryLabel}
                      </p>
                      <ServiceIcon
                        iconKey={service.iconKey}
                        className={`h-5 w-5 shrink-0 ${
                          isFeaturedCard ? 'text-[#D1A356]' : 'text-[#0D1526]'
                        }`}
                      />
                    </div>

                    <h3
                      className={`mt-5 text-xl font-semibold tracking-tight ${
                        isFeaturedCard ? 'sm:text-2xl text-white' : 'text-[#0D1526]'
                      }`}
                    >
                      {service.title}
                    </h3>

                    <p
                      className={`mt-3 text-sm sm:text-[15px] leading-relaxed ${
                        isFeaturedCard ? 'max-w-xl text-slate-200' : 'text-[#3B4559]'
                      }`}
                    >
                      {service.summary}
                    </p>

                    {isFeaturedCard && (
                      <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 border-t border-[#1E2C47] pt-5">
                        {service.deliverables.slice(0, 4).map((item) => (
                          <li key={item} className="flex items-start gap-2 text-xs leading-relaxed text-slate-200">
                            <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D1A356]" aria-hidden="true" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div
                    className={`mt-6 flex items-center justify-between border-t pt-4 ${
                      isFeaturedCard ? 'border-[#1E2C47]' : 'border-slate-100'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation();
                        setSelectedService(service);
                      }}
                      className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isFeaturedCard
                          ? 'text-[#E2C287] group-hover:text-white'
                          : 'text-[#0D1526] group-hover:text-[#855C1D]'
                      }`}
                    >
                      <span>View Service Details</span>
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Core Values & About Band (Deep Midnight Navy matching flyer) */}
        <section id="about" className="bg-[#0D1526] text-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-[#1E2C47] pb-10">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-[#D1A356]">
                  About Skyline Home Ltd
                </p>
                <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-white text-balance">
                  {BRAND_INFO.motto}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  {BRAND_INFO.overview} Our practice rests on four clear commitments that
                  guide every property valuation, transaction, and advisory assignment.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setFlyerModalOpen(true)}
                className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start lg:self-auto rounded-sm border border-[#32466B] bg-[#15213A] px-5 py-2.5 text-sm font-medium text-[#E2C287] hover:border-[#D1A356] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileImage className="h-4 w-4" aria-hidden="true" />
                <span>View Company Flyer</span>
              </button>
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {CORE_VALUES.map((value) => (
                <div key={value.id} className="space-y-3">
                  <ValueIcon iconKey={value.iconKey} className="h-6 w-6 text-[#D1A356]" />
                  <h3 className="text-lg font-semibold text-white">
                    {value.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Working Process Section */}
        <section id="process" className="border-b border-slate-200 bg-white py-16 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#855C1D]">
                How We Work
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#0D1526] text-balance">
                A Clear Four-Step Assignment Process
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#3B4559]">
                Every valuation, search, or advisory mandate follows a structured workflow so
                you always know what is being reviewed and what comes next.
              </p>
            </div>

            <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((step) => (
                <li key={step.number} className="border-t border-slate-300 pt-5">
                  <p className="font-mono text-sm font-medium text-[#855C1D] tabular-nums">
                    {step.number}
                  </p>
                  <h3 className="mt-3 text-lg font-semibold text-[#0D1526]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#3B4559]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Inquiry & Lead Capture Section */}
        <section id="contact" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#855C1D]">
                Start a Conversation
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#0D1526] text-balance">
                Discuss Your Property Needs
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#3B4559]">
                Whether you require a formal property valuation, land search support,
                feasibility appraisal, title documentation assistance, or property management,
                share your brief to outline the next step.
              </p>

              <div className="mt-8 space-y-5 border-t border-slate-200 pt-7">
                <div>
                  <h3 className="text-sm font-semibold text-[#0D1526]">
                    Call Us Directly
                  </h3>
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="mt-2.5 inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-base font-semibold text-[#0D1526] hover:border-[#9F7028] hover:text-[#855C1D] transition-colors whitespace-nowrap tabular-nums"
                  >
                    <Phone className="h-4 w-4 text-[#9F7028]" aria-hidden="true" />
                    <span>{BRAND_INFO.phoneDisplay}</span>
                  </a>
                </div>

                <div className="border-t border-slate-200 pt-5">
                  <h3 className="text-sm font-semibold text-[#0D1526]">
                    Helpful Details to Include
                  </h3>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#3B4559]">
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9F7028]" aria-hidden="true" />
                      <span>Property type and general location or district</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9F7028]" aria-hidden="true" />
                      <span>Purpose of the valuation or service requested</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9F7028]" aria-hidden="true" />
                      <span>Approximate size or current ownership status</span>
                    </li>
                  </ul>
                </div>

                <div className="border-t border-slate-200 pt-5">
                  <p className="text-sm font-semibold text-[#0D1526]">
                    {BRAND_INFO.tagline}
                  </p>
                  <p className="mt-1 text-sm text-[#5F6A7E]">
                    {BRAND_INFO.pillars.join(' · ')}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <InquiryForm
                selectedServiceId={inquiryServiceId}
                onServiceChange={setInquiryServiceId}
                selectedValuationPurpose={inquiryPurposeId}
                onValuationPurposeChange={setInquiryPurposeId}
              />
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-[#09101D] text-slate-300 border-t border-[#1A263F]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <SkylineLogo variant="dark" className="h-8 w-8 shrink-0" />
                <span className="font-display text-lg font-semibold tracking-tight text-white">
                  Skyline Home Ltd
                </span>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                {BRAND_INFO.tagline} {BRAND_INFO.pillarStatement}
              </p>
              <a
                href={BRAND_INFO.phoneHref}
                className="mt-5 inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-[#E2C287] hover:text-white transition-colors tabular-nums"
              >
                <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{BRAND_INFO.phoneDisplay}</span>
              </a>
            </div>

            <div className="md:col-span-3">
              <h3 className="text-sm font-semibold text-white">Navigation</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-slate-400 hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#contact"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    Request Service
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-4">
              <h3 className="text-sm font-semibold text-white">Services</h3>
              <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="text-left text-slate-400 hover:text-white transition-colors cursor-pointer"
                    >
                      {service.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-[#1A263F] pt-7 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
            <p>© 2026 Skyline Home Ltd. All rights reserved.</p>
            <p>{BRAND_INFO.motto}</p>
          </div>
        </div>
      </footer>

      {/* Service Details Modal */}
      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onRequestService={(serviceId) => scrollToInquiry(serviceId)}
      />

      {/* Original Flyer Lightbox */}
      <FlyerPreviewModal
        isOpen={flyerModalOpen}
        onClose={() => setFlyerModalOpen(false)}
      />
    </div>
  );
}
