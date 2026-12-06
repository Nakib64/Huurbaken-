export type PropertyCategory = 'apartment' | 'multi-family' | 'inherited' | 'portfolio';

export interface Dictionary {
  meta: {
    home: { title: string; description: string };
    howItWorks: { title: string; description: string };
    about: { title: string; description: string };
    faq: { title: string; description: string };
    contact: { title: string; description: string };
    privacy: { title: string; description: string };
    notFound: { title: string; description: string };
  };
  nav: {
    home: string;
    howItWorks: string;
    about: string;
    faq: string;
    contact: string;
    ctaHome: string;
    ctaSubpage: string;
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  footer: {
    tagline: string;
    navigationHeading: string;
    acquisitionsHeading: string;
    legalHeading: string;
    acquisitionsLinks: {
      apartment: string;
      multiFamily: string;
      inherited: string;
      portfolio: string;
    };
    privacyLabel: string;
    impressumLabel: string;
    copyright: string;
    cities: string;
  };
  quickForm: {
    fullNamePlaceholder: string;
    contactPlaceholder: string;
    propertyTypes: {
      'multi-family': string;
      apartment: string;
      inherited: string;
      portfolio: string;
    };
    cityPlaceholder: string;
    consentLabel: string;
    submitLabel: string;
    submittingLabel: string;
    successTitle: string;
    successMessage: string;
    referenceLabel: string;
    submitAnother: string;
    errorGeneric: string;
    validation: {
      fullNameRequired: string;
      contactRequired: string;
      cityRequired: string;
      consentRequired: string;
    };
  };
  home: {
    heroTitle: string;
    heroImageAlt: string;
    heroThumbAlt: string;
    heroCardEyebrow: string;
    heroCardAction: string;
    heroWordmark: string;
    approachEyebrow: string;
    approachStatement: string;
    approachLink: string;
    scaleTitle: string;
    scaleCards: Array<{
      num: string;
      title: string;
      subtitle: string;
      imageAlt: string;
    }>;
    processEyebrow: string;
    processImageAlt: string;
    processSteps: Array<{
      word: string;
      tag: string;
      text: string;
    }>;
    processStartCta: string;
    scopeEyebrow: string;
    scopeTitle: string;
    scopeTabs: {
      all: string;
      apartments: string;
      multiFamily: string;
      portfolios: string;
    };
    scopeRows: Array<{
      num: string;
      title: string;
      filterCategories: Array<'apartments' | 'multiFamily' | 'portfolios'>;
      description: string;
      regionLabel: string;
      regionValue: string;
      unitsLabel: string;
      unitsValue: string;
      imageAlt: string;
      prefillLabel: string;
    }>;
    splitTitle: string;
    splitCircleAlt: string;
    splitTallAlt: string;
    splitBody: string;
    splitCta: string;
    metricsEyebrow: string;
    metrics: Array<{
      value: string;
      label: string;
    }>;
    faqTitle: string;
    faqItems: Array<{
      question: string;
      answer: string;
    }>;
    bottomCtaImageAlt: string;
    bottomCtaEyebrow: string;
    bottomCtaTitle: string;
  };
  howItWorks: {
    eyebrow: string;
    title: string;
    description: string;
    heroImageAlt: string;
    heroBadge: string;
    timelineEyebrow: string;
    timelineImageAlt: string;
    stages: Array<{
      label: string;
      tag: string;
      desc: string;
      detailTitle: string;
      detailDescription: string;
      spec1Label: string;
      spec1Value: string;
      spec2Label?: string;
      spec2Value?: string;
      imageAlt?: string;
    }>;
    stagesDetailTitle: string;
    prepTitle: string;
    prepDescription: string;
    prepChecklist: string[];
    prepCircleAlt: string;
    prepTallAlt: string;
    bottomTitle: string;
    bottomImageAlt: string;
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    heroImageAlt: string;
    heroBadge: string;
    statement: string;
    standards: Array<{
      label: string;
      text: string;
    }>;
    challengesTitle: string;
    challengeLabel: string;
    approachLabel: string;
    challenges: Array<{
      title: string;
      friction: string;
      solution: string;
    }>;
    ownersEyebrow: string;
    ownersTitle: string;
    ownersCards: Array<{
      num: string;
      title: string;
      subtitle: string;
      imageAlt: string;
    }>;
    metrics: Array<{
      value: string;
      label: string;
    }>;
    transparencyNote: string;
    bottomTitle: string;
    bottomDescription: string;
    bottomCta: string;
    bottomImageAlt: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    description: string;
    asideImageAlt: string;
    asideTitle: string;
    asideDescription: string;
    asideCta: string;
    asideBadge: string;
    searchPlaceholder: string;
    emptyState: string;
    emptyClear: string;
    categories: {
      all: string;
      process: string;
      tenants: string;
      discretion: string;
    };
    items: Array<{
      category: 'process' | 'tenants' | 'discretion';
      question: string;
      answer: string;
    }>;
    bottomTitle: string;
    bottomDescription: string;
    bottomCta: string;
    bottomImageAlt: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    expectEyebrow: string;
    expectItems: string[];
    timelineEyebrow: string;
    timelineSteps: Array<{
      num: string;
      title: string;
      subtitle: string;
    }>;
    directThumbAlt: string;
    directPhone: string;
    directEmail: string;
    privacyNote: string;
    modeQuick: string;
    modeFull: string;
    sectionContact: string;
    sectionProperty: string;
    fullNameLabel: string;
    fullNamePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    propertyTypeLabel: string;
    addressLabel: string;
    addressPlaceholder: string;
    unitsLabel: string;
    unitsPlaceholder: string;
    areaLabel: string;
    areaPlaceholder: string;
    notesLabel: string;
    notesPlaceholder: string;
    consentLabel: string;
    submitLabel: string;
    submittingLabel: string;
    reassuranceNote: string;
    successTitle: string;
    successMessage: string;
    referenceLabel: string;
    submitAnother: string;
    errorGeneric: string;
    validation: {
      fullNameRequired: string;
      emailInvalid: string;
      addressRequired: string;
      consentRequired: string;
    };
  };
  privacy: {
    eyebrow: string;
    title: string;
    description: string;
    metaNote: string;
    contentsLabel: string;
    sections: Array<{
      id: string;
      num: string;
      tocLabel: string;
      title: string;
      body: string;
    }>;
    impressum: {
      tocLabel: string;
      eyebrow: string;
      title: string;
      description: string;
      fields: Array<{
        label: string;
        value: string;
      }>;
    };
  };
  notFound: {
    imageAlt: string;
    title: string;
    description: string;
    backHome: string;
    requestAssessment: string;
    quickLinks: Array<{
      routeKey: 'howItWorks' | 'about' | 'faq' | 'contact';
      label: string;
    }>;
  };
}
