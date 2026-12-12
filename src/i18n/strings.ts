export type LocaleCode = 'en' | 'am' | 'sw';

export const DEFAULT_LOCALE: LocaleCode = 'en';

export interface SiteStrings {
  locale: LocaleCode;
  brandTitle: string;
  brandLocation: string;
  nav: {
    home: string;
    mission: string;
    consular: string;
    economy: string;
    dispatches: string;
    contact: string;
    audit: string;
  };
  header: {
    searchLabel: string;
    searchAria: string;
    openMenuAria: string;
    closeMenuAria: string;
    flagAria: string;
  };
  searchModal: {
    title: string;
    placeholder: string;
    inputLabel: string;
    closeAria: string;
    emptyTitle: string;
    emptyHint: string;
  };
  footer: {
    directoryHeading: string;
    portalsHeading: string;
    auditAction: string;
    disclaimer: string;
  };
}

const ENGLISH_STRINGS: SiteStrings = {
  locale: 'en',
  brandTitle: 'Embassy of Ethiopia, Nairobi',
  brandLocation: 'Nairobi, Republic of Kenya',
  nav: {
    home: 'Home',
    mission: 'Mission',
    consular: 'Consular',
    economy: 'Trade & Economy',
    dispatches: 'Dispatches',
    contact: 'Contact',
    audit: 'Content Audit & Migration Map',
  },
  header: {
    searchLabel: 'Search',
    searchAria: 'Search embassy services and archive',
    openMenuAria: 'Open navigation menu',
    closeMenuAria: 'Close navigation menu',
    flagAria: 'Flag of the Federal Democratic Republic of Ethiopia',
  },
  searchModal: {
    title: 'Search Embassy Information & Services',
    placeholder: 'Search passports, visas, Origin ID, Power of Attorney, LAPSSET, or hours...',
    inputLabel: 'Search embassy services, notices, portals, and contact information',
    closeAria: 'Close search dialog',
    emptyTitle: 'No matching entries found.',
    emptyHint:
      'Try searching for passport, visa, Origin ID, Yellow Card, Power of Attorney, LAPSSET, or State House Avenue.',
  },
  footer: {
    directoryHeading: 'Mission Sections',
    portalsHeading: 'Official Government Portals',
    auditAction: 'Content Audit & Migration Map',
    disclaimer:
      'Independent portfolio concept. This website is an unofficial design prototype and is not affiliated with or endorsed by the Government of Ethiopia or the Embassy of Ethiopia in Nairobi.',
  },
};

/**
 * Resolves localized UI copy. Future releases may populate 'am' (Amharic) and 'sw' (Swahili)
 * dictionaries here; in the current release, English is the sole supported language.
 */
export function getSiteStrings(locale: LocaleCode = DEFAULT_LOCALE): SiteStrings {
  switch (locale) {
    case 'en':
    default:
      return ENGLISH_STRINGS;
  }
}
