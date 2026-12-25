export const STUDIO = {
  name: 'NAS Design & Construction',
  shortName: 'NAS',
  tagline: 'From Concepts to Concrete',
  siteUrl: 'https://nasdesignconstruction.com',
  privacyPolicyUrl: '/privacy-policy',
  phoneDisplay: '+91 99522 40055',
  phoneHref: 'tel:+919952240055',
  whatsappHref:
    'https://wa.me/919952240055?text=Hello%20NAS%20Design%20%26%20Construction%2C%20I%20would%20like%20to%20schedule%20a%20studio%20consultation%20for%20my%20Chennai%20project.',
  primaryEmail: 'info@nasdesignconstruction.com',
  secondaryEmail: 'nasdesignconstruction@gmail.com',
  address: 'No. 144, 1st Floor, Valluvarkottam High Road, Nungambakkam, Chennai 600034',
  plusCode: '365R+PX Chennai, Tamil Nadu, India',
  hoursShort: 'Mon–Thu & Sat 10 AM–6 PM · Fri 10–12, 3–6 PM IST',
  hoursDetail: 'Mon–Thu & Sat: 10:00 AM – 6:00 PM · Fri: 10:00 AM – 12:00 PM, 3:00 PM – 6:00 PM · Sun: Closed',
  geo: {
    latitude: 13.0594,
    longitude: 80.2425,
  },
  mapsUrl:
    'https://www.google.com/maps/place//data=!4m2!3m1!1s0x3a5267faa816e169:0x7239c1769b78d030',
  reviewUrl: 'https://g.page/r/CTDQeJt2wTlyECE/review',
  gbpStoreId: '15385403275721885674',
  indexNowKey: 'a9f4c2e81b7d40369e5f1a8c3d2b7e04',
  web3formsKey: '84bf8538-280b-4568-ad6d-583961ef915c',
  socials: {
    instagram: 'https://www.instagram.com/nasdesignconstruction/',
    facebook: 'https://www.facebook.com/nasdesignconstruction',
    youtube: 'https://www.youtube.com/@nasdesignconstruction4130',
  },
} as const;

