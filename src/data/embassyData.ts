import {
  AuditMappingRow,
  BilateralPillar,
  ConsularServiceItem,
  DispatchItem,
  OfficialResourceItem,
  SearchDocument,
} from '../types/embassy';

export const EMBASSY_IMAGES = {
  addisSkyline: '/src/assets/images/ethiopia_addis_skyline_1797097031494.jpg',
  simienHighlands: '/src/assets/images/ethiopia_simien_highlands_1797097032637.jpg',
  lalibelaHeritage: '/src/assets/images/ethiopia_lalibela_heritage_1797097032084.jpg',
  nairobiAvenue: '/src/assets/images/nairobi_diplomatic_avenue_1797097032361.jpg',
  eastAfricaHighway: '/src/assets/images/east_africa_trade_highway_1797097706054.jpg',
} as const;

export const PORTFOLIO_NOTICE =
  'Independent portfolio concept. This website is an unofficial design prototype and is not affiliated with or endorsed by the Government of Ethiopia or the Embassy of Ethiopia in Nairobi.';

export const EMBASSY_PROFILE = {
  officialName: 'Embassy of the Federal Democratic Republic of Ethiopia',
  cityCountry: 'Nairobi, Republic of Kenya',
  officialDomain: 'https://nairobi.mfa.gov.et/',
  legacyDomainNote: 'http://www.ethioembnairobi.org (archived historical domain referenced in third-party directories)',
  physicalAddress: 'State House Avenue, Kilimani Ward, Nairobi, Kenya',
  postalAddress: 'P.O. Box 45198 – 00100 GPO, Nairobi, Kenya',
  telephonePrimary: '+254 20 273 2052',
  telephoneSecondary: '+254 20 273 2050',
  telephoneAdditional: '+254 20 273 2057 / +254 722 207 025 (listed in third-party mission directories; verify with chancery)',
  fax: '+254 20 273 2054',
  emailPrimary: 'nairobi.embassy@mfa.gov.et',
  emailLegacy: 'info@ethioembnairobi.org (historical address listed in external directories)',
  officeHours: {
    days: 'Monday – Friday',
    morning: '08:00 AM – 12:30 PM',
    afternoon: '02:00 PM – 05:30 PM',
    closed: 'Saturdays, Sundays, and Ethiopian & Kenyan Public Holidays',
  },
  multilateralAccreditation:
    'Permanent Mission of Ethiopia to the United Nations Office at Nairobi (UNON), UNEP, and UN-Habitat',
  youtubeChannel: 'https://www.youtube.com/@ethiopianembassyinkenya2313',
  mapsQueryUrl: 'https://www.google.com/maps/search/?api=1&query=Embassy+of+Ethiopia+State+House+Avenue+Nairobi+Kenya',
};

export const LEADERSHIP_RECORDS = {
  currentHeadOfMission: {
    name: 'H.E. Lieutenant-General Bacha Debele Buta',
    title: 'Ambassador Extraordinary and Plenipotentiary to the Republic of Kenya & Permanent Representative to UNON',
    tenureNote: 'Active in diplomatic, defense, and UNON postings across 2024–2026.',
    verification: 'Verified via UNON, Kenya Ministry of Defence, ENA, and Fana Broadcasting records.',
  },
  deputyHeadOfMission: {
    name: 'Demeke Atnafu Ambulo',
    title: 'Deputy Head of Mission / Minister Counselor',
    verification: 'Referenced in bilateral business and chamber briefings in Nairobi.',
  },
  conflictingDirectoryEntries: [
    {
      name: 'H.E. Ambassador Etsegenet Bezabith Yimenu',
      note: 'Still appears on cached consular directory mirrors of nairobi.mfa.gov.et; flagged for human review against current accreditation.',
    },
    {
      name: 'H.E. Ambassador Meles Alem',
      note: 'Served as Ambassador to Kenya until mid-2022 before becoming Spokesperson for the Ministry of Foreign Affairs in Addis Ababa.',
    },
  ],
};

