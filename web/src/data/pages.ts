import { CHENNAI_SERVICE_AREAS, DISCIPLINES, STUDIO, type InquiryInterest } from './nas';

export interface BreadcrumbCrumb {
  name: string;
  href: string;
}

export interface PageFaq {
  question: string;
  answer: string;
}

export interface ServicePageData {
  slug: string;
  path: string;
  disciplineId: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  tag: string;
  heroLead: string;
  image: string;
  highlight: string;
  inquiryScope: InquiryInterest;
  idealFor: string[];
  deliverables: string[];
  chennaiEdge: string[];
  indicativeRangeLabel: string;
  indicativeRangeNote: string;
  faqs: PageFaq[];
}

export interface LocationPageData {
  slug: string;
  path: string;
  name: string;
  zone: string;
  seoTitle: string;
  metaDescription: string;
  heroLead: string;
  plotProfile: string;
  soilNote: string;
  climateNote: string;
  cmdaNote: string;
  distanceNote: string;
  focusServices: string[];
  faqs: PageFaq[];
}

export interface GuideTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: GuideTable;
}

export interface GuidePageData {
  slug: string;
  path: string;
  title: string;
  shortTitle: string;
  seoTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  updatedDate: string;
  quickAnswer: string;
  keyTakeaways: string[];
  sections: GuideSection[];
  faqs: PageFaq[];
  relatedGuideSlugs: string[];
  ctaText: string;
}

