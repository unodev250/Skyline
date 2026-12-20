export type ServiceCategory =
  | 'all'
  | 'valuation'
  | 'advisory'
  | 'transactions'
  | 'management';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  detailedOverview: string;
  featured?: boolean;
  deliverables: string[];
  typicalDocuments: string[];
  idealFor: string[];
  iconKey:
    | 'home-search'
    | 'valuation'
    | 'sales'
    | 'management'
    | 'land-search'
    | 'development'
    | 'documentation'
    | 'investment';
}

export interface ValuationPurpose {
  id: string;
  label: string;
  basis: string;
  description: string;
  deliverables: string[];
  documentsNeeded: string[];
}

export interface CoreValue {
  id: string;
  title: string;
  description: string;
  iconKey: 'shield' | 'users' | 'award' | 'lightbulb';
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const BRAND_INFO = {
  name: 'Skyline Home Ltd',
  tagline: 'Your Property. Our Priority.',
  motto: 'Building Trust. Creating Value. Elevating Lives.',
  pillars: ['Professional', 'Reliable', 'Transparent'] as const,
  pillarStatement:
    'Building better futures through smart property decisions.',
  overview:
    'Skyline Home Ltd is a professional real estate company providing trusted and innovative property solutions. We are committed to excellence, integrity and delivering value to our clients.',
  flyerAssetPath: '/assets/aistudio/IMG-20261212-WA0015_c4229e08.jpg',
  phoneDisplay: '0783444321',
  phoneHref: 'tel:0783444321',
};

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'valuation', label: 'Valuation & Appraisal' },
  { id: 'advisory', label: 'Advisory & Strategy' },
  { id: 'transactions', label: 'Sales & Documentation' },
  { id: 'management', label: 'Property Management' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'property-valuation',
    number: '01',
    title: 'Property Valuation',
    category: 'valuation',
    categoryLabel: 'Valuation & Appraisal',
    summary:
      'Professional valuation of land, buildings and other properties for various purposes.',
    detailedOverview:
      'Our core discipline delivers objective, defensible property valuations supported by physical site inspection, comparable market evidence, construction cost analysis, and clear methodology. Every report is structured for banks, courts, auditors, investors, or private owners.',
    featured: true,
    deliverables: [
      'Comprehensive written valuation report with photographic record',
      'Market value, forced sale, or reinstatement cost assessments',
      'Comparable market evidence and location analysis',
      'Physical condition and building measurement summary',
    ],
    typicalDocuments: [
      'Property title or land registration certificate',
      'Site survey plan or architectural drawings',
      'Existing tenancy schedule (for income-producing assets)',
      'Owner identification or letter of instruction',
    ],
    idealFor: [
      'Property owners and homebuyers',
      'Banks and mortgage lenders',
      'Corporate boards and auditors',
      'Legal and estate representatives',
    ],
    iconKey: 'valuation',
  },
  {
    id: 'real-estate-consultancy',
    number: '02',
    title: 'Real Estate Consultancy',
    category: 'advisory',
    categoryLabel: 'Advisory & Strategy',
    summary:
      'Expert advice and guidance on all property matters to help you make informed decisions.',
    detailedOverview:
      'Whether you are navigating a complex acquisition, resolving ownership questions, or repositioning an existing asset, we provide clear, unbiased real estate advice tailored to your objectives and risk profile.',
    deliverables: [
      'Written advisory brief with practical recommendations',
      'Property positioning and highest-and-best-use review',
      'Market trend context and pricing benchmarks',
      'Direct consultation sessions with decision-makers',
    ],
    typicalDocuments: [
      'Summary of the property issue or decision objective',
      'Relevant ownership, lease, or planning documents',
      'Timeline and budget parameters',
    ],
    idealFor: [
      'Private homeowners and families',
      'First-time property buyers',
      'Businesses relocating or expanding',
      'Institutional property holders',
    ],
    iconKey: 'home-search',
  },
  {
    id: 'land-property-search',
    number: '03',
    title: 'Land & Property Search',
    category: 'transactions',
    categoryLabel: 'Sales & Documentation',
    summary:
      'We help you find the right land or property that meets your needs and investment goals.',
    detailedOverview:
      'From residential plots and family homes to commercial premises and development sites, we shortlist verified properties aligned with your location requirements, zoning needs, infrastructure access, and budget.',
    deliverables: [
      'Curated shortlist of vetted land parcels or buildings',
      'Neighborhood, access, and zoning suitability notes',
      'Accompanied site inspections and comparison matrix',
      'Initial price reasonableness review before making an offer',
    ],
    typicalDocuments: [
      'Client brief (preferred area, size, property type)',
      'Target budget range and purchase timeframe',
      'Intended use (residential, commercial, agricultural, or hold)',
    ],
    idealFor: [
      'Individuals building a family home',
      'Diaspora and remote buyers',
      'Commercial operators seeking sites',
      'Land banking and long-term buyers',
    ],
    iconKey: 'land-search',
  },
  {
    id: 'development-advisory',
    number: '04',
    title: 'Development Advisory',
    category: 'advisory',
    categoryLabel: 'Advisory & Strategy',
    summary:
      'Feasibility studies, project appraisal and development consultancy for real estate projects.',
    detailedOverview:
      'Before breaking ground, our team tests the financial and market viability of your proposed development—helping sponsors refine unit mix, phasing, cost assumptions, and expected returns.',
    deliverables: [
      'Market demand and highest-and-best-use analysis',
      'Development appraisal and financial feasibility modeling',
      'Sensitivity testing across build costs, absorption, and pricing',
      'Strategic phasing and project positioning recommendations',
    ],
    typicalDocuments: [
      'Land title and parcel dimensions / survey map',
      'Concept architectural sketches or proposed floor areas',
      'Preliminary cost estimates or financing terms',
    ],
    idealFor: [
      'Property developers and contractors',
      'Landowners evaluating joint ventures',
      'Project lenders and equity partners',
    ],
    iconKey: 'development',
  },
  {
    id: 'property-sales-purchase',
    number: '05',
    title: 'Property Sales & Purchase',
    category: 'transactions',
    categoryLabel: 'Sales & Documentation',
    summary:
      'Helping clients buy, sell and invest in properties with confidence and maximum value.',
    detailedOverview:
      'We manage the end-to-end transaction process with transparent pricing guidance, qualified buyer and seller outreach, disciplined negotiation, and close coordination through transfer and closing.',
    deliverables: [
      'Evidence-backed asking price or offer strategy',
      'Structured buyer/seller screening and viewing coordination',
      'Professional negotiation support on price and terms',
      'Closing coordination alongside legal and documentation teams',
    ],
    typicalDocuments: [
      'Proof of ownership and valid title documents',
      'Property photos, floor plans, or site map',
      'Identification documents for transacting parties',
    ],
    idealFor: [
      'Homeowners ready to sell at fair market value',
      'Buyers seeking transparent acquisition support',
      'Corporate asset disposal teams',
    ],
    iconKey: 'sales',
  },
  {
    id: 'documentation-support',
    number: '06',
    title: 'Documentation Support',
    category: 'transactions',
    categoryLabel: 'Sales & Documentation',
    summary:
      'Assistance with land documentation, title processing and other related legal procedures.',
    detailedOverview:
      'Clean paperwork protects property ownership. We guide clients through title verification, land registry submissions, ownership transfer dossiers, and compliance coordination with licensed legal professionals.',
    deliverables: [
      'Document completeness audit prior to transaction',
      'Guidance through land registration and title processing',
      'Coordination of transfer paperwork and verification checks',
      'Organized digital and physical property dossier checklist',
    ],
    typicalDocuments: [
      'Existing title deed, UPI, or allotment documentation',
      'Sale agreements or previous transfer records',
      'Buyer and seller identification documents',
    ],
    idealFor: [
      'Land and home buyers completing transfers',
      'Owners regularizing or updating title records',
      'Families handling inherited property paperwork',
    ],
    iconKey: 'documentation',
  },
  {
    id: 'property-management',
    number: '07',
    title: 'Property Management',
    category: 'management',
    categoryLabel: 'Property Management',
    summary:
      'We manage your property with efficiency, ensuring peace of mind and optimum returns.',
    detailedOverview:
      'Designed for landlords, investors, and absentee owners, our management service oversees tenant placement, lease administration, rent collection, routine maintenance coordination, and clear periodic reporting.',
    deliverables: [
      'Tenant screening, onboarding, and lease administration',
      'Structured rent collection and arrears follow-up',
      'Scheduled inspections and preventive maintenance coordination',
      'Clear income, expense, and property condition reporting',
    ],
    typicalDocuments: [
      'Ownership verification and property specifications',
      'Current tenancy agreements and tenant contact ledger',
      'Building service contracts and insurance details',
    ],
    idealFor: [
      'Individual landlords and apartment owners',
      'Diaspora owners managing assets remotely',
      'Commercial building and plaza owners',
    ],
    iconKey: 'management',
  },
  {
    id: 'investment-advisory',
    number: '08',
    title: 'Investment Advisory',
    category: 'advisory',
    categoryLabel: 'Advisory & Strategy',
    summary:
      'Strategic advice to help you grow your property portfolio and achieve long-term financial success.',
    detailedOverview:
      'We help investors evaluate yield, capital appreciation potential, liquidity, and portfolio diversification so every acquisition strengthens long-term financial performance.',
    deliverables: [
      'Portfolio review covering yield, risk, and diversification',
      'Acquisition comparison across residential, commercial, and land',
      'Hold, renovate, refinance, or divest scenario analysis',
      'Ongoing market briefing for future capital deployment',
    ],
    typicalDocuments: [
      'List of existing property holdings (if applicable)',
      'Investment horizon, return goals, and capital budget',
      'Risk preference and preferred asset classes',
    ],
    idealFor: [
      'Long-term wealth builders and family offices',
      'Growing private property investors',
      'Institutional buyers evaluating allocations',
    ],
    iconKey: 'investment',
  },
];