export const CONSULAR_SERVICES: ConsularServiceItem[] = [
  {
    id: 'passport-services',
    category: 'passport',
    title: 'Passport Issuances, Renewals & e-Passport Directives',
    summary:
      'Processing machine-readable Ethiopian passports, renewals, lost-passport replacements, and emergency travel documents for Ethiopian nationals residing in or transiting through Kenya.',
    eligibility: 'Citizens of the Federal Democratic Republic of Ethiopia residing legally in or visiting Kenya.',
    requirements: [
      'Current or expired Ethiopian passport (original and copies)',
      'Valid Kenyan legal residency status (work permit, student pass, or dependent pass)',
      'Completed digital application form and biometric data capture at the Chancery',
      'Recent passport-sized photographs meeting ICAO standards',
    ],
    workflowSteps: [
      'Prepare required civil identity and Kenyan residency documentation.',
      'Check rolling Immigration and Citizenship Service (ICS) e-passport directives via official channels.',
      'Coordinate payment strictly through the Embassy’s designated banking channels—never via unverified intermediaries.',
      'Attend the Chancery on State House Avenue during morning consular intake or scheduled biometric appointment.',
    ],
    officialPortal: {
      label: 'Immigration & Citizenship Service (ICS)',
      url: 'https://www.ics.gov.et/',
      host: 'ics.gov.et',
      description: 'Official federal agency overseeing Ethiopian e-passports, citizenship, and diaspora affairs.',
    },
    feeNote:
      'Official consular fee schedule varies by service type (standard renewal, lost replacement, or detail correction). Exact KES/USD fee tables from nairobi.mfa.gov.et require direct chancery verification.',
    verificationNote: 'Service scope verified; exact Nairobi fee table pending direct verification from live chancery PDFs.',
    status: 'pending-chancery',
  },
  {
    id: 'visa-services',
    category: 'visa',
    title: 'Entry Visas & Electronic Visa (e-Visa) Guidance',
    summary:
      'Standard tourist and business visas for foreign nationals traveling to Ethiopia are processed primarily through Ethiopia’s official digital e-Visa portal operated by ICS, while diplomatic, official, and special category inquiries are handled by the Chancery.',
    eligibility: 'Kenyan nationals, third-country residents in Kenya, and accredited diplomatic personnel.',
    requirements: [
      'Passport valid for at least six (6) months beyond intended date of entry',
      'Completed online application (for e-Visa) or Chancery visa form for special categories',
      'Recent passport-sized photograph, flight itinerary, and accommodation / invitation details',
      'Note for Kenyan Passport Holders: Confirm active bilateral entry stipulations or exemptions prior to travel',
    ],
    workflowSteps: [
      'Determine whether your travel category qualifies for online processing on evisa.gov.et.',
      'Avoid unauthorized third-party lookalike websites (.com or .org domains) charging inflated fees.',
      'For diplomatic, official, or long-term employment/residence inquiries, contact nairobi.embassy@mfa.gov.et prior to visiting.',
    ],
    officialPortal: {
      label: 'Official Ethiopian e-Visa Portal',
      url: 'https://www.evisa.gov.et/',
      host: 'evisa.gov.et',
      description: 'Official electronic visa platform operated by the Immigration and Citizenship Service (ICS).',
    },
    feeNote:
      'e-Visa fees are published directly on evisa.gov.et. Bilateral Kenyan exemption rules and embassy-counter visa fees should be confirmed with the Chancery before travel.',
    verificationNote: 'Verified official e-Visa redirect and caution notice; embassy counter fee schedule pending verification.',
    status: 'verified',
  },
  {
    id: 'power-of-attorney',
    category: 'legalization',
    title: 'Power of Attorney & Document Authentication',
    summary:
      'Executing and legalizing Powers of Attorney for property administration, banking, sales, or court representation in Ethiopia, alongside verification of academic, civil, and commercial documents.',
    eligibility: 'Ethiopian nationals, Ethiopian Origin ID (Yellow Card) holders, and foreign entities submitting documents for legal use in Ethiopia.',
    requirements: [
      'Valid identification (valid Ethiopian Passport or Ethiopian Origin ID Card)',
      'Drafted Power of Attorney document and full identity details of the designated agent in Ethiopia',
      'For documents originating in Kenya: local notarization and Kenyan MFA clearance/authentication prior to Embassy submission',
      'In-person appearance at the Chancery or pre-initiation through DigitalMOFA E-POA',
    ],
    workflowSteps: [
      'Initiate electronic Power of Attorney (E-POA) or document legalization requests via DigitalMOFA where eligible.',
      'Ensure Kenyan-origin commercial or civil documents are authenticated by Kenyan authorities first.',
      'Appear in person at the Embassy with original IDs for signature witnessing when required.',
    ],
    officialPortal: {
      label: 'DigitalMOFA Consular Platform',
      url: 'https://digitalmofa.com/',
      host: 'digitalmofa.com',
      description: 'Ministry of Foreign Affairs digital gateway for E-POA and document authentication.',
    },
    feeNote:
      'Authentication and consular witnessing carry per-document administrative fees; confirm current rates with the Consular Section.',
    verificationNote: 'Verified against Ministry of Foreign Affairs DigitalMOFA and Nairobi consular procedures.',
    status: 'verified',
  },
  {
    id: 'origin-id',
    category: 'origin-id',
    title: 'Ethiopian Origin ID Card (Yellow Card)',
    summary:
      'Facilitating applications for foreign nationals of Ethiopian descent seeking the Ethiopian Origin ID Card, granting residency, employment, and investment rights in Ethiopia without requiring an entry visa.',
    eligibility: 'Foreign nationals of Ethiopian origin holding a valid foreign passport.',
    requirements: [
      'Valid foreign passport',
      'Proof of former Ethiopian nationality or Ethiopian lineage (prior Ethiopian passport, birth certificate, or local municipal identity card)',
      'Recent passport-sized photographs and completed ICS Origin ID application form',
    ],
    workflowSteps: [
      'Gather documentary proof of Ethiopian origin and current foreign citizenship.',
      'Verify submission scheduling and biometric intake requirements with the Chancery consular desk.',
      'Track federal processing standards through the Immigration and Citizenship Service (ics.gov.et).',
    ],
    officialPortal: {
      label: 'Immigration & Citizenship Service (ICS)',
      url: 'https://www.ics.gov.et/',
      host: 'ics.gov.et',
      description: 'Federal authority administering Ethiopian Origin ID cards.',
    },
    feeNote: 'Fee schedule governed by ICS directives; confirm active Nairobi collection procedures with the Chancery.',
    verificationNote: 'Eligibility and purpose verified; local processing turnaround pending chancery confirmation.',
    status: 'pending-chancery',
  },
  {
    id: 'vital-records',
    category: 'vital-records',
    title: 'Birth Registration & Civil Status Records',
    summary:
      'Registering births of children born to Ethiopian parents in Kenya for official consular recognition, and authenticating marriage, divorce, and death certificates for cross-border legal recognition.',
    eligibility: 'Ethiopian parents residing in Kenya and nationals requiring civil status authentication.',
    requirements: [
      'Original hospital/Kenyan civil birth, marriage, or death certificate',
      'Valid Ethiopian passports or Origin IDs of parents / applicants',
      'Prior authentication by relevant Kenyan civil registration authorities where applicable',
    ],
    workflowSteps: [
      'Obtain the official Kenyan vital event certificate from the Registrar of Births and Deaths.',
      'Authenticate the document through designated Kenyan authorities when required for cross-border recognition.',
      'Present originals and parent identification to the Consular Section in Nairobi.',
    ],
    officialPortal: {
      label: 'Ministry of Foreign Affairs of Ethiopia',
      url: 'https://mfa.gov.et/',
      host: 'mfa.gov.et',
      description: 'Central Ministry of Foreign Affairs portal for consular regulations.',
    },
    feeNote: 'Consular authentication fees apply per certificate; confirm current Nairobi fee schedule by telephone or email.',
    verificationNote: 'Core service confirmed; specific checklist PDFs on nairobi.mfa.gov.et could not be accessed directly.',
    status: 'pending-chancery',
  },
  {
    id: 'diaspora-assistance',
    category: 'diaspora',
    title: 'Diaspora Registration & Citizen Emergency Support',
    summary:
      'Consular registration for Ethiopians residing in Kenya, assistance during medical or legal emergencies, community coordination, and liaison with Ethiopian Diaspora Service initiatives.',
    eligibility: 'Ethiopian citizens and diaspora organizations residing in Kenya.',
    requirements: [
      'Valid Ethiopian passport or identity documentation',
      'Kenyan contact details and residential address for emergency consular reachability',
    ],
    workflowSteps: [
      'Contact the Chancery during office hours (+254 20 273 2052) or via nairobi.embassy@mfa.gov.et for citizen registration or urgent assistance.',
      'Follow official Embassy notices for diaspora briefings and administrative updates.',
    ],
    feeNote: 'Citizen registration and emergency consular advisories carry no application fee.',
    verificationNote: 'Verified mission mandate and diaspora communication notices.',
    status: 'verified',
  },
];