export const SERVICE_PAGES: readonly ServicePageData[] = [
  {
    slug: 'architectural-design',
    path: '/services/architectural-design/',
    disciplineId: 'architecture',
    title: 'Residential Architectural Design in Chennai',
    seoTitle: 'Residential Architects in Chennai | Climate-Smart Villa Design — NAS',
    metaDescription:
      'B.Arch-led residential architectural design in Chennai: CMDA setbacks, Vastu-aligned zoning, passive cooling plans, 3D massing, and GFC drawing sets from Nungambakkam.',
    tag: 'ARCHITECTURE',
    heroLead:
      'Climate-responsive villas, duplexes, and urban residences engineered for natural daylight, cross-ventilation, and clean proportion across Chennai plots.',
    image: '/img/svc-courtyard-villa.webp',
    highlight: 'B.Arch led schematic to GFC execution drawings',
    inquiryScope: 'Architectural Design',
    idealFor: [
      'New 1,200–6,000+ sq.ft residential villas and duplex homes in Chennai',
      'West-facing or narrow urban plots needing heat buffering and daylight',
      'Homeowners wanting drawings coordinated with RCC structure from day one',
    ],
    deliverables: DISCIPLINES[0].deliverables,
    chennaiEdge: [
      'West facade utility buffers keep bedrooms noticeably cooler during Chennai peak summers',
      'East-to-North sea-breeze window geometry reduces daytime air-conditioning dependency',
      'GFC sets locked with structural engineer before excavation begins—zero dropped beams in living spaces',
    ],
    indicativeRangeLabel: '₹35–₹130 / sq.ft (Design Scope)',
    indicativeRangeNote:
      'Typical Chennai architectural fee band depending on Concept 2D+3D vs complete GFC + RCC + MEP + interior documentation. Quoted precisely after Stage 01 feasibility.',
    faqs: [
      {
        question: 'Do architectural drawings include Vastu alignment and CMDA setback checks?',
        answer:
          'Yes. Every Stage 01 feasibility review checks plot orientation, CMDA/GCC setback rules, and Vastu-aligned zoning alongside daylight and coastal cross-ventilation physics.',
      },
      {
        question: 'Can NAS design only the architecture if I already have a contractor?',
        answer:
          'Yes. You can commission standalone architectural, structural, and MEP GFC drawing packages—or move seamlessly into turnkey execution with our B.Tech Civil engineering team.',
      },
    ],
  },
  {
    slug: 'turnkey-civil-construction',
    path: '/services/turnkey-civil-construction/',
    disciplineId: 'civil',
    title: 'Turnkey Civil Construction in Chennai',
    seoTitle: 'Turnkey House Construction Chennai | BOQ-Transparent Civil Build — NAS',
    metaDescription:
      'End-to-end turnkey house construction in Chennai led by B.Tech Civil engineers. Line-item BOQ, Fe-550D steel, M25 concrete, waterproofing audits, and milestone billing.',
    tag: 'TURNKEY CIVIL',
    heroLead:
      'Single-point residential construction combining Principal Architect design discipline with B.Tech Civil site supervision, bar-bending verification, and line-item BOQ clarity.',
    image: '/img/rcc-structure.webp',
    highlight: 'B.Tech Civil site supervision & milestone QC',
    inquiryScope: 'Turnkey Civil Construction',
    idealFor: [
      'Families building independent houses, G+1/G+2 residences, or stilt-plus-floor homes',
      'NRI or busy homeowners who want transparent BOQ and stage-gate walkthroughs',
      'Plots needing reliable soil-aware foundations and coastal waterproofing chemistry',
    ],
    deliverables: DISCIPLINES[1].deliverables,
    chennaiEdge: [
      'Line-item Bill of Quantities specifies named brands for TMT steel (Fe-550D), cement, and waterproofing chemicals',
      'Two-stage chemical waterproofing and ponding flood tests protect sunken slabs and cool-roof terraces during NE monsoons',
      'Aligned RCC column-beam grids prevent wall-column clashes and mid-build beam revisions',
    ],
    indicativeRangeLabel: '₹1,850–₹4,000+ / sq.ft (Indicative)',
    indicativeRangeNote:
      'Indicative 2026 Chennai residential turnkey tiers: Basic ₹1,850–₹2,250, Standard/Premium ₹2,300–₹2,850, Luxury ₹2,900–₹4,000+/sq.ft. Final pricing is locked via a site-specific BOQ.',
    faqs: [
      {
        question: 'How does milestone billing work on a NAS turnkey project?',
        answer:
          'Payments tie directly to verified physical site stages—foundation/plinth, slab pours, masonry, plastering, MEP rough-ins, and finishes—after client walkthrough sign-off.',
      },
      {
        question: 'Are compound wall, underground sump, and soil test included?',
        answer:
          'Unlike opaque per-sq.ft rates that surprise you later, NAS lists compound walls, sump/OHT tanks, soil testing, and cool-roof terrace treatments as explicit line items in your BOQ.',
      },
    ],
  },
  {
    slug: 'bespoke-interiors',
    path: '/services/bespoke-interiors/',
    disciplineId: 'interiors',
    title: 'Bespoke Residential Interiors in Chennai',
    seoTitle: 'Bespoke Home Interiors Chennai | Humidity-Safe BWP Design — NAS',
    metaDescription:
      'Calm architectural home interiors in Chennai engineered for coastal humidity using BWP marine ply, WPC boards, fluted teak, cove lighting, and pre-putty MEP coordination.',
    tag: 'INTERIORS',
    heroLead:
      'Architectural interiors that feel calm on day one and survive Chennai coastal humidity without peeling laminates, swollen boards, or cluttered wiring.',
    image: '/img/svc-living-evening.webp',
    highlight: 'Coastal-humidity safe BWP marine ply & WPC specs',
    inquiryScope: 'Bespoke Interiors',
    idealFor: [
      'New independent villas and luxury 2/3/4 BHK apartments across Chennai',
      'Homeowners coordinating electrical and false ceiling work before plastering/putty',
      'Clients upgrading from damp-prone MDF/particle-board carpentry to durable marine specs',
    ],
    deliverables: DISCIPLINES[2].deliverables,
    chennaiEdge: [
      'Pre-putty electrical and carpentry point lock avoids unsightly trunking or core-drilling finished walls',
      'BWP marine-grade plywood and WPC specifications resist Chennai coastal salt air and seasonal dampness',
      'Warm layered cove lighting and low-VOC finishes complement natural daylight rather than fighting glare',
    ],
    indicativeRangeLabel: '₹1,400–₹3,200+ / sq.ft (Indicative)',
    indicativeRangeNote:
      'Depends on room scope, BWP vs WPC carcass specifications, veneer/teak accents, stone counters, and hardware brand tier (soft-close tandem systems).',
    faqs: [
      {
        question: 'When should we involve NAS for home interiors during construction?',
        answer:
          'Ideally before wall plastering and electrical conduit chasing. Locking wardrobe walls, bed switches, AC lines, and lighting points pre-putty prevents costly rework.',
      },
      {
        question: 'Why avoid MDF or particle board in Chennai homes?',
        answer:
          'High coastal humidity and monsoon moisture cause particle board and low-grade MDF to swell and lose screw grip quickly. NAS specifies BWP marine ply or WPC for wet and coastal-exposed zones.',
      },
    ],
  },
  {
    slug: 'modular-kitchens',
    path: '/services/modular-kitchens/',
    disciplineId: 'kitchen',
    title: 'Modular Kitchens Engineered for Chennai Cooking',
    seoTitle: 'Modular Kitchen Designers in Chennai | BWP Marine Ply & WPC — NAS',
    metaDescription:
      'Ergonomic Indian wet and dry modular kitchens in Chennai using BWP marine ply, WPC moisture shields, heavy tandem steel hardware, and dedicated appliance load planning.',
    tag: 'MODULAR SYSTEMS',
    heroLead:
      'Heavy-duty Indian kitchens designed around heat, steam, daily masala cooking, and Chennai coastal humidity—without sagging drawers or swollen sink units.',
    image: '/img/modular-kitchen.webp',
    highlight: 'Zero-sag soft-close hardware & BWP carcass durability',
    inquiryScope: 'Modular Kitchen',
    idealFor: [
      'Heavy daily Indian wet kitchens needing moisture-proof under-sink cabinets',
      'Open dry-kitchen islands connected to living/dining spaces',
      'Renovations replacing damaged plywood or termite-affected kitchen carcasses',
    ],
    deliverables: DISCIPLINES[3].deliverables,
    chennaiEdge: [
      'WPC moisture shields under sink zones prevent warping from accidental plumbing drips and steam',
      'Work-triangle spacing separates hob, prep, sink, and tall pantry for safe multi-person movement',
      'Dedicated electrical circuits map chimney, hob igniter, microwave, mixer, and dishwasher loads cleanly',
    ],
    indicativeRangeLabel: 'Scope-Based (Use Cost Estimator)',
    indicativeRangeNote:
      'Modular kitchen pricing varies by running-feet length, BWP/WPC carcass spec, shutter finish (acrylic, PU, laminate), countertop stone, and tandem hardware selection.',
    faqs: [
      {
        question: 'Which carcass material works best for a Chennai modular kitchen?',
        answer:
          'Boiling Water Proof (BWP) marine-grade plywood for general cabinets paired with Water Proof Composite (WPC) boards for sink base units delivers reliable longevity in humid coastal kitchens.',
      },
      {
        question: 'Do you coordinate chimney ducting, gas line, and backsplash electricals?',
        answer:
          'Yes. Kitchen working drawings lock tile heights, socket elevations, chimney core-cut location, RO inlet/drain, and under-cabinet LED strips before carpentry installation.',
      },
    ],
  },
  {
    slug: 'compact-plot-optimization',
    path: '/services/compact-plot-optimization/',
    disciplineId: 'spatial',
    title: 'Compact Plot & Floor Plan Optimization in Chennai',
    seoTitle: 'Compact Plot Floor Plan Design Chennai | 1200 Sq.Ft CAD Audit — NAS',
    metaDescription:
      'Turn tight 10x10 bedrooms and 1,200 sq.ft Chennai urban plots into airy, clutter-free homes. CAD layout audits eliminating dead corridors and door-swing clashes.',
    tag: 'SPACE PLANNING',
    heroLead:
      'Most urban Chennai homes feel tight because 15–18% of plinth budget disappears into dark dead corridors and poor door swings—not because the plot is small.',
    image: '/img/svc-compact-bedroom.webp',
    highlight: 'Up to +12 sq.ft freed per room via CAD layout audits',
    inquiryScope: 'Architectural Design',
    idealFor: [
      '20×60, 25×48, 30×40, and irregular 1,000–1,800 sq.ft urban Chennai plots',
      'Builders/owners wanting an independent second-opinion audit before pouring slabs',
      'Multi-generational homes balancing privacy, parking, staircase efficiency, and daylight',
    ],
    deliverables: DISCIPLINES[4].deliverables,
    chennaiEdge: [
      'Eliminating redundant passages recovers usable carpet area and lowers wasted concrete/tile spend',
      'Strategic skylight courts and shaft alignments bring north daylight deep into narrow row plots',
      '24-inch+ furniture clearance checks verify beds, wardrobes, and doors never clash in 10×10 rooms',
    ],
    indicativeRangeLabel: 'Audit & 2D/3D Concept Scope',
    indicativeRangeNote:
      'Ideal entry step before committing to full turnkey construction—receive an actionable redlined CAD audit or fresh zoning plan tailored to your plot.',
    faqs: [
      {
        question: 'Can NAS review an existing floor plan drawn by another architect or builder?',
        answer:
          'Yes. Share your existing PDF or CAD sketch with plot facing and Chennai locality; we audit circulation, sun/breeze exposure, column positions, and room clearances before you pour concrete.',
      },
      {
        question: 'How much usable area can be recovered on a typical 1,200 sq.ft plot?',
        answer:
          'Reorganizing staircases, eliminating dark internal corridors, and aligning wardrobes flush between columns often reclaims up to 10–12 sq.ft per bedroom and raises target usable plinth efficiency toward 92%.',
      },
    ],
  },
  {
    slug: 'structural-renovation',
    path: '/services/structural-renovation/',
    disciplineId: 'retrofit',
    title: 'Structural Renovation & Damp Remediation in Chennai',
    seoTitle: 'Home Renovation Chennai | Structural Health & Waterproofing — NAS',
    metaDescription:
      'Structure-first home renovation in Chennai: RCC beam/slab health checks before wall removal, cool-roof heat barriers, dampness fixes, rewiring, and facade upgrades.',
    tag: 'RENOVATION',
    heroLead:
      'Never cover cracks or coastal dampness with fresh putty alone. NAS diagnoses structural health, leakage paths, and heat gain before crafting modern finishes.',
    image: '/img/svc-renovation-facade.webp',
    highlight: 'Structure-first diagnostics before aesthetic finishes',
    inquiryScope: 'Home Renovation',
    idealFor: [
      '15–40-year-old Chennai residences experiencing terrace heat, seepage, or spalling',
      'Homeowners adding a floor, removing non-load-bearing walls, or modernizing facades',
      'Bathrooms and kitchens requiring sunken-slab re-waterproofing and fresh plumbing lines',
    ],
    deliverables: DISCIPLINES[5].deliverables,
    chennaiEdge: [
      'Pre-demolition civil inspection identifies load-bearing walls and concealed beam reinforcement before cutting',
      'High-SRI solar-reflective cool-roof tiling plus elastomeric waterproofing cuts top-floor Chennai heat and monsoon leaks',
      'Complete concealed electrical rewiring and fiber-mesh crack control restore long-term safety and finish smoothness',
    ],
    indicativeRangeLabel: 'Inspection-Led Line-Item BOQ',
    indicativeRangeNote:
      'Older buildings vary widely in structural condition; NAS performs an on-site structural and moisture walkthrough before issuing a phased renovation BOQ.',
    faqs: [
      {
        question: 'How do you fix persistent wall dampness and efflorescence in Chennai homes?',
        answer:
          'We trace the root water source first—usually failed bathroom sunken-slab membranes, exterior hairline cracks, or parapet pooling—then remediate with waterproofing systems before applying fiber-mesh putty and breathable coats.',
      },
      {
        question: 'Should we renovate an older house or demolish and rebuild?',
        answer:
          'If RCC columns, slabs, and foundation are sound and you only need layout, MEP, waterproofing, and facade upgrades, renovation saves cost and time. If structural distress is widespread or floor count must rise significantly, a new build often gives better long-term value.',
      },
    ],
  },
];

