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
 * Live NJ Directory Roster.
 * Sample demonstration listings have been removed for production launch.
 * Add verified NJ Supreme Court Certified Matrimonial Law Attorneys (R. 1:39)
 * and Rule 1:40 Family Mediators here after verifying active NJ Judiciary standing.
 */
export const IS_DIRECTORY_PREVIEW_MODE = false;

export const NJ_STARTER_DIRECTORY: DirectoryListing[] = [];