export const BILATERAL_PILLARS: BilateralPillar[] = [
  {
    id: 'ssa-framework',
    index: '01',
    title: 'Special Status Agreement & Cross-Border Trade',
    summary:
      'Originally signed in November 2012 and actively revitalized through bilateral ministerial committees, the Special Status Agreement (SSA) anchors Ethiopia–Kenya economic, infrastructure, and regulatory integration.',
    keyFacts: [
      'Simplified Border Trade Agreement signed in late 2025 to formalize small-scale cross-border trade under AfCFTA.',
      'Active bilateral work to remove tariff and non-tariff barriers between Addis Ababa and Nairobi.',
      'Joint One-Stop Border Post (OSBP) at Moyale serving as the primary land trade gateway.',
    ],
  },
  {
    id: 'lapsset-energy',
    index: '02',
    title: 'LAPSSET Corridor & Regional Energy Interdependence',
    summary:
      'Strategic physical connectivity links Ethiopian highland production centers with Kenya’s Indian Ocean coastline and integrates the Eastern Africa Power Pool.',
    keyFacts: [
      'Lamu Port–South Sudan–Ethiopia–Transport (LAPSSET) corridor fast-tracking road, port tariff, and sea-access linkages via Lamu Port.',
      'High-voltage cross-border electricity transmission supplying Ethiopian hydro-generated power into Kenya’s national grid and onward toward Tanzania.',
      'Joint cooperation spanning renewable energy, geothermal knowledge exchange, and blue-economy connectivity.',
    ],
  },
  {
    id: 'defense-security',
    index: '03',
    title: 'Defense Cooperation & Horn of Africa Stability',
    summary:
      'In September 2025, Ethiopia and Kenya signed an updated Defense Cooperation Agreement (DCA) modernizing security ties dating to the post-independence era.',
    keyFacts: [
      'Joint Defence Committee (JDC) sessions held in early 2026 coordinating security operations between ENDF and KDF.',
      'Structured intelligence sharing and border management along the Moyale–Marsabit–Turkana corridor.',
      'Multilateral alignment on regional peacekeeping and counter-terrorism through IGAD and the African Union.',
    ],
  },
  {
    id: 'unon-multilateral',
    index: '04',
    title: 'Multilateral Diplomacy at UNON',
    summary:
      'The Embassy concurrently serves as Ethiopia’s Permanent Mission to the United Nations Office at Nairobi (UNON), representing Ethiopia on global environmental and urban governance.',
    keyFacts: [
      'Accredited to the United Nations Environment Programme (UNEP) headquarters in Gigiri, Nairobi.',
      'Accredited to the United Nations Human Settlements Programme (UN-Habitat).',
      'Advances Ethiopia’s Green Legacy Initiative, climate resilience, and sustainable urbanization diplomacy.',
    ],
  },
];