export const LOCATION_PAGES: readonly LocationPageData[] = [
  {
    slug: 'nungambakkam',
    path: '/locations/nungambakkam/',
    name: 'Nungambakkam',
    zone: 'Central Chennai · Studio Headquarters',
    seoTitle: 'Architects & Turnkey Construction in Nungambakkam, Chennai — NAS',
    metaDescription:
      'NAS Design & Construction studio at No. 144, Valluvarkottam High Road, Nungambakkam, Chennai 600034. Residential architecture, renovations, interiors & turnkey civil builds.',
    heroLead:
      'Our flagship studio sits right on Valluvarkottam High Road, Nungambakkam—serving central Chennai plots, heritage bungalow retrofits, luxury duplexes, and boutique interiors.',
    plotProfile: 'Compact-to-prime urban plots, older bungalows undergoing full structural rebuild or facade modernization, and tight street access requiring planned material staging.',
    soilNote: 'Central Chennai ground profiles mix dense sandy clay and variable urban fill from older structures—making pre-design soil testing essential before sizing footings or sump tanks.',
    climateNote: 'Adjacent dense buildings block low-level breezes, so stack-effect courtyard vents, skylight shafts, and West thermal buffers keep interiors bright and airy without high AC bills.',
    cmdaNote: 'Strict central GCC/CMDA setback, rainwater harvesting, and parking bay rules require careful massing during Stage 01 so maximum usable plinth is preserved cleanly.',
    distanceNote: 'Studio HQ: No. 144, 1st Floor, Valluvarkottam High Road, Nungambakkam, Chennai 600034 (Mon–Thu & Sat 10 AM–6 PM; Fri 10–12 & 3–6 PM IST; Sun closed).',
    focusServices: ['architectural-design', 'turnkey-civil-construction', 'structural-renovation', 'bespoke-interiors'],
    faqs: [
      {
        question: 'Can we walk in to discuss a plot or renovation near Valluvarkottam?',
        answer:
          'We meet clients by appointment at No. 144, 1st Floor, Valluvarkottam High Road (Mon–Thu & Sat 10 AM–6 PM; Fri 10 AM–12 PM & 3 PM–6 PM IST; Sun closed). Call or WhatsApp +91 99522 40055 to book a slot directly with our architect and civil engineer.',
      },
    ],
  },
  {
    slug: 'anna-nagar',
    path: '/locations/anna-nagar/',
    name: 'Anna Nagar',
    zone: 'West-Central Chennai',
    seoTitle: 'Architects & Villa Builders in Anna Nagar, Chennai — NAS Design',
    metaDescription:
      'Custom residential architecture, double-height atrium villas, and BOQ-transparent turnkey construction in Anna Nagar, Chennai by B.Arch + B.Tech Civil principals.',
    heroLead:
      'From symmetrical 2,400–4,800 sq.ft independent residences to multi-generational duplexes, Anna Nagar plots reward disciplined structural grids and generous daylight courts.',
    plotProfile: 'Well-laid-out rectangular avenue plots ideal for clean RCC column grids, stilt parking + G+2 homes, sculptural central staircases, and courtyard living halls.',
    soilNote: 'Many Anna Nagar pockets contain firm sandy-clay strata, though water-table depth varies after monsoon seasons—soil borehole checks prevent over- or under-designed footings.',
    climateNote: 'Wide East-West avenues expose West elevations strongly; deep cantilevered overhangs, perforated screens, and service-zone heat buffers significantly cut peak indoor temperatures.',
    cmdaNote: 'Planning setbacks, stilt headroom, and lift-pit integration are locked in Stage 02/03 drawings so site execution avoids GCC deviation surprises.',
    distanceNote: 'Approx. 15–20 minutes from our Nungambakkam studio for seamless site supervision and weekly client reviews.',
    focusServices: ['architectural-design', 'turnkey-civil-construction', 'bespoke-interiors', 'modular-kitchens'],
    faqs: [
      {
        question: 'Do you handle both G+1 luxury villas and multi-generational G+2 residences in Anna Nagar?',
        answer:
          'Yes. We design separate privacy zones, lift cores, rainwater harvesting, and unified structural/MEP plans tailored for Anna Nagar plots.',
      },
    ],
  },
  {
    slug: 'adyar',
    path: '/locations/adyar/',
    name: 'Adyar',
    zone: 'South-East Coastal Chennai',
    seoTitle: 'Architects & Turnkey Home Construction in Adyar, Chennai — NAS',
    metaDescription:
      'Bespoke coastal-ready architecture, double-height daylight interiors, and turnkey civil builds in Adyar, Chennai. Passive sea-breeze layouts and BWP marine specs.',
    heroLead:
      'Adyar homes sit close to the Bay of Bengal—blessed with evening sea breezes yet exposed to salt-laden humidity that punishes cheap plywood, poor waterproofing, and corroded fixtures.',
    plotProfile: 'Tree-lined independent plots, luxury renovations, and contemporary duplex residences balancing tropical privacy with breezy verandas.',
    soilNote: 'Coastal alluvial sand and river-basin silt near the Adyar belt require careful dewatering assessment and corrosion-resistant steel cover during foundation work.',
    climateNote: 'Aligning living halls along the prevailing East-to-North sea-breeze corridor unlocks natural cooling while BWP marine ply and WPC prevent interior warping.',
    cmdaNote: 'Tree-preservation margins, rainwater recharge pits, and clean setback verification ensure smooth coastal-corridor compliance.',
    distanceNote: 'Direct access from Nungambakkam via central arterial corridors for hands-on civil and interior quality checks.',
    focusServices: ['architectural-design', 'bespoke-interiors', 'modular-kitchens', 'turnkey-civil-construction'],
    faqs: [
      {
        question: 'What special material specs does NAS use near Adyar and the coast?',
        answer:
          'We prioritize marine-grade BWP plywood, WPC wet-zone carcasses, proper concrete cover over Fe-550D steel, corrosion-resistant hardware, and multi-stage terrace waterproofing.',
      },
    ],
  },
  {
    slug: 'thiruvanmiyur',
    path: '/locations/thiruvanmiyur/',
    name: 'Thiruvanmiyur',
    zone: 'Coastal South Chennai',
    seoTitle: 'Architects & Turnkey Builders in Thiruvanmiyur, Chennai — NAS',
    metaDescription:
      'Climate-responsive homes, cool-roof terrace pavilions, and turnkey civil construction in Thiruvanmiyur, Chennai. Coastal waterproofing and passive ventilation design.',
    heroLead:
      'Between urban residential streets and the shoreline, Thiruvanmiyur homes demand high-albedo cool roofs, disciplined waterproofing, and humidity-proof modular interiors.',
    plotProfile: 'Compact urban plots and mid-size coastal residences upgrading into G+1/G+2 duplexes or modernizing older terrace slabs.',
    soilNote: 'Sandy coastal strata typically offer good drainage but demand proper foundation depth, plinth protection, and anti-termite treatment.',
    climateNote: 'High-SRI cool-roof terrace tiles paired with slatted pergolas cut top-floor radiant heat while capturing cooling evening sea winds.',
    cmdaNote: 'Verify exact local setback, frontage, and coastal zone applicability where plots sit close to the shoreline.',
    distanceNote: 'Regular site coverage from our Nungambakkam office along the South Chennai coastal belt.',
    focusServices: ['turnkey-civil-construction', 'structural-renovation', 'architectural-design', 'modular-kitchens'],
    faqs: [
      {
        question: 'Do you build cool-roof terrace pavilions and waterproofing upgrades in Thiruvanmiyur?',
        answer:
          'Yes. Our terrace system combines chemical elastomeric waterproofing, monsoon-slope screeding, high-SRI cool-roof tiles, and shaded pergola decks.',
      },
    ],
  },
  {
    slug: 'ecr',
    path: '/locations/ecr/',
    name: 'ECR (East Coast Road)',
    zone: 'Coastal Villa Corridor',
    seoTitle: 'ECR Villa Architects & Turnkey Construction Chennai — NAS Design',
    metaDescription:
      'Custom coastal villas, cantilevered overhangs, passive sea-breeze architecture, and turnkey civil construction along ECR Chennai with corrosion-aware detailing.',
    heroLead:
      'East Coast Road villas demand architectural drama built on rigorous coastal civil engineering—fighting salt spray, intense glare, high winds, and sandy foundations.',
    plotProfile: 'Larger 2,400–10,000+ sq.ft villa and weekend-retreat plots prioritizing water courts, shaded verandahs, cross-ventilation, and private garden views.',
    soilNote: 'Sandy coastal ECR soils require geotechnical testing, proper sump buoyancy checks, and concrete mix/cover specs built for marine exposure.',
    climateNote: 'Deep cantilevered RCC overhangs shield large glazing from tropical glare while durable exterior stone, fair-faced finishes, and marine-grade hardware age gracefully.',
    cmdaNote: 'Plots near the shoreline must be checked early for CRZ applicability and local panchayat/CMDA approval pathways before locking massing.',
    distanceNote: 'Scheduled principal site audits throughout structural pours, waterproofing tests, and interior fit-outs.',
    focusServices: ['architectural-design', 'turnkey-civil-construction', 'bespoke-interiors', 'modular-kitchens'],
    faqs: [
      {
        question: 'How do you protect ECR villas from salt-air corrosion?',
        answer:
          'By specifying dense M25+ concrete with disciplined cover blocks, thorough curing, stainless/marine-grade hardware, exterior-grade coatings, and BWP/WPC interior substrates.',
      },
    ],
  },
  {
    slug: 'omr',
    path: '/locations/omr/',
    name: 'OMR (Old Mahabalipuram Road)',
    zone: 'IT & Residential Growth Corridor',
    seoTitle: 'Turnkey House Construction & Interiors on OMR, Chennai — NAS',
    metaDescription:
      'BOQ-transparent independent house construction, contemporary villas, and humidity-ready modular interiors along OMR Chennai (Thoraipakkam to Siruseri).',
    heroLead:
      'Rapid residential growth along OMR brings wide plot choices—and widely varying soil/drainage conditions. Structured BOQ engineering prevents costly foundation surprises.',
    plotProfile: 'New gated-layout plots and independent villas built for IT professionals seeking low-maintenance, energy-efficient family homes with home-office acoustics.',
    soilNote: 'OMR pockets alternate between coastal sand, clay, and reclaimed lake-edge soils; bore-log soil testing before footing design is non-negotiable.',
    climateNote: 'Open corridors amplify afternoon heat and dust; double-layer shading, cool roofs, cross-ventilation, and acoustic UPVC/aluminium glazing deliver calm indoor comfort.',
    cmdaNote: 'Check layout approval status (CMDA/DTCP) and local panchayat setbacks early during Stage 01 feasibility.',
    distanceNote: 'Direct transparent progress updates and milestone walkthroughs ideal for busy weekday schedules.',
    focusServices: ['turnkey-civil-construction', 'architectural-design', 'bespoke-interiors', 'modular-kitchens'],
    faqs: [
      {
        question: 'Can NAS manage a turnkey build on OMR while I work weekdays?',
        answer:
          'Yes. Our single-point B.Arch + B.Tech team handles GFC coordination, BOQ procurement, site quality audits, and scheduled weekend stage-gate walkthroughs.',
      },
    ],
  },
  {
    slug: 'velachery',
    path: '/locations/velachery/',
    name: 'Velachery',
    zone: 'South Chennai Urban Hub',
    seoTitle: 'Architects & Home Construction in Velachery, Chennai — NAS Design',
    metaDescription:
      'Flood-resilient plinth planning, clay-soil aware foundations, compact plot layouts, and turnkey construction in Velachery, Chennai by B.Arch + B.Tech engineers.',
    heroLead:
      'Building in Velachery starts underground: expansive clay strata, high monsoon water tables, and compact urban plots demand disciplined plinth height and structural design.',
    plotProfile: 'Compact 1,000–2,400 sq.ft urban residential plots, duplex upgrades, and older homes needing damp remediation or raised flood-safe ground services.',
    soilNote: 'Much of South Chennai around Velachery features softer clay and marsh-adjacent soil profiles requiring rigorous soil testing, tailored footings, and plinth waterproofing.',
    climateNote: 'Elevated plinths, protected electrical distribution boards, sloped perimeter drains, and cross-ventilated upper living floors protect comfort year-round.',
    cmdaNote: 'Balanced parking, sump placement, and setback compliance ensure maximum usable carpet area without violating GCC/CMDA rules.',
    distanceNote: 'Convenient South-Central access from our Nungambakkam studio.',
    focusServices: ['compact-plot-optimization', 'turnkey-civil-construction', 'structural-renovation', 'architectural-design'],
    faqs: [
      {
        question: 'How does NAS design for monsoon drainage and plinth safety in Velachery?',
        answer:
          'Stage 01 verifies road levels and soil data before fixing finished plinth elevation, sump collars, backflow-safe drainage slopes, and elevated electrical panel placement.',
      },
    ],
  },
  {
    slug: 't-nagar',
    path: '/locations/t-nagar/',
    name: 'T. Nagar',
    zone: 'Central Chennai',
    seoTitle: 'Architects & Home Renovation in T. Nagar, Chennai — NAS Design',
    metaDescription:
      'Compact plot architecture, structural home renovations, daylight courtyards, and turnkey construction in T. Nagar, Chennai—minutes from our Nungambakkam studio.',
    heroLead:
      'Just minutes from Valluvarkottam, T. Nagar residential lanes reward razor-sharp CAD space planning, quiet acoustic envelopes, and light-well courtyards on dense urban plots.',
    plotProfile: 'Tightly bordered urban lots, multi-family rebuilds, and older masonry/RCC houses needing structure-first modernization.',
    soilNote: 'Dense urban plots require neighbor-safe excavation planning, underpinning awareness, and soil checks before foundation pours.',
    climateNote: 'Internal vertical light wells and top-floor cool-roof insulation bring soft daylight and natural exhaust into narrow plots flanked by party walls.',
    cmdaNote: 'Early verification of road width, FSI eligibility, setbacks, and staging logistics saves weeks during approvals and execution.',
    distanceNote: 'Under 10 minutes from our Nungambakkam studio on Valluvarkottam High Road.',
    focusServices: ['compact-plot-optimization', 'structural-renovation', 'architectural-design', 'turnkey-civil-construction'],
    faqs: [
      {
        question: 'Can you bring natural daylight into a narrow T. Nagar plot surrounded by buildings?',
        answer:
          'Yes. Double-height skylight shafts, ventilated staircase cores, and strategic north-facing light wells pull daylight deep into dense urban lots without compromising privacy.',
      },
    ],
  },
];