export const CHENNAI_SERVICE_AREAS = [
  'Nungambakkam',
  'Anna Nagar',
  'Adyar',
  'Thiruvanmiyur',
  'Besant Nagar',
  'ECR (East Coast Road)',
  'OMR (Old Mahabalipuram Road)',
  'Velachery',
  'T. Nagar',
  'Mylapore',
  'Kilpauk',
  'KK Nagar',
  'Porur',
] as const;

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Pricing & BOQ' | 'Design & Climate' | 'Process & Scope' | 'Service Area';
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: 'faq-services',
    category: 'Process & Scope',
    question: 'What services does NAS Design & Construction offer in Chennai?',
    answer:
      'NAS Design & Construction provides six integrated services under one roof: residential architectural design, turnkey civil construction, bespoke interiors, modular kitchens, compact plot space optimization, and structure-first home renovations. Every commission is jointly supervised by Principal Architect A. Roshan Sanofar (B.Arch) and Director N. Abdul Hakeem (B.Tech Civil).',
  },
  {
    id: 'faq-dual-model',
    category: 'Process & Scope',
    question: 'Why choose a B.Arch + B.Tech Civil studio instead of separate contractors?',
    answer:
      'When architecture and civil execution are split across separate teams, off-grid columns, dropped beams, and last-minute electrical clashes cause costly site rework. At NAS, architectural blueprints, R.C.C. bar-bending schedules, and concealed MEP sleeves are coordinated together before excavation, delivering single-point accountability from sketch to key handover.',
  },
  {
    id: 'faq-cost-chennai',
    category: 'Pricing & BOQ',
    question: 'How much does turnkey house construction cost per sq.ft in Chennai?',
    answer:
      'Typical turnkey residential construction in Chennai spans three indicative specification brackets: Basic/Essential around ₹1,850–₹2,250 per sq.ft, Standard/Premium around ₹2,300–₹2,850 per sq.ft, and Luxury villas around ₹2,900–₹4,000+ per sq.ft. Because soil conditions, structural loads, and material brands vary sharply by plot, NAS issues a customized line-item BOQ after site feasibility.',
  },
  {
    id: 'faq-boq-vs-package',
    category: 'Pricing & BOQ',
    question: 'What is the difference between a line-item BOQ and a per-sq.ft package?',
    answer:
      'A generic per-sq.ft package bundles vague allowances and frequently triggers mid-build upgrade charges for compound walls, sumps, steel tonnage, or brand switches. A line-item Bill of Quantities (BOQ) locks exact quantities and named brands—such as Fe-550D steel, M25 concrete, waterproofing chemistry, and BWP marine ply—before signing, removing hidden contractor markups.',
  },
  {
    id: 'faq-west-cooling',
    category: 'Design & Climate',
    question: 'How does NAS reduce indoor heat on West-facing Chennai plots?',
    answer:
      'NAS buffers harsh afternoon West sun by placing utility zones—staircases, wardrobes, and toilets—along the Western facade, while aligning East openings to capture the Bay of Bengal sea breeze across open living halls toward North exhaust vents. Paired with high-SRI cool-roof terrace tiles and deep slab overhangs, ceiling temperatures can drop by up to 4.2°C.',
  },
  {
    id: 'faq-cmda-vastu',
    category: 'Design & Climate',
    question: 'Do you support CMDA setback compliance, Vastu zoning, and coastal humidity specs?',
    answer:
      'Yes. Stage 01 feasibility checks CMDA and Greater Chennai Corporation (GCC) setback parameters, site orientation, and Vastu-aligned room zoning alongside daylight and ventilation physics. For interiors and modular kitchens exposed to Chennai humidity, NAS specifies BWP marine-grade plywood, WPC boards, heavy tandem steel runners, and multi-stage sunken-slab waterproofing.',
  },
  {
    id: 'faq-areas-served',
    category: 'Service Area',
    question: 'Which Chennai neighborhoods does NAS Design & Construction serve?',
    answer:
      'From our studio at No. 144, 1st Floor, Valluvarkottam High Road, Nungambakkam (Chennai 600034), we serve residential builds, renovations, and interiors across Nungambakkam, Anna Nagar, Adyar, Thiruvanmiyur, Besant Nagar, ECR, OMR, Velachery, T. Nagar, Mylapore, Kilpauk, KK Nagar, and Porur—accounting for local coastal sand versus inland clay soil profiles.',
  },
  {
    id: 'faq-timeline-start',
    category: 'Process & Scope',
    question: 'How long does planning take and how do we start a consultation?',
    answer:
      'Pre-construction design and coordination typically follows a structured 6-week roadmap: feasibility and climate audit (Week 1), spatial zoning and 3D massing (Weeks 2–3), unified GFC, RCC, and MEP lock (Weeks 4–5), and signed BOQ with milestone calendar (Week 6). To start, share your plot dimensions and locality via our consultation form, call +91 99522 40055, or message us on WhatsApp.',
  },
];

export const HERO_STAGES = [
  {
    index: '01',
    kicker: '01 // CONCEPT & BUILDING PHYSICS',
    headline: 'From Concepts To',
    serifWord: 'Concrete.',
    tail: '',
    sub: 'Every square foot begins with sun-path geometry, prevailing coastal breeze corridors, and a synchronized structural column grid.',
    badge: 'CAD + SOLAR AUDIT',
    metric: '13.06°N · 80.24°E',
  },
  {
    index: '02',
    kicker: '02 // RCC STRUCTURAL PRECISION',
    headline: 'Disciplined',
    serifWord: 'Concrete',
    tail: 'Execution.',
    sub: 'Architectural blueprints and R.C.C. bar-bending schedules built under one roof so site execution matches every drawing to the millimeter.',
    badge: 'B.TECH CIVIL SUPERVISION',
    metric: 'ZERO DRAWING-TO-SITE GAPS',
  },
  {
    index: '03',
    kicker: '03 // TURNKEY STUDIO HANDOVER',
    headline: 'Daylight',
    serifWord: 'Engineered',
    tail: 'for Chennai.',
    sub: 'Bespoke Chennai residences, climate-smart space planning, and refined modular interiors delivered with transparent milestone billing.',
    badge: 'B.ARCH + B.TECH STUDIO',
    metric: 'NUNGAMBAKKAM · CHENNAI',
  },
] as const;