export const DISPATCHES: DispatchItem[] = [
  {
    id: 'jdc-defense-2026',
    category: 'Bilateral & Security',
    date: 'Early 2026',
    title: 'Joint Defence Committee Advances Ethiopia–Kenya Corridor Security',
    summary:
      'Following the landmark September 2025 Defense Cooperation Agreement, inaugural Joint Defence Committee sessions coordinated joint security operations along the Moyale–Marsabit–Turkana corridor.',
    body: [
      'Building on the Defense Cooperation Agreement (DCA) signed between Addis Ababa and Nairobi in September 2025, senior military delegations convened for the inaugural Joint Defence Committee (JDC) sessions in early 2026.',
      'H.E. Ambassador General Bacha Debele Buta has held high-level consultations with Kenya’s Chief of Defence Forces, General C.M. Kahariri, at Defence Headquarters in Nairobi focusing on intelligence sharing, border security management, and countering transnational threats.',
      'Both missions reaffirmed their commitment to safeguarding critical cross-border transport and trade infrastructure linking southern Ethiopia and northern Kenya.',
    ],
    sourceAttribution: 'Verified via Kenya Ministry of Defence & Ethiopian News Agency diplomatic reporting (2025–2026).',
    status: 'verified',
  },
  {
    id: 'ics-epassport-2026',
    category: 'Consular Directives',
    date: '2026',
    title: 'Rolling Consular Modernization & Global e-Passport Transition',
    summary:
      'Aligned with directives from Ethiopia’s Immigration and Citizenship Service (ICS), diplomatic missions including Nairobi are transitioning toward digital consular intake and e-passport modernization.',
    body: [
      'Ethiopia’s Immigration and Citizenship Service (ICS) continues rolling out global e-passport infrastructure and digital consular workflows across Ethiopian diplomatic missions abroad.',
      'For Power of Attorney and civil document authentication, citizens are encouraged to review eligibility on DigitalMOFA (digitalmofa.com) prior to visiting the Chancery on State House Avenue.',
      'Applicants should note that live Nairobi-specific appointment instructions on nairobi.mfa.gov.et could not be retrieved directly in this prototype and should be verified directly with the Chancery.',
    ],
    sourceAttribution: 'Verified via ICS & DigitalMOFA public directives; Nairobi-specific scheduling pending chancery verification.',
    status: 'pending-chancery',
  },
  {
    id: 'border-trade-2025',
    category: 'Economic Diplomacy',
    date: 'Late 2025',
    title: 'Simplified Border Trade Agreement Signed Under AfCFTA Framework',
    summary:
      'Ethiopia and Kenya formalized a Simplified Border Trade Agreement to lower red tape for small-scale cross-border merchants, women, and youth operating across the shared frontier.',
    body: [
      'As part of joint efforts to operationalize the 2012 Special Status Agreement, Ethiopian and Kenyan trade authorities signed a Simplified Border Trade Agreement in late 2025 aligned with the African Continental Free Trade Area (AfCFTA).',
      'In parallel, the Embassy in Nairobi has partnered with the Kenya National Chamber of Commerce and Industry (KNCCI) to host business-to-business forums connecting Kenyan investors with Ethiopia’s newly liberalized banking, telecommunications, manufacturing, ICT, and agricultural sectors.',
      'Campaigns such as "Promote Ethiopia" in Nairobi continue highlighting eco-resorts, cultural heritage routes, and conference infrastructure to regional travelers.',
    ],
    sourceAttribution: 'Verified via regional economic diplomacy and KNCCI briefing records.',
    status: 'verified',
  },
  {
    id: 'diaspora-clarification-2025',
    category: 'Diaspora Notices',
    date: 'August 2025',
    title: 'Embassy Clarification Notice to Ethiopian Diaspora Community in Kenya',
    summary:
      'The Embassy issued an official public notice and clarification addressing administrative communications involving diaspora community structures in Nairobi.',
    body: [
      'In August 2025, the Embassy of Ethiopia in Nairobi published an official notice clarifying administrative communication procedures regarding diaspora community representation and regional alignment.',
      'The Embassy reiterates that all official community advisories are communicated exclusively through verified diplomatic channels and the official Ministry of Foreign Affairs portal.',
    ],
    sourceAttribution: 'Referenced in Addis Standard public reporting (August 2025); full original text archived on live mission channels.',
    status: 'requires-review',
  },
  {
    id: 'moyale-humanitarian-2026',
    category: 'Bilateral & Security',
    date: 'Late 2026',
    title: 'Cross-Border Coordination Around Moyale One-Stop Border Post',
    summary:
      'Senior Kenyan and Ethiopian security and humanitarian authorities coordinated border stability and civilian assistance near Moyale following localized displacements.',
    body: [
      'Localized security flare-ups near the Moyale frontier in late 2026 prompted elevated bilateral coordination between Ethiopian federal officials and Kenyan authorities, including Kenya’s Inspector General of Police.',
      'The Kenya Red Cross, UNHCR, and local county authorities mobilized registration and humanitarian support around the border zone while diplomatic channels worked to stabilize cross-border commerce.',
    ],
    sourceAttribution: 'Verified via Kenya News Agency & ReliefWeb humanitarian situation reports (late 2026).',
    status: 'verified',
  },
];

