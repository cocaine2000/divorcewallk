import type { NjCountySlug } from './counties';

export interface DirectoryListing {
  id: string;
  isPreviewSample: boolean;
  name: string;
  firm: string;
  role: 'Attorney' | 'Rule 1:40 Mediator';
  officeCounty: NjCountySlug;
  officeCity: string;
  countiesServed: NjCountySlug[];
  // Independently checked fields
  barStatusChecked: string;
  certifiedMatrimonial: boolean;
  rule140Mediator: boolean;
  checkedDate: string;
  verificationSource: string;
  // Provider-reported fields
  languages: string[];
  virtualConsult: boolean;
  limitedScopeAvailable: boolean;
  consultPolicy: string;
  focusAreas: string[];
  websiteUrl: string;
}

/**
 * LOCAL PREVIEW SAMPLE DATA ONLY.
 * In production builds (PRODUCTION_LAUNCH=true), scripts/check-prod-guard.mjs
 * blocks deployment if any `isPreviewSample: true` or `[Sample Listing]` entries remain.
 */
export const IS_DIRECTORY_PREVIEW_MODE = true;

export const NJ_STARTER_DIRECTORY: DirectoryListing[] = [
  {
    id: 'sample-middlesex-1',
    isPreviewSample: true,
    name: '[Sample Listing] Elena Morales, Esq.',
    firm: 'Preview Matrimonial & Family Law Group',
    role: 'Attorney',
    officeCounty: 'middlesex',
    officeCity: 'New Brunswick, NJ',
    countiesServed: ['middlesex', 'somerset', 'monmouth', 'essex'],
    barStatusChecked: 'Active NJ Attorney (Preview Sample)',
    certifiedMatrimonial: true,
    rule140Mediator: true,
    checkedDate: '2026-12-11',
    verificationSource: 'NJ Board on Attorney Certification (R. 1:39) — Sample Format',
    languages: ['English', 'Spanish'],
    virtualConsult: true,
    limitedScopeAvailable: true,
    consultPolicy: 'Provider-reported: 30-min initial consult (fee applies)',
    focusAreas: ['Equitable Distribution', 'Child Custody (2026 N.J.S.A. 9:2-4)', 'MESP & Mediation'],
    websiteUrl: 'https://www.njcourts.gov/attorneys/attorney-index',
  },
  {
    id: 'sample-middlesex-2',
    isPreviewSample: true,
    name: '[Sample Listing] David Chen, Esq.',
    firm: 'Raritan Valley Family Mediation LLC',
    role: 'Rule 1:40 Mediator',
    officeCounty: 'middlesex',
    officeCity: 'Edison, NJ',
    countiesServed: ['middlesex', 'union', 'bergen'],
    barStatusChecked: 'Active NJ Attorney / Roster Mediator (Preview Sample)',
    certifiedMatrimonial: false,
    rule140Mediator: true,
    checkedDate: '2026-12-11',
    verificationSource: 'NJ Court Rule 1:40 Family Mediator Roster — Sample Format',
    languages: ['English', 'Mandarin'],
    virtualConsult: true,
    limitedScopeAvailable: true,
    consultPolicy: 'Provider-reported: Free 15-min mediation orientation',
    focusAreas: ['Economic Mediation', 'Uncontested MSA Review', 'Parenting Plans'],
    websiteUrl: 'https://www.njcourts.gov/courts/family/mediation',
  },
  {
    id: 'sample-essex-1',
    isPreviewSample: true,
    name: '[Sample Listing] Marcus Vance, Esq.',
    firm: 'Essex Matrimonial Counsel PC',
    role: 'Attorney',
    officeCounty: 'essex',
    officeCity: 'Newark, NJ',
    countiesServed: ['essex', 'hudson', 'union', 'bergen', 'middlesex'],
    barStatusChecked: 'Active NJ Attorney (Preview Sample)',
    certifiedMatrimonial: true,
    rule140Mediator: false,
    checkedDate: '2026-12-11',
    verificationSource: 'NJ Board on Attorney Certification (R. 1:39) — Sample Format',
    languages: ['English'],
    virtualConsult: true,
    limitedScopeAvailable: false,
    consultPolicy: 'Provider-reported: Paid strategy consultation',
    focusAreas: ['High-Asset Equitable Distribution', 'Alimony Reform', 'Relocation (Bisbing)'],
    websiteUrl: 'https://www.njcourts.gov/attorneys/attorney-index',
  },
  {
    id: 'sample-bergen-1',
    isPreviewSample: true,
    name: '[Sample Listing] Rachel Goldstein, Esq.',
    firm: 'Bergen Collaborative & Family Law',
    role: 'Attorney',
    officeCounty: 'bergen',
    officeCity: 'Hackensack, NJ',
    countiesServed: ['bergen', 'passaic', 'morris', 'essex'],
    barStatusChecked: 'Active NJ Attorney (Preview Sample)',
    certifiedMatrimonial: true,
    rule140Mediator: true,
    checkedDate: '2026-12-11',
    verificationSource: 'NJ Board on Attorney Certification (R. 1:39) — Sample Format',
    languages: ['English', 'Spanish'],
    virtualConsult: true,
    limitedScopeAvailable: true,
    consultPolicy: 'Provider-reported: Flat-fee uncontested review & hourly contested',
    focusAreas: ['Collaborative Divorce', 'Post-Judgment Modifications', 'QDROs & Pensions'],
    websiteUrl: 'https://www.njcourts.gov/attorneys/attorney-index',
  },
];