export const TICKER_ITEMS = [
  { label: 'DUAL LEADERSHIP', text: 'N. Abdul Hakeem (B.Tech Civil) & A. Roshan Sanofar (B.Arch)' },
  { label: 'STUDIO DESK', text: 'No. 144, 1st Floor, Valluvarkottam High Road, Nungambakkam, Chennai' },
  { label: 'CLIMATE DESIGN', text: 'Passive cross-ventilation & coastal thermal buffering for Chennai heat' },
  { label: 'BUILD DISCIPLINE', text: 'Unified GFC architectural plans, RCC structural grids & concealed MEP maps' },
  { label: 'TURNKEY DELIVERY', text: 'Villas, residential renovations, bespoke interiors & modular kitchens' },
] as const;

export const MANIFESTO_WORDS =
  'Most Chennai homes do not feel cramped because the plot is small. They feel wrong when architectural planning and structural engineering are treated like two separate projects. At NAS Design & Construction, daylight angles, cross-ventilation corridors, and every R.C.C. column evolve together from day one.'
    .split(' ');

export const STUDIO_STATS = [
  { value: 100, suffix: '%', label: 'Unified B.Arch + B.Tech Delivery', sub: 'One accountable studio from sketch to key handover' },
  { value: 92, suffix: '%', label: 'Target Usable Plinth', sub: 'Eliminating dark dead corridors on urban Chennai plots' },
  { value: 4.2, suffix: '°C', decimals: 1, label: 'Passive Ceiling Heat Drop', sub: 'Up to 4.2°C cooler interiors via West buffers & cool roofs' },
  { value: 0, suffix: '', label: 'Unplanned Site Rework', sub: 'GFC drawings, RCC grids & MEP sleeves locked pre-pour' },
] as const;

export function buildWebpSrcSet(src: string, nativeWidth = 1376): string {
  const clean = src.startsWith('/') ? src : `/${src}`;
  const stem = clean.replace(/\.webp$/, '');
  return `${stem}-480w.webp 480w, ${stem}-800w.webp 800w, ${clean} ${nativeWidth}w`;
}

export interface DisciplineItem {
  id: string;
  num: string;
  tag: string;
  title: string;
  short: string;
  image: string;
  deliverables: string[];
  highlight: string;
  inquiryScope: InquiryInterest;
}

export const DISCIPLINES: DisciplineItem[] = [
  {
    id: 'architecture',
    num: '01',
    tag: 'ARCHITECTURE',
    title: 'Architectural Design',
    short: 'Climate-responsive residential villas and courtyard homes designed for natural daylight and clean proportion.',
    image: '/img/svc-courtyard-villa.webp',
    highlight: 'B.Arch led schematic to GFC execution drawings',
    inquiryScope: 'Architectural Design',
    deliverables: [
      'Site orientation, Vastu-aligned zoning & CMDA setback studies',
      '3D architectural massing, facade shading & daylight modeling',
      'Complete Good-for-Construction (GFC) working drawing sets',
    ],
  },
  {
    id: 'civil',
    num: '02',
    tag: 'TURNKEY CIVIL',
    title: 'Structural & Civil Build',
    short: 'End-to-end turnkey construction with verified bar-bending schedules, curing checks, and clear BOQ.',
    image: '/img/rcc-structure.webp',
    highlight: 'B.Tech Civil site supervision & milestone QC',
    inquiryScope: 'Turnkey Civil Construction',
    deliverables: [
      'Aligned RCC column-beam structural grids with zero clashes',
      'Line-item Bill of Quantities (Fe-550D steel, M25 concrete)',
      'Sunken-slab waterproofing, curing audits & stage sign-offs',
    ],
  },
  {
    id: 'interiors',
    num: '03',
    tag: 'INTERIORS',
    title: 'Bespoke Interiors',
    short: 'Calm architectural interiors built with humidity-ready Chennai materials, fluted teak accents, and layered lighting.',
    image: '/img/svc-living-evening.webp',
    highlight: 'Coastal-humidity safe BWP marine ply & WPC specs',
    inquiryScope: 'Bespoke Interiors',
    deliverables: [
      'Perimeter cove lighting & linear magnetic track ceiling design',
      'Custom wardrobes, wall paneling & acoustic natural finishes',
      'Pre-putty electrical & plumbing point coordination',
    ],
  },
  {
    id: 'kitchen',
    num: '04',
    tag: 'MODULAR SYSTEMS',
    title: 'Modular Kitchens',
    short: 'Ergonomic Indian wet and dry kitchens engineered with heavy tandem steel runners and moisture shields.',
    image: '/img/modular-kitchen.webp',
    highlight: 'Zero-sag soft-close hardware & BWP carcass durability',
    inquiryScope: 'Modular Kitchen',
    deliverables: [
      'Work-triangle ergonomic zoning for heavy daily Indian cooking',
      'BWP marine ply & WPC boards built for coastal Chennai dampness',
      'Dedicated appliance load & concealed under-cabinet lighting',
    ],
  },
  {
    id: 'spatial',
    num: '05',
    tag: 'SPACE PLANNING',
    title: 'Compact Plot Optimization',
    short: 'Turning 10x10 bedrooms and 1200 sq.ft urban Chennai plots into open, breezy, clutter-free living spaces.',
    image: '/img/svc-compact-bedroom.webp',
    highlight: 'Up to +12 sq.ft freed per room via CAD layout audits',
    inquiryScope: 'Architectural Design',
    deliverables: [
      'Door-swing clash elimination & 24-inch minimum circulation checks',
      'Cross-ventilation window placement for prevailing sea breeze',
      'Multi-generational privacy & natural north-light courtyards',
    ],
  },
  {
    id: 'retrofit',
    num: '06',
    tag: 'RENOVATION',
    title: 'Structural Renovation',
    short: 'Revitalizing older Chennai homes starting with structural health, damp-proofing, and contemporary facade upgrades.',
    image: '/img/svc-renovation-facade.webp',
    highlight: 'Structure-first diagnostics before aesthetic finishes',
    inquiryScope: 'Home Renovation',
    deliverables: [
      'RCC slab & beam structural health inspection before wall removal',
      'Terrace cool-roof heat barrier & bathroom dampness remediation',
      'Complete electrical rewiring, fiber-mesh putty & facade refresh',
    ],
  },
];