export const OFFICIAL_RESOURCES: OfficialResourceItem[] = [
  {
    id: 'res-nairobi-mfa',
    title: 'Embassy of Ethiopia in Nairobi — Official Portal',
    issuer: 'Ministry of Foreign Affairs of Ethiopia',
    format: 'Official Web Portal',
    description:
      'Primary official mission domain. In this independent prototype environment, direct automated access to nairobi.mfa.gov.et was blocked by sandbox network rules; verify live circulars directly on the official portal.',
    url: 'https://nairobi.mfa.gov.et/',
    availabilityNote: 'Official Reference Domain',
  },
  {
    id: 'res-evisa',
    title: 'Ethiopian Official e-Visa Application System',
    issuer: 'Immigration and Citizenship Service (ICS)',
    format: 'Digital Application',
    description:
      'Official online gateway for tourist and business entry visas. Travelers are advised to avoid commercial lookalike domains ending in .com or .org.',
    url: 'https://www.evisa.gov.et/',
    availabilityNote: 'Live Government Portal',
  },
  {
    id: 'res-digitalmofa',
    title: 'DigitalMOFA — Electronic Power of Attorney & Authentication',
    issuer: 'Ministry of Foreign Affairs of Ethiopia',
    format: 'Digital Application',
    description:
      'Official web and mobile platform for initiating Electronic Power of Attorney (E-POA) and civil/commercial document authentication.',
    url: 'https://digitalmofa.com/',
    availabilityNote: 'Live Government Portal',
  },
  {
    id: 'res-ics',
    title: 'Immigration and Citizenship Service (ICS) Portal',
    issuer: 'Federal Democratic Republic of Ethiopia',
    format: 'Official Web Portal',
    description:
      'Central authority for Ethiopian e-passports, Origin ID (Yellow Card) regulations, residency, and nationality services.',
    url: 'https://www.ics.gov.et/',
    availabilityNote: 'Live Government Portal',
  },
  {
    id: 'res-mfa-main',
    title: 'Ministry of Foreign Affairs — Headquarters',
    issuer: 'FDRE Ministry of Foreign Affairs',
    format: 'Official Web Portal',
    description:
      'National foreign policy statements, diplomatic directories, and bilateral treaty announcements from Addis Ababa.',
    url: 'https://mfa.gov.et/',
    availabilityNote: 'Live Government Portal',
  },
  {
    id: 'res-youtube',
    title: 'Ethiopian Embassy in Kenya — Official YouTube Channel',
    issuer: 'Embassy of Ethiopia in Nairobi',
    format: 'Official Web Portal',
    description:
      'Video briefings, diaspora cultural events, "Promote Ethiopia" showcases, and diplomatic addresses.',
    url: 'https://www.youtube.com/@ethiopianembassyinkenya2313',
    availabilityNote: 'Verified Social Channel',
  },
  {
    id: 'res-pdf-archive',
    title: 'Chancery Printable Forms & Consular Fee Schedule PDFs',
    issuer: 'Embassy of Ethiopia in Nairobi',
    format: 'Chancery Verification Required',
    description:
      'Downloadable PDF forms and local Nairobi fee tables hosted inside nairobi.mfa.gov.et could not be retrieved due to container network isolation. Contact nairobi.embassy@mfa.gov.et for current PDF forms.',
    url: 'mailto:nairobi.embassy@mfa.gov.et?subject=Request%20for%20Consular%20Forms%20and%20Fee%20Schedule',
    availabilityNote: 'Direct Chancery Email Request',
  },
];

