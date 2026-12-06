import type { Dictionary } from './types';

export const en: Dictionary = {
  meta: {
    home: {
      title: 'HUURBAKEN — Direct Acquisition for Rented German Homes',
      description:
        'We acquire leased apartments, multi-family buildings, and residential portfolios directly from owners across Germany—discreetly, without brokers, and with full §566 BGB tenant continuity.',
    },
    howItWorks: {
      title: 'HUURBAKEN — How It Works',
      description:
        'Four structured stages from initial property inquiry to German Notar closing—designed around direct communication and tenant peace of mind.',
    },
    about: {
      title: 'HUURBAKEN — About Huurbaken',
      description:
        'Huurbaken is a direct German residential property buyer giving landlords, families, and portfolio owners a calm, off-market path forward.',
    },
    faq: {
      title: 'HUURBAKEN — Frequently Asked Questions',
      description:
        'Practical details on German tenancy continuity, off-market confidentiality, Notar transfer, and how direct inquiries work.',
    },
    contact: {
      title: 'HUURBAKEN — Request a Property Assessment',
      description:
        'Share just the essentials for a quick callback, or include full building details for an accelerated confidential property review.',
    },
    privacy: {
      title: 'HUURBAKEN — Privacy Policy & Legal',
      description:
        'How Huurbaken handles inquiry data submitted through this website under German DSGVO.',
    },
    notFound: {
      title: 'HUURBAKEN — 404 Not Found',
      description: 'The requested page could not be located.',
    },
  },
  nav: {
    home: 'Home',
    howItWorks: 'How It Works',
    about: 'About',
    faq: 'FAQ',
    contact: 'Contact',
    ctaHome: 'Leave Details',
    ctaSubpage: 'Request Assessment',
    languageLabel: 'Language',
    openMenu: 'Open navigation menu',
    closeMenu: 'Close navigation menu',
  },
  footer: {
    tagline:
      'Direct principal acquisition of rented residential real estate across Germany. Calm, discreet, and broker-free.',
    navigationHeading: 'Navigation',
    acquisitionsHeading: 'Acquisitions',
    legalHeading: 'Legal',
    acquisitionsLinks: {
      apartment: 'Rented Apartments',
      multiFamily: 'Multi-Family Buildings',
      inherited: 'Inherited Properties',
      portfolio: 'Residential Portfolios',
    },
    privacyLabel: 'Privacy Policy',
    impressumLabel: 'Impressum',
    copyright: '© 2026 Huurbaken GmbH. All rights reserved.',
    cities: 'Berlin · Düsseldorf · Frankfurt am Main',
  },
  quickForm: {
    fullNamePlaceholder: 'Full Name',
    contactPlaceholder: 'Email or Phone',
    propertyTypes: {
      'multi-family': 'Multi-Family Building',
      apartment: 'Rented Apartment',
      inherited: 'Inherited Property',
      portfolio: 'Residential Portfolio',
    },
    cityPlaceholder: 'German City',
    consentLabel:
      'I agree that Huurbaken processes these details solely to respond to my inquiry.',
    submitLabel: 'Request Confidential Callback',
    submittingLabel: 'Sending Request...',
    successTitle: 'Callback Request Received',
    successMessage:
      'Thank you. Our acquisition desk has received your details and will respond within 24–48 hours.',
    referenceLabel: 'Submitted Reference',
    submitAnother: 'Submit another property',
    errorGeneric:
      'Unable to send your inquiry right now. Please try again or use our dedicated contact page.',
    validation: {
      fullNameRequired: 'Please enter your name.',
      contactRequired: 'Please enter a valid email address or phone number.',
      cityRequired: 'Please enter the German city or postal code.',
      consentRequired: 'Please confirm data processing consent.',
    },
  },
  home: {
    heroTitle: 'Direct acquisition for rented German homes',
    heroImageAlt: 'Sunlit German residential apartment building facade',
    heroThumbAlt: 'Gründerzeit residential facade thumbnail',
    heroCardEyebrow: 'DIRECT PRINCIPAL',
    heroCardAction: '48h Review →',
    heroWordmark: 'Huurbaken',
    approachEyebrow: 'OUR APPROACH',
    approachStatement:
      'We acquire leased apartments, multi-family buildings, and residential portfolios directly from owners across Germany—discreetly, without brokers, and with full §566 BGB tenant continuity.',
    approachLink: 'Learn more →',
    scaleTitle: 'Every property, regardless of scale',
    scaleCards: [
      {
        num: '01',
        title: 'Rented Apartments',
        subtitle: 'Eigentumswohnungen',
        imageAlt: 'Rented apartment building',
      },
      {
        num: '02',
        title: 'Multi-Family Buildings',
        subtitle: 'Mehrfamilienhäuser',
        imageAlt: 'Multi-family residential building',
      },
      {
        num: '03',
        title: 'Inherited Properties',
        subtitle: 'Erbengemeinschaften',
        imageAlt: 'Inherited residential property',
      },
      {
        num: '04',
        title: 'Residential Portfolios',
        subtitle: 'Multi-Address Holdings',
        imageAlt: 'Residential portfolio streetscape',
      },
    ],
    processEyebrow: 'FIVE-STAGE ACQUISITION',
    processImageAlt: 'German residential streetscape in warm daylight',
    processSteps: [
      {
        word: 'Submit',
        tag: 'STAGE 01 · 30 SECONDS',
        text: 'Share basic address and unit count—no documents needed to start.',
      },
      {
        word: 'Review',
        tag: 'STAGE 02 · 24–48 HOURS',
        text: 'Direct principal evaluation of location, tenancy mix, and mandate fit.',
      },
      {
        word: 'Discuss',
        tag: 'STAGE 03 · CONFIDENTIAL',
        text: 'Calm, peer-to-peer discussion of your timeline and indicative price.',
      },
      {
        word: 'Inspect',
        tag: 'STAGE 04 · SINGLE VISIT',
        text: 'One coordinated building walkthrough with minimal tenant disruption.',
      },
      {
        word: 'Notar',
        tag: 'STAGE 05 · GERMAN NOTAR',
        text: 'Standard Notar purchase deed with full §566 BGB lease continuity.',
      },
    ],
    processStartCta: 'Start',
    scopeEyebrow: 'ACQUISITION PROFILE',
    scopeTitle: 'Regional scope, lasting clarity',
    scopeTabs: {
      all: 'All',
      apartments: 'Apartments',
      multiFamily: 'Multi-Family',
      portfolios: 'Portfolios',
    },
    scopeRows: [
      {
        num: '01',
        title: 'North Rhine-Westphalia & Rhineland',
        filterCategories: ['apartments', 'multiFamily', 'portfolios'],
        description:
          'Active principal mandate across Düsseldorf, Cologne, Bonn, Essen, and Münster for occupied residential buildings and leased condominium clusters.',
        regionLabel: 'Region',
        regionValue: 'NRW Metropolitan Belt',
        unitsLabel: 'Typical Units',
        unitsValue: '4 – 80+ Residential Units',
        imageAlt: 'Rhineland residential apartment building',
        prefillLabel: 'Assess a property in NRW →',
      },
      {
        num: '02',
        title: 'Berlin & Potsdam',
        filterCategories: ['apartments', 'multiFamily', 'portfolios'],
        description:
          'Gründerzeit Mehrfamilienhäuser and leased apartment packages across all inner and outer districts.',
        regionLabel: 'Region',
        regionValue: 'Berlin & Brandenburg',
        unitsLabel: 'Typical Units',
        unitsValue: '1 – 60+ Residential Units',
        imageAlt: 'Berlin historic residential facade',
        prefillLabel: 'Assess a property in Berlin →',
      },
      {
        num: '03',
        title: 'Hamburg & Northern Germany',
        filterCategories: ['multiFamily', 'portfolios'],
        description:
          'Long-term residential holdings in Hamburg, Hanover, and Bremen.',
        regionLabel: 'Region',
        regionValue: 'Northern Metro Corridor',
        unitsLabel: 'Typical Units',
        unitsValue: '6 – 50+ Residential Units',
        imageAlt: 'Northern German multi-family residence',
        prefillLabel: 'Assess a property in Hamburg →',
      },
      {
        num: '04',
        title: 'Rhine-Main & Bavaria',
        filterCategories: ['apartments', 'multiFamily'],
        description:
          'Frankfurt am Main, Wiesbaden, Munich, and Nuremberg residential assets.',
        regionLabel: 'Region',
        regionValue: 'Hesse & Southern Germany',
        unitsLabel: 'Typical Units',
        unitsValue: '1 – 40+ Residential Units',
        imageAlt: 'Southern German residential building',
        prefillLabel: 'Assess a property in Rhine-Main →',
      },
    ],
    splitTitle: 'A calmer way to sell',
    splitCircleAlt: 'Sunlit German apartment interior detail',
    splitTallAlt: 'Tall vertical European luxury apartment interior with oak parquet',
    splitBody:
      'No portal listings, no weekend group viewings, and no brokerage fees. Just one direct principal buyer from first call to German Notar signing.',
    splitCta: 'Request Assessment',
    metricsEyebrow: 'DIRECT PRINCIPAL BENCHMARKS',
    metrics: [
      { value: '24–48h', label: 'Initial principal fit review' },
      { value: '0%', label: 'Seller broker commission' },
      { value: '100%', label: 'Off-market & §566 BGB compliant' },
      { value: '16', label: 'German federal states covered' },
    ],
    faqTitle: "Got questions? We've got answers",
    faqItems: [
      {
        question: 'What happens to existing tenants when I sell to Huurbaken?',
        answer:
          'Under German statutory law (§566 BGB), all existing residential leases remain in full effect and transfer seamlessly to Huurbaken.',
      },
      {
        question: 'Are there any broker or assessment fees?',
        answer:
          'No. Huurbaken is a principal buyer acquiring for its own portfolio—you pay zero commission.',
      },
      {
        question: 'Do I need a rent roll or energy certificate before reaching out?',
        answer:
          'No documents are needed for our initial 24–48h review. Share only your city, property type, and contact details.',
      },
      {
        question: 'Do you buy properties with deferred maintenance or legacy rents?',
        answer:
          'Yes. We acquire both stabilized core buildings and value-add properties requiring long-term capital investment.',
      },
      {
        question: 'How does the closing process work?',
        answer:
          'Every transaction is executed through a standard German Notar purchase deed with transparent Grundbuch settlement.',
      },
    ],
    bottomCtaImageAlt: 'Sunlit German residential courtyard and driveway',
    bottomCtaEyebrow: 'DIRECT PRINCIPAL DESK',
    bottomCtaTitle: 'Ready for a direct conversation?',
  },
  howItWorks: {
    eyebrow: 'PROCESS',
    title: 'A transparent path from first inquiry to Notar.',
    description:
      'Four structured stages designed around direct communication, tenant peace of mind, and clear decision milestones.',
    heroImageAlt: 'Sunlit German residential building facade',
    heroBadge: 'Average initial response: 24–48 hours',
    timelineEyebrow: 'FOUR-STAGE WORKFLOW',
    timelineImageAlt: 'Sunlit European apartment interior',
    stages: [
      {
        label: '01 Share Property Details',
        tag: 'STAGE 01 · NO DOCUMENTS NEEDED',
        desc: 'No documents required upfront. Only location, type, and basic tenancy context.',
        detailTitle: '01 · Share your property details',
        detailDescription:
          "Submit your property's city or address, building type, and contact preference. You do not need an exposé, rent roll, or energy certificate to start the conversation.",
        spec1Label: 'Timeline',
        spec1Value: '~2 minutes',
        spec2Label: 'Owner Prep',
        spec2Value: 'Contact & basic location only',
        imageAlt: 'German residential property exterior',
      },
      {
        label: '02 Internal Fit Review',
        tag: 'STAGE 02 · 24–48 HOURS',
        desc: 'Our acquisition principals evaluate location, unit mix, and mandate fit confidentially.',
        detailTitle: '02 · Confidential internal review',
        detailDescription:
          'Our investment team evaluates location fundamentals, residential structure, and regional fit internally—without publishing or forwarding your inquiry externally.',
        spec1Label: 'Timeline',
        spec1Value: '24–48 hours',
        spec2Label: 'Outcome',
        spec2Value: 'Initial fit confirmation',
      },
      {
        label: '03 Direct Conversation',
        tag: 'STAGE 03 · LIGHT DUE DILIGENCE',
        desc: 'A direct conversation reviewing leases, condition, and your preferred timeline.',
        detailTitle: '03 · Direct conversation & light due diligence',
        detailDescription:
          'In a peer-to-peer call in English, Dutch, or German, we review lease schedules, upkeep priorities, and agree on a single coordinated walkthrough if needed.',
        spec1Label: 'Focus',
        spec1Value: 'Leases, condition, and owner objectives',
      },
      {
        label: '04 Notarial Transfer (Notar)',
        tag: 'STAGE 04 · GERMAN NOTAR',
        desc: 'Formal Notar purchase agreement with seamless §566 BGB lease continuity.',
        detailTitle: '04 · Standard German Notar completion',
        detailDescription:
          'Once terms are agreed, transaction execution takes place before an independent German notary (Notar), ensuring legal clarity and transparent Grundbuch transfer.',
        spec1Label: 'Focus',
        spec1Value: 'Formal purchase agreement & handover',
      },
    ],
    stagesDetailTitle: 'Each stage in detail',
    prepTitle: 'No documents needed to begin',
    prepDescription:
      'Missing documents can wait until Stage 03. When we move forward together, these four items help us finalize an offer:',
    prepChecklist: [
      'Property address & living area (m²)',
      'Current net cold rent & units',
      'Overview of existing leases',
      'Recent maintenance history',
    ],
    prepCircleAlt: 'Bright German Altbau interior',
    prepTallAlt: 'Tall vertical architectural interior',
    bottomTitle: 'Ready to explore a direct sale?',
    bottomImageAlt: 'German residential driveway entrance',
  },
  about: {
    eyebrow: 'ABOUT HUURBAKEN',
    title: 'Built for the realities of selling tenanted property.',
    description:
      'Huurbaken is a direct German residential property buyer giving landlords, families, and portfolio owners a calm, off-market path forward.',
    heroImageAlt: 'German Gründerzeit apartment facade in soft daylight',
    heroBadge: 'Germany · Direct Residential Acquisition',
    statement:
      "We believe selling an occupied home shouldn't require public portals, twenty stranger viewings, or layers of intermediaries.",
    standards: [
      {
        label: '01 Discretion',
        text: 'Every inquiry stays off-market and private from tenants and neighbors.',
      },
      {
        label: '02 Directness',
        text: 'One principal counterparty reviewing your property from day one.',
      },
      {
        label: '03 Continuity',
        text: 'Existing leases stay intact under German law (§566 BGB / Kauf bricht nicht Miete).',
      },
    ],
    challengesTitle: 'Why tenanted sales need a specialist buyer',
    challengeLabel: 'Common Open-Market Friction',
    approachLabel: 'How Huurbaken Solves It',
    challenges: [
      {
        title: '01 Existing Tenancies',
        friction:
          'Owner-occupier buyers discount leased units heavily or ask for vacant possession.',
        solution:
          'We specialize exclusively in occupied residential holdings with full §566 BGB continuity.',
      },
      {
        title: '02 Off-Market Privacy',
        friction:
          'Public portal ads expose addresses, rents, and unsettled tenants.',
        solution:
          'Zero public listings, zero signage, and confidential principal review.',
      },
      {
        title: '03 Inherited & Co-Owned Homes',
        friction:
          'Erbengemeinschaften struggle with coordinating repairs and protracted buyer chains.',
        solution:
          'As-is acquisition with a single coordinated Notar deed and clear timeline.',
      },
      {
        title: '04 Zero Middlemen',
        friction:
          '3.57%–7.14% broker commissions and uncertain bank financing contingencies.',
        solution:
          '0% seller commission and direct principal capital certainty.',
      },
    ],
    ownersEyebrow: 'OWNERS WE WORK WITH',
    ownersTitle: 'Tailored to every ownership context',
    ownersCards: [
      {
        num: '01',
        title: 'Private Landlords',
        subtitle: 'Stepping back from rental management',
        imageAlt: 'Private landlord property',
      },
      {
        num: '02',
        title: 'Multi-Family Owners',
        subtitle: 'Selling whole Mehrfamilienhäuser quietly',
        imageAlt: 'Multi-family building',
      },
      {
        num: '03',
        title: 'Inherited Estates',
        subtitle: 'Heirs seeking clean, structured resolution',
        imageAlt: 'Inherited estate building',
      },
      {
        num: '04',
        title: 'Cross-Border & Dutch Owners',
        subtitle: 'Managing German properties remotely in EN/NL/DE',
        imageAlt: 'Cross-border residential holding',
      },
    ],
    metrics: [
      { value: '100%', label: 'Off-Market Discretion' },
      { value: '0%', label: 'Broker Fee (Maklerprovision)' },
      { value: '24–48h', label: 'Principal Fit Review' },
      { value: 'EN · NL · DE', label: 'Direct Communication' },
    ],
    transparencyNote:
      'Transparency Note: Huurbaken acquires residential properties directly as principal buyer. We do not act as a public brokerage or real-estate marketplace.',
    bottomTitle: 'Speak with our acquisition principals.',
    bottomDescription:
      'Share your property location and unit count for a confidential, zero-obligation assessment.',
    bottomCta: 'Request Assessment',
    bottomImageAlt: 'German residential driveway',
  },
  faq: {
    eyebrow: 'FAQ · KNOWLEDGE BASE',
    title: 'Clear answers for property owners.',
    description:
      'Practical details on German tenancy continuity, off-market confidentiality, and how direct inquiries work.',
    asideImageAlt: 'Residential interior detail',
    asideTitle: 'Have a property-specific question?',
    asideDescription:
      'Speak directly with our acquisition team without obligation.',
    asideCta: 'Request Assessment →',
    asideBadge: 'EN · NL · DE · Confidential',
    searchPlaceholder: 'Search topics: tenants, Notar, commission, inheritance...',
    emptyState: 'No matching questions found for your search.',
    emptyClear: 'Clear search & filters',
    categories: {
      all: 'All Topics',
      process: 'Process & Scope',
      tenants: 'Tenants & Law',
      discretion: 'Discretion & Data',
    },
    items: [
      {
        category: 'tenants',
        question:
          'What happens to my existing tenants? (§566 BGB / Kauf bricht nicht Miete)',
        answer:
          'Under German statutory law (§566 BGB), all existing residential lease agreements transfer automatically to Huurbaken with identical terms, deposits, and tenant protections.',
      },
      {
        category: 'process',
        question: 'Does submitting an inquiry commit me to selling?',
        answer:
          'No. Every initial assessment and follow-up conversation is completely non-binding until you choose to sign a notarized German purchase deed.',
      },
      {
        category: 'process',
        question: 'Do I pay broker commission (Maklercourtage)?',
        answer:
          'No. Huurbaken acquires directly as a principal buyer for its own long-term portfolio, so sellers pay 0% commission.',
      },
      {
        category: 'discretion',
        question: 'Will my property ever be listed on public portals?',
        answer:
          'Never. We buy exclusively off-market and never syndicate your address, financials, or photos to ImmoScout24 or third-party brokers.',
      },
      {
        category: 'process',
        question: 'Which property types & conditions do you buy?',
        answer:
          'We acquire rented apartments, Mehrfamilienhäuser, inherited estates, and residential portfolios—including older unrenovated stock with deferred maintenance.',
      },
      {
        category: 'tenants',
        question:
          'I live in the Netherlands or abroad — can we complete remotely via Notar?',
        answer:
          'Yes. Our team communicates fluently in English, Dutch, and German, and coordinates power-of-attorney (Vollmacht) or local consular notarization so you do not need to travel.',
      },
      {
        category: 'process',
        question: 'What documents do I need before reaching out?',
        answer:
          'None. Just share the city or address and approximate unit count. Rent rolls and Grundbuch extracts are only helpful later in Stage 03.',
      },
      {
        category: 'tenants',
        question: 'Who pays standard German Notar and transfer fees?',
        answer:
          'Consistent with German market convention, Huurbaken as the buyer covers Notar fees and Grunderwerbsteuer (real estate transfer tax).',
      },
      {
        category: 'discretion',
        question: 'How is my inquiry data handled under GDPR?',
        answer:
          'Your details are processed strictly under German DSGVO solely to evaluate your property inquiry and are never shared with third parties.',
      },
    ],
    bottomTitle: "Didn't find your answer?",
    bottomDescription:
      'Leave your details for a direct, confidential callback from our acquisition team.',
    bottomCta: 'Request Assessment',
    bottomImageAlt: 'German residential building',
  },
  contact: {
    eyebrow: 'DIRECT INQUIRY · CONFIDENTIAL',
    title: 'Leave your details for a direct property review.',
    description:
      'Share just the essentials for a quick callback, or include full building details for an accelerated assessment.',
    expectEyebrow: 'WHAT TO EXPECT',
    expectItems: [
      'Direct principal buyer review',
      'Zero public listing or portal ads',
      'Non-binding exploratory call',
      'Existing tenant leases respected',
    ],
    timelineEyebrow: 'AFTER YOU SUBMIT',
    timelineSteps: [
      { num: '01', title: 'Confidential Review', subtitle: '24–48h' },
      { num: '02', title: 'Direct Follow-Up', subtitle: 'Phone or Email' },
      { num: '03', title: 'Structured Next Steps', subtitle: 'Notar Path' },
    ],
    directThumbAlt: 'Huurbaken office building',
    directPhone: '+49 30 2089 8410',
    directEmail: 'acquisition@huurbaken.de',
    privacyNote: 'Used solely to respond to your property inquiry under German DSGVO.',
    modeQuick: 'Quick Callback · 30 sec',
    modeFull: 'Full Property Details',
    sectionContact: '01 · CONTACT DETAILS',
    sectionProperty: '02 · PROPERTY DETAILS',
    fullNameLabel: 'Full Name *',
    fullNamePlaceholder: 'Dr. Henrik Weber',
    emailLabel: 'Email Address *',
    emailPlaceholder: 'weber@privatbesitz.de',
    phoneLabel: 'Phone Number (optional)',
    phonePlaceholder: '+49 171 482 9104',
    propertyTypeLabel: 'Property Type *',
    addressLabel: 'Street Address / German City & Postal Code *',
    addressPlaceholder: 'Kantstraße 42, 10625 Berlin',
    unitsLabel: 'Number of Units (optional)',
    unitsPlaceholder: 'e.g. 1 or 8',
    areaLabel: 'Approx. Living Area m² (optional)',
    areaPlaceholder: 'e.g. 640',
    notesLabel: 'Notes (optional)',
    notesPlaceholder:
      'Share any tenancy context, building condition, or preferred callback time...',
    consentLabel:
      'I agree that Huurbaken processes these details solely to respond to my inquiry.',
    submitLabel: 'Request Confidential Assessment →',
    submittingLabel: 'Submitting Inquiry...',
    reassuranceNote: 'Zero obligation · No automated spam · Direct human response',
    successTitle: 'Property Assessment Request Received',
    successMessage:
      'Thank you. Your property details have been forwarded directly to our acquisition desk. You will receive a personal response within 24–48 hours.',
    referenceLabel: 'Inquiry Summary',
    submitAnother: 'Submit another property inquiry',
    errorGeneric:
      'We could not submit your request right now. Please check your connection and try again.',
    validation: {
      fullNameRequired: 'Please enter your full name.',
      emailInvalid: 'Please enter a valid email address.',
      addressRequired: 'Please enter the property city, postal code, or street address.',
      consentRequired: 'Please confirm data processing consent before submitting.',
    },
  },
  privacy: {
    eyebrow: 'LEGAL & PRIVACY · DSGVO',
    title: 'Privacy Policy',
    description: 'How Huurbaken handles inquiry data submitted through this website.',
    metaNote: 'Last updated: 2026 · Data minimization & zero bundled marketing',
    contentsLabel: 'CONTENTS',
    sections: [
      {
        id: 'sec-01',
        num: '01',
        tocLabel: '01 Purpose of Data Collection',
        title: 'Purpose of Data Collection',
        body: 'We collect personal and property-related details exclusively when you voluntarily submit a property assessment or callback inquiry. Your information is used solely to evaluate potential direct acquisitions and communicate with you regarding your property.',
      },
      {
        id: 'sec-02',
        num: '02',
        tocLabel: '02 Inquiry Processing',
        title: 'Inquiry Processing',
        body: "Submissions are reviewed internally by Huurbaken's acquisition principals under Article 6(1)(b) and (f) GDPR. We never publish your property address on public portals, nor do we sell or syndicate your contact details to third-party brokers.",
      },
      {
        id: 'sec-03',
        num: '03',
        tocLabel: '03 Consent & Data Minimization',
        title: 'Consent & Data Minimization',
        body: 'We request only the minimum fields necessary to start a conversation. Submitted tenancy context or property metrics are stored with strict access control and deleted promptly upon request if no transaction proceeds.',
      },
      {
        id: 'sec-04',
        num: '04',
        tocLabel: '04 Your GDPR Rights',
        title: 'Your GDPR Rights',
        body: 'Under the European General Data Protection Regulation (DSGVO), you have the right to request access, correction, restriction, or immediate erasure of your stored data at any time by contacting our desk.',
      },
    ],
    impressum: {
      tocLabel: '05 Statutory Project Notice / Impressum',
      eyebrow: '05 · STATUTORY TRANSPARENCY',
      title: 'Entity & Impressum Notice',
      description:
        'Huurbaken GmbH (Fictional Demonstration Brand). In live production under § 5 DDG, this section displays the registered German corporate details:',
      fields: [
        { label: 'Managing Director:', value: 'Geschäftsführer' },
        { label: 'Registry:', value: 'Amtsgericht Berlin (HRB)' },
        { label: 'Registered Office:', value: 'Berlin, Germany' },
        { label: 'VAT ID (USt-IdNr.):', value: 'DE [Production Slot]' },
      ],
    },
  },
  notFound: {
    imageAlt: 'Architectural facade detail',
    title: "This address isn't on our map.",
    description:
      'The page you requested may have moved or been archived. Return to the main gallery or reach our acquisition desk directly.',
    backHome: 'Return to Home',
    requestAssessment: 'Request Property Assessment',
    quickLinks: [
      { routeKey: 'howItWorks', label: 'How It Works' },
      { routeKey: 'about', label: 'About' },
      { routeKey: 'faq', label: 'FAQ' },
      { routeKey: 'contact', label: 'Contact' },
    ],
  },
};
