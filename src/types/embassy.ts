export type PageRoute =
  | 'home'
  | 'mission'
  | 'consular'
  | 'economy'
  | 'dispatches'
  | 'contact'
  | 'audit';

export type VerificationStatus = 'verified' | 'requires-review' | 'pending-chancery';

export interface OfficialLink {
  label: string;
  url: string;
  host: string;
  description: string;
}

export interface ConsularServiceItem {
  id: string;
  category: 'passport' | 'visa' | 'legalization' | 'origin-id' | 'vital-records' | 'diaspora';
  title: string;
  summary: string;
  eligibility: string;
  requirements: string[];
  workflowSteps: string[];
  officialPortal?: OfficialLink;
  feeNote: string;
  verificationNote: string;
  status: VerificationStatus;
}

export interface DispatchItem {
  id: string;
  category: 'Bilateral & Security' | 'Consular Directives' | 'Economic Diplomacy' | 'Diaspora Notices';
  date: string;
  title: string;
  summary: string;
  body: string[];
  sourceAttribution: string;
  status: VerificationStatus;
}

export interface OfficialResourceItem {
  id: string;
  title: string;
  issuer: string;
  format: 'Official Web Portal' | 'Digital Application' | 'Chancery Verification Required';
  description: string;
  url: string;
  availabilityNote: string;
}

export interface BilateralPillar {
  id: string;
  index: string;
  title: string;
  summary: string;
  keyFacts: string[];
}

export interface AuditMappingRow {
  originalSection: string;
  originalUrlOrSource: string;
  newRoute: PageRoute;
  newSectionLabel: string;
  migrationStatus: 'Migrated' | 'Linked Externally' | 'Flagged for Review' | 'Unreachable Live Page';
  notes: string;
}

export interface SearchDocument {
  id: string;
  title: string;
  category: string;
  snippet: string;
  keywords: string;
  route: PageRoute;
  anchorId?: string;
}