export const ECONOMY_SECTORS = [
  {
    title: 'Macroeconomic Reform & Financial Opening',
    detail:
      'Ethiopia’s market-based foreign exchange reforms and progressive opening of banking and telecommunications create unprecedented entry pathways for East African institutional investors.',
  },
  {
    title: 'Manufacturing, Agro-Processing & ICT',
    detail:
      'Industrial parks and agricultural value chains seek joint ventures with Kenyan commercial enterprises supported by KNCCI and the Ethiopian Embassy Commercial Desk.',
  },
  {
    title: 'LAPSSET Logistics & Cross-Border Energy',
    detail:
      'Transport linkages toward Lamu Port and high-voltage hydropower interconnections anchor regional supply-chain resilience between the Horn of Africa and East Africa.',
  },
  {
    title: 'Tourism & Cultural Heritage ("Promote Ethiopia")',
    detail:
      'Nairobi promotional showcases spotlight UNESCO heritage sites such as Lalibela and the Simien Mountains alongside new eco-resorts and Addis Ababa’s international conference infrastructure.',
  },
];

export const AUDIT_MAPPING: AuditMappingRow[] = [
  {
    originalSection: 'Home / Landing Page',
    originalUrlOrSource: 'https://nairobi.mfa.gov.et/',
    newRoute: 'home',
    newSectionLabel: 'Diplomatic Landing & Quick Consular Desk',
    migrationStatus: 'Migrated',
    notes: 'Preserves mission identity, working hours, primary consular pathways, bilateral overview, and latest dispatches.',
  },
  {
    originalSection: 'About the Embassy & Bilateral Relations',
    originalUrlOrSource: 'nairobi.mfa.gov.et (About / Bilateral)',
    newRoute: 'mission',
    newSectionLabel: 'Mission, Leadership & Ethiopia–Kenya Relations',
    migrationStatus: 'Migrated',
    notes: 'Includes Special Status Agreement (2012), LAPSSET, Energy trade, 2025 Defense Cooperation Agreement, and UNON accreditation.',
  },
  {
    originalSection: 'Ambassador Profile & Mission Leadership',
    originalUrlOrSource: 'nairobi.mfa.gov.et (Ambassador) + UNON / ENA / MoD',
    newRoute: 'mission',
    newSectionLabel: 'Head of Mission & Leadership Verification',
    migrationStatus: 'Flagged for Review',
    notes: 'Current Ambassador verified as Lt.-Gen. Bacha Debele Buta (with DHM Demeke Atnafu Ambulo). Legacy mirrors listing Etsegenet Bezabith Yimenu and former Ambassador Meles Alem (to 2022) are explicitly flagged.',
  },
  {
    originalSection: 'Consular Services (Passports, PoA, Legalization, Origin ID, Vital Events)',
    originalUrlOrSource: 'nairobi.mfa.gov.et (Consular / Passport)',
    newRoute: 'consular',
    newSectionLabel: 'Consular Services Directory',
    migrationStatus: 'Migrated',
    notes: 'All 6 core consular categories documented without inventing fees; links directly to ICS and DigitalMOFA.',
  },
  {
    originalSection: 'Visa Information & e-Visa Redirects',
    originalUrlOrSource: 'nairobi.mfa.gov.et (Visa) & evisa.gov.et',
    newRoute: 'consular',
    newSectionLabel: 'Entry Visas & Official e-Visa Guidance',
    migrationStatus: 'Linked Externally',
    notes: 'Links directly to official https://www.evisa.gov.et/ with explicit warning against fraudulent third-party domains.',
  },
  {
    originalSection: 'News, Announcements & Press Releases',
    originalUrlOrSource: 'nairobi.mfa.gov.et (News) + ENA / MoD / Addis Standard',
    newRoute: 'dispatches',
    newSectionLabel: 'Dispatches & Public Notices',
    migrationStatus: 'Migrated',
    notes: 'Covers 2025–2026 defense, trade, e-passport, Moyale coordination, and diaspora clarification notices. Live site archive inaccessible for historical pagination.',
  },
  {
    originalSection: 'Publications, Forms & Downloadable PDFs',
    originalUrlOrSource: 'nairobi.mfa.gov.et (Publications / Downloads)',
    newRoute: 'dispatches',
    newSectionLabel: 'Official Portals & Document Archive',
    migrationStatus: 'Unreachable Live Page',
    notes: 'Direct PDFs hosted on nairobi.mfa.gov.et could not be crawled due to sandbox tunnel restriction. Official portals (ICS, DigitalMOFA, eVisa, MFA) are linked and chancery email request provided.',
  },
  {
    originalSection: 'Trade, Investment & Tourism ("Promote Ethiopia")',
    originalUrlOrSource: 'nairobi.mfa.gov.et + KNCCI & Investment Briefings',
    newRoute: 'economy',
    newSectionLabel: 'Trade, Investment & Tourism',
    migrationStatus: 'Migrated',
    notes: 'Covers Ethiopian macroeconomic reforms, KNCCI forums, LAPSSET, AfCFTA simplified border trade, and Promote Ethiopia tourism showcase.',
  },
  {
    originalSection: 'Contact, Office Hours & Social Media',
    originalUrlOrSource: 'State House Avenue, P.O. Box 45198-00100 GPO, YouTube',
    newRoute: 'contact',
    newSectionLabel: 'Chancery Contact & Hours',
    migrationStatus: 'Flagged for Review',
    notes: 'Preserves primary phone (+254 20 273 2052), fax (+254 20 273 2054), email (nairobi.embassy@mfa.gov.et), and YouTube. Flags legacy domain ethioembnairobi.org and extra directory phone numbers for human confirmation.',
  },
];