export const GUIDE_PAGES: readonly GuidePageData[] = [
  {
    slug: 'house-construction-cost-chennai',
    path: '/guides/house-construction-cost-chennai/',
    title: 'House Construction Cost Per Sq.Ft in Chennai (2026 Guide)',
    shortTitle: 'Construction Cost Guide',
    seoTitle: 'House Construction Cost Per Sq.Ft in Chennai (2026) | BOQ Breakdown',
    metaDescription:
      'Indicative 2026 turnkey house construction rates in Chennai: Basic ₹1,850–₹2,250, Standard ₹2,300–₹2,850, Luxury ₹2,900–₹4,000+/sq.ft, plus add-ons and hidden costs.',
    category: 'Pricing & BOQ',
    readTime: '6 min read',
    updatedDate: '2026-12-24',
    quickAnswer:
      'In 2026, turnkey residential house construction in Chennai typically costs ₹1,850–₹2,250 per sq.ft (Basic/Essential), ₹2,300–₹2,850 per sq.ft (Standard/Premium), and ₹2,900–₹4,000+ per sq.ft (Luxury villas). Add-ons like modular interiors (₹1,400–₹3,200+/sq.ft), compound walls, sumps, borewells, and statutory deposits are typically budgeted separately.',
    keyTakeaways: [
      'Always compare named material brands and steel/cement specs—not just headline per-sq.ft rates.',
      'Calculate area definitions clearly: balconies, porticos, and open terraces are commonly billed at adjusted percentages.',
      'Run a soil test before locking footing budgets—ECR sand and Velachery clay require very different foundation steel.',
    ],
    sections: [
      {
        heading: 'Indicative 2026 Chennai Turnkey Rate Brackets',
        paragraphs: [
          'The headline square-foot rate reflects material specification tier, structural complexity, and finishing quality. Use the table below for preliminary budgeting before commissioning a site-specific Bill of Quantities (BOQ).',
        ],
        table: {
          caption: 'Indicative Chennai Turnkey Residential Construction Brackets (2026)',
          headers: ['Tier', 'Indicative Rate', 'Typical Use Case', 'Core Spec Expectations'],
          rows: [
            ['Basic / Essential', '₹1,850 – ₹2,250 / sq.ft', 'Rental units & tight budgets', 'Standard ISI steel & cement, basic 2×2 vitrified tiles, aluminium/basic UPVC windows, standard sanitary fittings'],
            ['Standard / Premium', '₹2,300 – ₹2,850 / sq.ft', 'Modern family homes & duplexes', 'Fe-550D TMT bars, reputed cement grades, 4×2 tiles/granite stairs, mesh UPVC, branded waterproofing & switches'],
            ['Luxury / Bespoke', '₹2,900 – ₹4,000+ / sq.ft', 'Architect-designed villas', 'Large-format tiles/stone, teak main doors, acoustic aluminium/UPVC, architectural facades, automation provisions'],
          ],
        },
      },
      {
        heading: 'Common Extra Costs Outside the Base Sq.Ft Rate',
        paragraphs: [
          'Low per-sq.ft quotes frequently omit site-development and utility items that later add 12%–25% to total spend. Confirm each item explicitly in writing before signing:',
        ],
        bullets: [
          'Interiors & modular kitchens (often ₹1,400–₹3,200+ / sq.ft extra depending on BWP/WPC and finish tier)',
          'Compound wall, MS/teak gate, and paver landscaping',
          'Underground sump, overhead water tank, and septic/STP provisions',
          'Soil test report, borewell drilling, and EB/CMWSSB statutory connection fees',
          'High-SRI cool-roof terrace tiles and extra deep cantilevered structural overhangs',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much does a 2,000 sq.ft house cost to build in Chennai?',
        answer:
          'At indicative Standard/Premium rates (₹2,300–₹2,850/sq.ft), core civil construction for 2,000 sq.ft typically falls around ₹46–₹57 Lakhs before site extras (compound wall, sump, EB/water deposits) and bespoke interiors.',
      },
      {
        question: 'How do I estimate my own plot quickly?',
        answer:
          'Use the free interactive NAS Chennai Cost Estimator at /pricing/ to test built-up area, tier, and site add-ons before requesting a customized line-item BOQ.',
      },
    ],
    relatedGuideSlugs: ['boq-vs-per-sqft-package-chennai', 'chennai-soil-test-foundation-guide'],
    ctaText: 'Run the interactive Chennai Cost Estimator to preview your plot range.',
  },
  {
    slug: 'boq-vs-per-sqft-package-chennai',
    path: '/guides/boq-vs-per-sqft-package-chennai/',
    title: 'Line-Item BOQ vs. Per-Sq.Ft Packages in Chennai',
    shortTitle: 'BOQ vs Package Guide',
    seoTitle: 'BOQ vs Per-Sq.Ft Construction Packages in Chennai | Avoid Hidden Costs',
    metaDescription:
      'Compare transparent line-item Bill of Quantities (BOQ) contracts against rigid per-sq.ft turnkey packages in Chennai. Spot hidden contractor escalation traps early.',
    category: 'Pricing & BOQ',
    readTime: '5 min read',
    updatedDate: '2026-12-24',
    quickAnswer:
      'A per-sq.ft package bundles vague allowances under a single rate, making it easy to miss brand downgrades or pay extra for upgrades mid-build. A line-item Bill of Quantities (BOQ) itemizes exact quantities, unit rates, and named brands (e.g., Fe-550D steel, M25 concrete, waterproofing chemistry, BWP marine ply) before excavation—eliminating hidden markups.',
    keyTakeaways: [
      'Lower headline per-sq.ft rates often hide shallow foundation caps, lower steel allowance, or unbranded fixtures.',
      'A BOQ lets you compare two builders apples-to-apples on the exact same drawing set.',
      'Milestone billing tied to stage inspections protects homeowners better than large upfront advances.',
    ],
    sections: [
      {
        heading: 'Side-by-Side Comparison',
        paragraphs: [
          'Understanding contract structure before choosing a turnkey builder saves far more money than negotiating ₹50/sq.ft off an opaque estimate.',
        ],
        table: {
          caption: 'Line-Item BOQ vs. Generic Per-Sq.Ft Package',
          headers: ['Criteria', 'Line-Item BOQ Contract', 'Generic Per-Sq.Ft Package'],
          rows: [
            ['Price Clarity', 'Exact quantity × unit rate per work item', 'Single headline figure with bundled allowances'],
            ['Material Brands', 'Explicitly locked (steel grade, cement, waterproofing, hardware)', 'Often "equivalent" clauses or price-capped substitutions'],
            ['Extras / Variations', 'Transparent measured variation rate agreed upfront', 'Frequent mid-build change orders & upgrade premiums'],
            ['Soil / Footing Changes', 'Adjusted transparently on actual measured volume', 'Often triggers lump-sum renegotiation post-excavation'],
          ],
        },
      },
      {
        heading: 'Five Clauses to Check Before Signing',
        paragraphs: ['Whether you hire NAS or another Chennai studio, inspect these five contract clauses closely:'],
        bullets: [
          'Exact TMT steel grade (Fe-550D) and concrete mix ratio (e.g., M25) with third-party cube/test logs',
          'Waterproofing chemistry brand, layer count, and flood-test duration for toilets and terraces',
          'Window glass thickness, track series, and mosquito-mesh inclusion',
          'Sump capacity, overhead tank capacity, compound wall running feet, and gate specification',
          'Payment milestones linked to completed, inspected stages—never blind calendar dates',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can a homeowner get a BOQ before committing to full construction?',
        answer:
          'Yes. In NAS’s 6-week pre-construction roadmap, Stage 04 delivers the full signed line-item BOQ and milestone schedule once architectural, structural, and MEP GFC drawings are locked.',
      },
    ],
    relatedGuideSlugs: ['house-construction-cost-chennai', 'cmda-gcc-approval-checklist-chennai'],
    ctaText: 'Book a Stage 01 feasibility review to build a clean line-item BOQ.',
  },
  {
    slug: 'west-facing-plot-cooling-chennai',
    path: '/guides/west-facing-plot-cooling-chennai/',
    title: 'How to Cool a West-Facing Plot in Chennai (Passive Physics)',
    shortTitle: 'West-Facing Cooling',
    seoTitle: 'West-Facing House Heat Reduction Chennai | Passive Cooling Guide — NAS',
    metaDescription:
      'Lower indoor heat by up to 4.2°C on West-facing Chennai plots using utility buffers, East-to-North sea breeze cross-ventilation, overhangs, and high-SRI cool roofs.',
    category: 'Design & Climate',
    readTime: '5 min read',
    updatedDate: '2026-12-24',
    quickAnswer:
      'To keep a West-facing Chennai house naturally cooler, avoid placing bedrooms directly behind unshaded West walls. Buffer the West facade with staircases, wardrobes, and toilets; pull Bay of Bengal sea breezes through East glazing across an open living axis toward North exhaust vents; add deep RCC overhangs; and finish terraces with high-SRI cool-roof tiles—targeting up to a 4.2°C ceiling temperature drop.',
    keyTakeaways: [
      'Service buffers (staircases, baths, storage) absorb afternoon solar load instead of living spaces.',
      'True cross-ventilation needs both an East intake opening and an unobstructed North/stack-effect exhaust.',
      'Top-floor roof radiation accounts for a massive share of peak Chennai summer discomfort.',
    ],
    sections: [
      {
        heading: 'Four Proven Passive-Cooling Layers for Chennai',
        paragraphs: [
          'Good building physics costs almost nothing extra when designed on paper—unlike running multiple inverter ACs every afternoon for 30 years.',
        ],
        bullets: [
          'Thermal Utility Buffer (West): Position staircases, utility balconies, wardrobes, and bathrooms along the West wall to delay afternoon heat transfer.',
          'Sea-Breeze Axis (East → North): Pair generous East openings with aligned internal doorways and North/courtyard vents to establish steady air movement.',
          'Deep Horizontal & Vertical Shading: Cantilevered RCC slabs and vertical louvres stop high-angle solar rays from striking glass directly.',
          'High-SRI Cool-Roof Terrace: Elastomeric waterproofing beneath solar-reflective high-albedo tiles lowers roof-slab heat soak dramatically.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is a West-facing plot bad in Chennai?',
        answer:
          'No—West-facing plots often offer attractive pricing and evening street light. They only overheat when planned with unshaded West bedrooms and blocked East-to-North airflow.',
      },
    ],
    relatedGuideSlugs: ['bwp-marine-ply-vs-hdhmr-chennai', 'chennai-soil-test-foundation-guide'],
    ctaText: 'Test the live West heat buffer & sea breeze CAD Lab on our homepage.',
  },
  {
    slug: 'cmda-gcc-approval-checklist-chennai',
    path: '/guides/cmda-gcc-approval-checklist-chennai/',
    title: 'CMDA & GCC Building Approval Checklist (Chennai Overview)',
    shortTitle: 'CMDA Approval Checklist',
    seoTitle: 'CMDA & GCC Building Approval Checklist Chennai | Practical Guide — NAS',
    metaDescription:
      'Practical overview of documents, plot checks, setbacks, rainwater harvesting, and typical steps before residential building approval in Chennai (CMDA / GCC).',
    category: 'Approvals & Planning',
    readTime: '5 min read',
    updatedDate: '2026-12-24',
    quickAnswer:
      'Before breaking ground on a residential build in Chennai, verify layout approval status, patta/title deeds, Encumbrance Certificate (EC), plot FMB sketch, street width, applicable setbacks/FSI under current Tamil Nadu Combined Development and Building Rules (TNCDBR), rainwater harvesting, and parking requirements. Exact fees and rules should always be verified against current CMDA / Greater Chennai Corporation portals.',
    keyTakeaways: [
      'Confirm road width and plot dimensions physically on-site—paper patta figures sometimes differ from compound reality.',
      'Check CRZ proximity early for plots along ECR, Adyar, and Thiruvanmiyur.',
      'Lock architectural drawings to compliant setbacks before pouring money into 3D facade tweaks.',
    ],
    sections: [
      {
        heading: 'Core Documents Homeowners Should Gather First',
        paragraphs: [
          'Bringing these core documents to your Stage 01 feasibility review speeds up both layout zoning and approval submission:',
        ],
        bullets: [
          'Registered Sale Deed / Title documents and up-to-date Patta / Chitta copy',
          'Recent Encumbrance Certificate (EC) and layout approval copy (CMDA/DTCP, if applicable)',
          'FMB (Field Measurement Book) sketch showing exact boundary angles and dimensions',
          'Property tax / vacant land receipt (where applicable) and existing building sketch for renovations',
          'Geotechnical soil test report prior to finalizing RCC structural drawings',
        ],
      },
      {
        heading: 'Important Regulatory Note',
        paragraphs: [
          'TNCDBR, FSI slabs, premium FSI options, and portal workflows are updated periodically by Tamil Nadu authorities. Treat this checklist as practical orientation and verify final statutory requirements with your licensed architect and the official CMDA/GCC portal prior to filing.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does NAS verify setbacks before starting 3D design?',
        answer:
          'Yes. Setbacks, road-width impact, parking bays, and rainwater harvesting zones are verified in Stage 01 before spatial zoning and 3D elevation work begin.',
      },
    ],
    relatedGuideSlugs: ['house-construction-cost-chennai', 'boq-vs-per-sqft-package-chennai'],
    ctaText: 'Share your plot sketch and locality to start a Stage 01 feasibility check.',
  },
  {
    slug: 'bwp-marine-ply-vs-hdhmr-chennai',
    path: '/guides/bwp-marine-ply-vs-hdhmr-chennai/',
    title: 'BWP Marine Ply vs. HDHMR vs. WPC for Chennai Humidity',
    shortTitle: 'BWP vs HDHMR vs WPC',
    seoTitle: 'BWP Marine Ply vs HDHMR vs WPC in Chennai | Coastal Interiors Guide',
    metaDescription:
      'Which board survives Chennai coastal humidity? Compare BWP marine plywood, HDHMR, and WPC for modular kitchens, wardrobes, and wet-zone vanity cabinets.',
    category: 'Interiors & Materials',
    readTime: '4 min read',
    updatedDate: '2026-12-24',
    quickAnswer:
      'For humid coastal Chennai interiors, pair BWP (Boiling Water Proof, IS:710) marine-grade plywood for structural kitchen/wardrobe carcasses with WPC (Wood Polymer Composite) boards directly around wet under-sink and vanity zones. Reserve HDHMR mainly for dry-zone CNC shutters or decorative wall paneling—avoid particle board and plain MDF near moisture.',
    keyTakeaways: [
      'Sink base cabinets fail first in Chennai kitchens—WPC eliminates swelling completely.',
      'Check exact ISI stamping (IS:710 for BWP) rather than trusting verbal "waterproof ply" labels.',
      'Edge-banding quality and concealed silicone seals matter just as much as the core board.',
    ],
    sections: [
      {
        heading: 'Coastal Material Comparison Matrix',
        paragraphs: [
          'Choosing the right board per zone balances budget against 10+ year coastal durability instead of over-spending everywhere or failing early under the sink.',
        ],
        table: {
          caption: 'Best Core Board by Zone for Chennai Homes',
          headers: ['Material', 'Moisture Resistance', 'Screw Hold', 'Best Chennai Zone'],
          rows: [
            ['BWP Marine Ply (IS:710)', 'Very High', 'Excellent', 'Kitchen carcasses, tall units, coastal wardrobes'],
            ['WPC Board', '100% Waterproof / Termite-Proof', 'Good (use proper hinges/screws)', 'Under-sink cabinets, bathroom vanities, damp ground walls'],
            ['HDHMR', 'Moderate–High (water-resistant, not waterproof)', 'Good', 'Dry-zone CNC shutters, routed panels, interior trim'],
            ['MDF / Particle Board', 'Low', 'Poor after moisture', 'Avoid in Chennai wet zones and coastal ground floors'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'Is WPC better than BWP marine ply for the entire kitchen?',
        answer:
          'WPC excels in 100% wet under-sink and bathroom zones, while BWP marine ply delivers superior stiffness and screw holding for overhead cabinets and heavy tandem drawers.',
      },
    ],
    relatedGuideSlugs: ['west-facing-plot-cooling-chennai', 'house-construction-cost-chennai'],
    ctaText: 'Planning humidity-safe interiors or a modular kitchen? Talk to our studio desk.',
  },
  {
    slug: 'chennai-soil-test-foundation-guide',
    path: '/guides/chennai-soil-test-foundation-guide/',
    title: 'Chennai Soil Test & Foundation Guide (ECR Sand vs. Clay)',
    shortTitle: 'Soil Test Guide',
    seoTitle: 'Soil Test for House Construction in Chennai | ECR Sand vs Clay Guide',
    metaDescription:
      'Why soil profiles across Chennai (ECR coastal sand, Velachery clay, central urban fill) dictate foundation type, steel tonnage, and waterproofing cost before building.',
    category: 'Structural Engineering',
    readTime: '4 min read',
    updatedDate: '2026-12-24',
    quickAnswer:
      'Chennai soil varies dramatically across short distances—from coastal sand along ECR/Adyar/Thiruvanmiyur to softer clay/marsh strata in Velachery/South-West belts and mixed urban fill in central Chennai. Running a geotechnical borehole soil test before structural design prevents both unsafe under-designed footings and wasteful over-spending on unnecessary concrete.',
    keyTakeaways: [
      'A soil test costs a tiny fraction of total build spend yet determines foundation type (isolated, combined, raft, or pile).',
      'Coastal plots need dense concrete cover blocks and mix specs to guard Fe-550D steel against salt corrosion.',
      'High monsoon water tables affect basement feasibility and underground sump buoyancy design.',
    ],
    sections: [
      {
        heading: 'How Chennai Soil Zones Shape Foundation Engineering',
        paragraphs: [
          'Two identical 2,400 sq.ft duplex designs on ECR and in Velachery should never share a blind copy-paste footing drawing:',
        ],
        table: {
          caption: 'Typical Chennai Sub-Surface Tendencies (Always Verify With On-Site Borehole Test)',
          headers: ['General Belt', 'Typical Soil Profile', 'Engineering Considerations'],
          rows: [
            ['ECR, Adyar, Thiruvanmiyur', 'Coastal sand & alluvial silt', 'Dewatering planning, sulfate/chloride-aware concrete cover, sump buoyancy'],
            ['Velachery & South-West Pockets', 'Softer clay / compressible layers', 'Safe bearing capacity checks, plinth elevation, settlement & moisture control'],
            ['Nungambakkam, T. Nagar, Anna Nagar', 'Firm sandy-clay to mixed urban fill', 'Verify older demolition fill depth before placing isolated/combined footings'],
          ],
        },
      },
    ],
    faqs: [
      {
        question: 'When should a soil test be done during planning?',
        answer:
          'Right after Stage 01 feasibility and before your structural engineer finalizes RCC footing and column-tie drawings in Stage 03.',
      },
    ],
    relatedGuideSlugs: ['house-construction-cost-chennai', 'boq-vs-per-sqft-package-chennai'],
    ctaText: 'Need a soil-aware structural review for your Chennai plot? Contact NAS.',
  },
];

export const MATERIAL_COMPARISON_ROWS = [
  ['TMT Steel', 'ISI Fe-500 / Fe-550D standard', 'Fe-550D reputed branded TMT', 'Fe-550D primary mill TMT'],
  ['Cement & Concrete', 'ISI OPC/PPC, M20/M25 mix', 'Branded OPC/PPC, M25 lab-checked', 'Branded mix + admixtures for coastal exposure'],
  ['Waterproofing', 'Standard terrace coat', '2-stage chemical + flood test', 'Multi-layer elastomeric + high-SRI cool roof'],
  ['Flooring', '2×2 ft vitrified tiles', '4×2 ft vitrified + granite stairs', 'Large-format vitrified / natural stone'],
  ['Windows', 'Aluminium / basic UPVC', 'Branded UPVC + mosquito mesh', 'Acoustic slimline aluminium / multi-track UPVC'],
  ['Interiors Carcass*', 'MR / Commercial ply (dry zones)', 'BWP Marine Ply + WPC wet zones', 'BWP Marine + WPC + fluted teak / veneer'],
  ['Electrical & Plumbing', 'ISI FRLS wires & CPVC', 'Branded modular switches & CPVC/PPR', 'Home-automation ready + concealed diverters'],
] as const;

export const ALL_STATIC_ROUTES = [
  '/',
  '/pricing/',
  '/services/',
  ...SERVICE_PAGES.map((s) => s.path),
  '/locations/',
  ...LOCATION_PAGES.map((l) => l.path),
  '/guides/',
  ...GUIDE_PAGES.map((g) => g.path),
] as const;

export function getServiceByPath(path: string): ServicePageData | undefined {
  return SERVICE_PAGES.find((s) => s.path === path);
}

export function getLocationByPath(path: string): LocationPageData | undefined {
  return LOCATION_PAGES.find((l) => l.path === path);
}

export function getGuideByPath(path: string): GuidePageData | undefined {
  return GUIDE_PAGES.find((g) => g.path === path);
}

export interface RouteHeadMetadata {
  title: string;
  description: string;
  canonical: string;
  ogImage: string;
  jsonLdGraph: Record<string, unknown>[];
}

function makeBreadcrumb(crumbs: BreadcrumbCrumb[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: c.name,
      item: `${STUDIO.siteUrl}${c.href}`,
    })),
  };
}

function makeFaqNode(faqs: PageFaq[], id: string) {
  return {
    '@type': 'FAQPage',
    '@id': id,
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function getSubPageHeadMeta(path: string): RouteHeadMetadata | null {
  if (path === '/') return null;

  const orgRef = { '@id': `${STUDIO.siteUrl}/#organization` };

  if (path === '/pricing/') {
    const canonical = `${STUDIO.siteUrl}/pricing/`;
    return {
      title: 'Chennai Construction Cost Calculator (2026) | BOQ Estimator — NAS',
      description:
        'Estimate indicative 2026 Chennai house construction, turnkey interiors, and architectural design costs per sq.ft. Compare Basic, Standard, and Luxury material specs.',
      canonical,
      ogImage: `${STUDIO.siteUrl}/assets/og-image.png`,
      jsonLdGraph: [
        {
          '@type': 'WebApplication',
          name: 'NAS Chennai Construction & Interiors Cost Estimator',
          url: canonical,
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'All',
          provider: orgRef,
          offers: { '@type': 'Offer', price: '0', priceCurrency: 'INR' },
        },
        makeBreadcrumb([
          { name: 'Home', href: '/' },
          { name: 'Cost Estimator', href: '/pricing/' },
        ]),
      ],
    };
  }

  if (path === '/services/') {
    const canonical = `${STUDIO.siteUrl}/services/`;
    return {
      title: 'Architecture, Turnkey Civil & Interior Services in Chennai — NAS',
      description:
        'Explore six integrated residential services in Chennai: architectural design, turnkey civil construction, bespoke interiors, modular kitchens, compact plot optimization, and renovations.',
      canonical,
      ogImage: `${STUDIO.siteUrl}/assets/og-image.png`,
      jsonLdGraph: [
        {
          '@type': 'CollectionPage',
          name: 'NAS Design & Construction Services — Chennai',
          url: canonical,
          about: orgRef,
        },
        makeBreadcrumb([
          { name: 'Home', href: '/' },
          { name: 'Services', href: '/services/' },
        ]),
      ],
    };
  }

  const svc = getServiceByPath(path);
  if (svc) {
    const canonical = `${STUDIO.siteUrl}${svc.path}`;
    return {
      title: svc.seoTitle,
      description: svc.metaDescription,
      canonical,
      ogImage: `${STUDIO.siteUrl}${svc.image}`,
      jsonLdGraph: [
        {
          '@type': 'Service',
          name: svc.title,
          description: svc.metaDescription,
          serviceType: svc.tag,
          url: canonical,
          provider: orgRef,
          areaServed: CHENNAI_SERVICE_AREAS.map((area) => ({ '@type': 'Place', name: `${area}, Chennai` })),
        },
        makeFaqNode(svc.faqs, `${canonical}#faq`),
        makeBreadcrumb([
          { name: 'Home', href: '/' },
          { name: 'Services', href: '/services/' },
          { name: svc.title, href: svc.path },
        ]),
      ],
    };
  }

  if (path === '/locations/') {
    const canonical = `${STUDIO.siteUrl}/locations/`;
    return {
      title: 'Chennai Service Areas | Nungambakkam, Anna Nagar, Adyar, ECR, OMR — NAS',
      description:
        'Residential architecture and turnkey civil construction tailored to local Chennai soil, climate, and CMDA rules across 8 key neighborhoods and coastal corridors.',
      canonical,
      ogImage: `${STUDIO.siteUrl}/assets/og-image.png`,
      jsonLdGraph: [
        {
          '@type': 'CollectionPage',
          name: 'Chennai Areas Served — NAS Design & Construction',
          url: canonical,
          about: orgRef,
        },
        makeBreadcrumb([
          { name: 'Home', href: '/' },
          { name: 'Chennai Locations', href: '/locations/' },
        ]),
      ],
    };
  }

  const loc = getLocationByPath(path);
  if (loc) {
    const canonical = `${STUDIO.siteUrl}${loc.path}`;
    return {
      title: loc.seoTitle,
      description: loc.metaDescription,
      canonical,
      ogImage: `${STUDIO.siteUrl}/assets/og-image.png`,
      jsonLdGraph: [
        {
          '@type': ['HomeAndConstructionBusiness', 'GeneralContractor'],
          name: `${STUDIO.name} — ${loc.name}, Chennai`,
          url: canonical,
          telephone: '+91-99522-40055',
          email: STUDIO.primaryEmail,
          parentOrganization: orgRef,
          areaServed: { '@type': 'Place', name: `${loc.name}, Chennai, Tamil Nadu` },
        },
        makeFaqNode(loc.faqs, `${canonical}#faq`),
        makeBreadcrumb([
          { name: 'Home', href: '/' },
          { name: 'Chennai Locations', href: '/locations/' },
          { name: loc.name, href: loc.path },
        ]),
      ],
    };
  }

  if (path === '/guides/') {
    const canonical = `${STUDIO.siteUrl}/guides/`;
    return {
      title: 'Chennai Home Construction & Architecture Guides — NAS Knowledge Hub',
      description:
        'Clear, engineering-backed guides for Chennai homeowners: 2026 cost per sq.ft, BOQ vs packages, West-facing cooling, CMDA approvals, BWP vs WPC, and soil testing.',
      canonical,
      ogImage: `${STUDIO.siteUrl}/assets/og-image.png`,
      jsonLdGraph: [
        {
          '@type': 'CollectionPage',
          name: 'Chennai Architecture & Construction Guides — NAS',
          url: canonical,
          publisher: orgRef,
        },
        makeBreadcrumb([
          { name: 'Home', href: '/' },
          { name: 'Guides', href: '/guides/' },
        ]),
      ],
    };
  }

  const guide = getGuideByPath(path);
  if (guide) {
    const canonical = `${STUDIO.siteUrl}${guide.path}`;
    return {
      title: guide.seoTitle,
      description: guide.metaDescription,
      canonical,
      ogImage: `${STUDIO.siteUrl}/assets/og-image.png`,
      jsonLdGraph: [
        {
          '@type': 'Article',
          headline: guide.title,
          description: guide.metaDescription,
          datePublished: guide.updatedDate,
          dateModified: guide.updatedDate,
          author: [
            { '@id': `${STUDIO.siteUrl}/#roshan-sanofar` },
            { '@id': `${STUDIO.siteUrl}/#abdul-hakeem` },
          ],
          publisher: orgRef,
          mainEntityOfPage: canonical,
          inLanguage: 'en-IN',
        },
        makeFaqNode(guide.faqs, `${canonical}#faq`),
        makeBreadcrumb([
          { name: 'Home', href: '/' },
          { name: 'Guides', href: '/guides/' },
          { name: guide.shortTitle, href: guide.path },
        ]),
      ],
    };
  }

  return null;
}