export const VALUATION_PURPOSES: ValuationPurpose[] = [
  {
    id: 'mortgage',
    label: 'Mortgage & Collateral',
    basis: 'Market Value & Forced Sale Value',
    description:
      'Independent collateral valuation prepared for banks, microfinance institutions, and private lenders assessing loan security.',
    deliverables: [
      'Dual reporting: Open Market Value and Forced Sale Value',
      'Title, access, and neighborhood risk commentary',
      'Annotated site photographs and location sketch',
    ],
    documentsNeeded: [
      'Copy of property title deed / land certificate',
      'Instruction letter from lender or borrower',
      'Approved building plan (if developed)',
    ],
  },
  {
    id: 'market',
    label: 'Sale or Purchase',
    basis: 'Open Market Value',
    description:
      'Objective price benchmark before listing a property or submitting an offer, grounded in comparable local market transactions.',
    deliverables: [
      'Clear opinion of fair market value',
      'Summary of comparable land or building sales',
      'Key value drivers and property improvement notes',
    ],
    documentsNeeded: [
      'Title details or parcel reference',
      'Recent survey or floor area dimensions',
      'Known renovation or repair details',
    ],
  },
  {
    id: 'insurance',
    label: 'Insurance Replacement',
    basis: 'Reinstatement / Replacement Cost',
    description:
      'Accurate reconstruction cost estimate for residential and commercial buildings to prevent under-insurance or excess premiums.',
    deliverables: [
      'Elemental building replacement cost assessment',
      'Allowance for professional fees and site clearance',
      'Exclusion breakdown separating land value from structure',
    ],
    documentsNeeded: [
      'Architectural drawings or floor area schedule',
      'Construction finish specifications',
      'Current insurance policy schedule (optional)',
    ],
  },
  {
    id: 'land',
    label: 'Land & Plot Appraisal',
    basis: 'Market Value per Square Meter / Hectare',
    description:
      'Detailed valuation of vacant urban plots, commercial frontage, agricultural holdings, and subdivision parcels.',
    deliverables: [
      'Zoning, topography, and utility access assessment',
      'Comparable land rate per unit area analysis',
      'Development potential observations',
    ],
    documentsNeeded: [
      'Official land certificate and parcel map',
      'Beacon or boundary survey coordinates',
      'Zoning or land-use confirmation',
    ],
  },
  {
    id: 'financial',
    label: 'Financial & Legal',
    basis: 'Fair Value / Statutory Basis',
    description:
      'Structured property valuation reports supporting company financial statements, asset registers, probate, division, or dispute resolution.',
    deliverables: [
      'Audit-ready fixed asset valuation schedule',
      'Transparent methodology and assumption disclosures',
      'Formal signed report suitable for external review',
    ],
    documentsNeeded: [
      'Asset register and ownership documents',
      'Purpose statement (audit, tax, probate, or legal)',
      'Historical acquisition or lease records',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Instruction & Scope',
    description:
      'Confirm the service objective, property type, valuation purpose, timeline, and required documentation before engagement begins.',
  },
  {
    number: '02',
    title: 'Inspection & Research',
    description:
      'Conduct physical site inspection, measure structures or boundaries, check relevant documentation, and gather comparable market data.',
  },
  {
    number: '03',
    title: 'Analysis & Review',
    description:
      'Apply appropriate valuation, feasibility, or advisory methods with internal quality review for clarity, accuracy, and consistency.',
  },
  {
    number: '04',
    title: 'Report & Guidance',
    description:
      'Deliver the finished written report or transaction dossier and walk you through key findings and recommended next steps.',
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    id: 'integrity',
    title: 'Integrity & Trust',
    description:
      'Independent, honest assessments and transparent dealings that protect every client relationship.',
    iconKey: 'shield',
  },
  {
    id: 'client-focused',
    title: 'Client Focused',
    description:
      'Clear communication, practical advice, and solutions tailored to each owner, buyer, or investor.',
    iconKey: 'users',
  },
  {
    id: 'excellence',
    title: 'Professional Excellence',
    description:
      'Disciplined methodology, thorough site inspection, and dependable reporting standards across every assignment.',
    iconKey: 'award',
  },
  {
    id: 'innovation',
    title: 'Innovative Solutions',
    description:
      'Modern market research and structured property strategies designed to solve real-world asset challenges.',
    iconKey: 'lightbulb',
  },
];