export const MISSING_OR_UNVERIFIED_ITEMS = [
  {
    item: 'Exact Consular Fee Schedule (KES / USD) for Passports, Legalizations, and Origin IDs',
    reason: 'Direct HTTP/Playwright access to https://nairobi.mfa.gov.et/ returned ERR_TUNNEL_CONNECTION_FAILED in this isolated build environment.',
    actionNeeded: 'Confirm latest fee table and designated bank account details directly from live chancery circulars.',
  },
  {
    item: 'Downloadable PDF Application Forms Hosted Directly on nairobi.mfa.gov.et',
    reason: 'Local PDF assets on the mission subdomain could not be indexed or downloaded offline.',
    actionNeeded: 'Link verified PDFs from the live server or request current forms via nairobi.embassy@mfa.gov.et.',
  },
  {
    item: 'Exact Kenyan Holiday Closure Calendar for Current Year',
    reason: 'Embassy observes both Ethiopian and Kenyan national holidays; annual holiday calendar circular requires live verification.',
    actionNeeded: 'Check Embassy notices before visiting State House Avenue.',
  },
  {
    item: 'Current Official X (Twitter) & Facebook Handles',
    reason: 'Public reporting notes periodic handle changes/deactivations; only the official YouTube channel (@ethiopianembassyinkenya2313) was confirmed active.',
    actionNeeded: 'Verify active social handles directly on nairobi.mfa.gov.et.',
  },
];