export interface ProjectStudy {
  id: string;
  code: string;
  category: 'Residential Villa' | 'Cool-Roof & Civil' | 'Structural Atrium' | 'Bespoke Interior';
  filterGroup: 'Villas & Structure' | 'Climate & Interiors';
  inquiryScope: InquiryInterest;
  title: string;
  location: string;
  area: string;
  image: string;
  summary: string;
  engineering: string[];
}

export const PROJECTS: ProjectStudy[] = [
  {
    id: 'cantilever-villa',
    code: 'PRJ // 01',
    category: 'Residential Villa',
    filterGroup: 'Villas & Structure',
    inquiryScope: 'New Villa / Home Build',
    title: 'Cantilevered Dusk Residence',
    location: 'Chennai Coastal Belt',
    area: '3,400 sq.ft · G+1',
    image: '/img/hero-villa.webp',
    summary:
      'Deep cantilevered RCC overhangs shield expansive glazing from afternoon glare while framing warm dusk reflections over a shaded coastal water court.',
    engineering: [
      'Deep slab shading cutting direct West solar heat gain',
      'Flush structural steel-and-concrete corner bays without dropped beams',
      'Integrated linear amber architectural facade illumination',
    ],
  },
  {
    id: 'cool-roof-terrace',
    code: 'PRJ // 02',
    category: 'Cool-Roof & Civil',
    filterGroup: 'Climate & Interiors',
    inquiryScope: 'Turnkey Civil Construction',
    title: 'Coastal Cool-Roof Terrace Pavilion',
    location: 'Thiruvanmiyur & ECR',
    area: '1,850 sq.ft · Roof Deck',
    image: '/img/prj-terrace-coolroof.webp',
    summary:
      'High-SRI solar-reflective terrace tiles, multi-layer elastomeric waterproofing, and a slatted timber pergola engineered to cut Chennai top-floor heat.',
    engineering: [
      'Two-stage chemical waterproofing + screed slope tested for monsoon pooling',
      'High-albedo cool-roof tiling lowering interior ceiling temperatures up to 4.2°C',
      'Concealed perimeter storm-drain channels & warm architectural cove lighting',
    ],
  },
  {
    id: 'concrete-teak-atrium',
    code: 'PRJ // 03',
    category: 'Structural Atrium',
    filterGroup: 'Villas & Structure',
    inquiryScope: 'New Villa / Home Build',
    title: 'Sculptural Concrete & Teak Atrium',
    location: 'Anna Nagar, Chennai',
    area: '2,800 sq.ft · Turnkey',
    image: '/img/prj-atrium-staircase.webp',
    summary:
      'Board-formed fair-faced concrete shear wall paired with a folded cantilevered RCC staircase clad in solid teak treads under a solar-shielded skylight.',
    engineering: [
      'Precision steel-shuttered folded slab cast with zero visible plaster joints',
      'Stack-effect skylight ventilation exhausting warm indoor air naturally',
      'Frameless toughened laminated glass balustrade anchored cleanly into slab',
    ],
  },
  {
    id: 'double-height-living',
    code: 'PRJ // 04',
    category: 'Bespoke Interior',
    filterGroup: 'Climate & Interiors',
    inquiryScope: 'Bespoke Interiors',
    title: 'Double-Height Daylight Living Hall',
    location: 'Adyar, Chennai',
    area: '2,200 sq.ft · Interiors',
    image: '/img/interior-daylight.webp',
    summary:
      'Stack-effect double-height glazing paired with honed travertine stone, fluted teak, and glare-free north illumination opening onto a tropical garden court.',
    engineering: [
      'Cross-breeze window alignment reducing daytime AC dependency',
      'Acoustic timber slat wall paired with low-VOC mineral finishes',
      'Perimeter cove washes preserving full ceiling height',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    phase: 'Feasibility & Climate Audit',
    duration: 'Week 1',
    desc: 'On-site plot measurement, sun-path & breeze analysis, CMDA setback verification, and functional lifestyle brief at our Nungambakkam studio.',
    clientInput: 'Plot sketch / Patta copy, locality & family room requirements',
    deliverable: 'Site Brief + Solar/Airflow Map',
  },
  {
    step: '02',
    phase: 'Spatial Zoning & 3D Massing',
    duration: 'Weeks 2 to 3',
    desc: 'Interactive floor plans eliminating dead corridors and door-swing clashes, paired with realistic 3D architectural massing and facade views.',
    clientInput: 'Layout feedback & preferred facade materiality',
    deliverable: 'Locked Floor Plans + 3D Views',
  },
  {
    step: '03',
    phase: 'Unified GFC & RCC Grid Lock',
    duration: 'Weeks 4 to 5',
    desc: 'Principal Architect and Civil Director coordinate every column, beam, electrical conduit, and plumbing shaft before ground-breaking.',
    clientInput: 'Appliance & lighting lifestyle sign-off before pour',
    deliverable: 'GFC Architectural + Structural + MEP',
  },
  {
    step: '04',
    phase: 'Transparent Material & BOQ',
    duration: 'Week 6',
    desc: 'Line-by-line Bill of Quantities locking steel, cement, waterproofing chemicals, BWP ply, and hardware brands with zero hidden contractor markups.',
    clientInput: 'Material brand tier selection & milestone calendar sign-off',
    deliverable: 'Signed BOQ & Milestone Schedule',
  },
  {
    step: '05',
    phase: 'Turnkey Supervision & Handover',
    duration: 'Execution',
    desc: 'Dedicated civil site engineering, fiber-mesh crack control, waterproofing flood tests, modular installation, and zero-rework key handover.',
    clientInput: 'Stage-gate walkthrough approvals at plinth, slab & finish',
    deliverable: 'Quality Audits + Handover Dossier',
  },
] as const;

export const LEADERS = [
  {
    name: 'N. Abdul Hakeem',
    credential: 'B.TECH CIVIL',
    role: 'Director & Civil Engineer',
    code: 'STR // 01',
    image: '/img/director-hakeem.webp',
    width: 1100,
    height: 1408,
    bio: 'Leads structural engineering, R.C.C. column-beam precision, waterproofing chemistry, bar-bending verification, and transparent milestone execution on every turnkey Chennai site.',
    focus: ['RCC Structural Systems', 'BOQ & Cost Control', 'Turnkey Site QC'],
  },
  {
    name: 'A. Roshan Sanofar',
    credential: 'B.ARCH',
    role: 'Principal Architect',
    code: 'ARC // 02',
    image: '/img/director-sanofar.webp',
    width: 912,
    height: 1156,
    bio: 'Directs architectural space planning, tropical daylighting, cross-ventilation orientation, timeless facade proportion, and coastal-durable interior material curation.',
    focus: ['Spatial Architecture', 'Passive Cooling', 'Bespoke Interiors'],
  },
] as const;

export const INQUIRY_INTERESTS = [
  'New Villa / Home Build',
  'Architectural Design',
  'Turnkey Civil Construction',
  'Bespoke Interiors',
  'Modular Kitchen',
  'Home Renovation',
] as const;

export type InquiryInterest = (typeof INQUIRY_INTERESTS)[number];

export interface InquiryDraft {
  sourceLabel: string;
  title: string;
  scope: InquiryInterest;
  promptHint: string;
  token: number;
}

export interface ConsultationRefPreset {
  keyword: string;
  title: string;
  scope: InquiryInterest;
  promptHint: string;
}

export const CONSULTATION_REF_PRESETS: Record<string, ConsultationRefPreset> = {
  BUDGET: {
    keyword: 'BUDGET',
    title: 'Transparent BOQ & Pre-Plaster Electrical Coordination',
    scope: 'Bespoke Interiors',
    promptHint: 'Want a transparent pre-plaster BOQ & electrical/carpentry coordination plan in Chennai (sq.ft & locality): ',
  },
  WIRING: {
    keyword: 'WIRING',
    title: 'Electrical & Carpentry Pre-Plaster Coordination',
    scope: 'Bespoke Interiors',
    promptHint: 'Need pre-putty electrical + carpentry layout coordination for my Chennai project (sq.ft & locality): ',
  },
  BEDROOM: {
    keyword: 'BEDROOM',
    title: 'Bedroom Floor Plan & Clearance Audit',
    scope: 'Architectural Design',
    promptHint: 'Looking for a CAD bedroom / floor-plan review for my Chennai home (room size & locality): ',
  },
  BUILD: {
    keyword: 'BUILD',
    title: 'Concepts To Concrete Turnkey Studio Review',
    scope: 'New Villa / Home Build',
    promptHint: 'Planning a residential build in Chennai (plot dimensions, floors & locality): ',
  },
  PLAN: {
    keyword: 'PLAN',
    title: 'Chennai Plot Zoning & Floor Plan Feasibility',
    scope: 'Architectural Design',
    promptHint: 'Need a 2D CAD floor plan & zoning review for my Chennai plot (size, facing & locality): ',
  },
  COOL: {
    keyword: 'COOL',
    title: 'Passive Cooling & Thermal Heat-Buffer Review',
    scope: 'Architectural Design',
    promptHint: 'Want a Chennai climate, cross-ventilation, or cool-roof review for my home (plot facing & locality): ',
  },
  CRACK: {
    keyword: 'CRACK',
    title: 'Structural Health, Waterproofing & Renovation Audit',
    scope: 'Home Renovation',
    promptHint: 'Need structural / dampness / crack-prevention inspection for my Chennai property (age & locality): ',
  },
  KITCHEN: {
    keyword: 'KITCHEN',
    title: 'Ergonomic Modular Kitchen & Coastal BWP Spec',
    scope: 'Modular Kitchen',
    promptHint: 'Planning a modular kitchen in Chennai (approximate size & locality): ',
  },
  SUMP: {
    keyword: 'SUMP',
    title: 'Civil Foundation, Sump & Waterproofing Review',
    scope: 'Turnkey Civil Construction',
    promptHint: 'Planning civil construction / site layout in Chennai (plot size & locality): ',
  },
  PLY: {
    keyword: 'PLY',
    title: 'Coastal-Safe BWP Marine Ply & Interior Spec',
    scope: 'Bespoke Interiors',
    promptHint: 'Planning humidity-resistant interiors in Chennai (BHK / sq.ft & locality): ',
  },
  WEST: {
    keyword: 'WEST',
    title: 'West-Facing Chennai Plot Thermal Planning',
    scope: 'New Villa / Home Build',
    promptHint: 'Have a West-facing Chennai plot and need heat-buffered architectural design (plot size & locality): ',
  },
  STAIR: {
    keyword: 'STAIR',
    title: 'Narrow Plot Staircase & Plinth Optimization',
    scope: 'Architectural Design',
    promptHint: 'Need smart staircase and space optimization on my Chennai plot (width x depth & locality): ',
  },
  BATH: {
    keyword: 'BATH',
    title: 'Compact Bathroom Wet/Dry Zoning & Waterproofing',
    scope: 'Home Renovation',
    promptHint: 'Need compact bathroom planning or sunken-slab waterproofing review in Chennai (locality): ',
  },
  CONSULT: {
    keyword: 'CONSULT',
    title: 'Direct Studio Feasibility Consultation',
    scope: 'New Villa / Home Build',
    promptHint: 'Would like to book a feasibility review at the Nungambakkam studio (project type & locality): ',
  },
};