export const CONFLICTING_ITEMS = [
  {
    topic: 'Ambassador / Head of Mission Name Across Web Directories',
    conflict:
      'Older cached mirrors of mfa.gov.et directories still display H.E. Etsegenet Bezabith Yimenu (or former Ambassador Meles Alem, who departed mid-2022), whereas 2024–2026 official UNON, Kenya MoD, and ENA records confirm H.E. Lieutenant-General Bacha Debele Buta.',
    resolution:
      'Prototype displays Lt.-Gen. Bacha Debele Buta as current Head of Mission while documenting legacy directory names transparently for editorial review.',
  },
  {
    topic: 'Mission Domain & Email Addresses',
    conflict:
      'Modern Ministry infrastructure uses nairobi.mfa.gov.et and nairobi.embassy@mfa.gov.et, while external embassy aggregators still cite ethioembnairobi.org, info@ethioembnairobi.org, and ethioemb@kenyaweb.com.',
    resolution:
      'Prototype prioritizes nairobi.mfa.gov.et and nairobi.embassy@mfa.gov.et and marks historical addresses clearly.',
  },
  {
    topic: 'Additional Telephone Numbers (+254 20 273 2050 / 2057 / +254 722 207 025)',
    conflict:
      'Primary MFA listing emphasizes (+254) 20 273 2052, while third-party mission directories also list 273 2050, 273 2057, and a mobile line.',
    resolution:
      'Primary number (+254 20 273 2052) is foregrounded; secondary lines are labeled as third-party directory entries requiring chancery confirmation.',
  },
];

export function buildSearchCorpus(): SearchDocument[] {
  const docs: SearchDocument[] = [];

  for (const service of CONSULAR_SERVICES) {
    docs.push({
      id: `service-${service.id}`,
      title: service.title,
      category: 'Consular Services',
      snippet: service.summary,
      keywords: `${service.category} ${service.requirements.join(' ')} ${service.workflowSteps.join(' ')} ${service.feeNote}`,
      route: 'consular',
      anchorId: service.id,
    });
  }

  for (const dispatch of DISPATCHES) {
    docs.push({
      id: `dispatch-${dispatch.id}`,
      title: dispatch.title,
      category: `Dispatch · ${dispatch.category}`,
      snippet: dispatch.summary,
      keywords: `${dispatch.date} ${dispatch.body.join(' ')}`,
      route: 'dispatches',
      anchorId: dispatch.id,
    });
  }

  for (const pillar of BILATERAL_PILLARS) {
    docs.push({
      id: `pillar-${pillar.id}`,
      title: pillar.title,
      category: 'Mission & Bilateral Relations',
      snippet: pillar.summary,
      keywords: pillar.keyFacts.join(' '),
      route: 'mission',
      anchorId: pillar.id,
    });
  }

  for (const resource of OFFICIAL_RESOURCES) {
    docs.push({
      id: `resource-${resource.id}`,
      title: resource.title,
      category: 'Official Portals & Documents',
      snippet: resource.description,
      keywords: `${resource.issuer} ${resource.url} ${resource.format}`,
      route: 'dispatches',
      anchorId: 'official-portals',
    });
  }

  for (const sector of ECONOMY_SECTORS) {
    docs.push({
      id: `economy-${sector.title}`,
      title: sector.title,
      category: 'Trade, Investment & Tourism',
      snippet: sector.detail,
      keywords: 'trade investment tourism KNCCI AfCFTA LAPSSET Promote Ethiopia',
      route: 'economy',
    });
  }

  docs.push({
    id: 'contact-chancery',
    title: 'Chancery Address, Hours & Direct Telephone',
    category: 'Contact & Location',
    snippet: `${EMBASSY_PROFILE.physicalAddress} · ${EMBASSY_PROFILE.postalAddress} · ${EMBASSY_PROFILE.officeHours.days} ${EMBASSY_PROFILE.officeHours.morning}, ${EMBASSY_PROFILE.officeHours.afternoon}`,
    keywords: `${EMBASSY_PROFILE.telephonePrimary} ${EMBASSY_PROFILE.emailPrimary} ${EMBASSY_PROFILE.fax} State House Avenue Kilimani`,
    route: 'contact',
  });

  docs.push({
    id: 'audit-report',
    title: 'Website Redesign Content Audit & Migration Map',
    category: 'Portfolio Audit',
    snippet: 'Complete mapping of original nairobi.mfa.gov.et content, external portals, missing verification items, and conflicting directory records.',
    keywords: 'audit migration verification conflicting nairobi.mfa.gov.et',
    route: 'audit',
  });

  return docs;
}
