export interface OfficialForm {
  id: string;
  cnNumber: string;
  title: string;
  stage: 'Starting a Case' | 'Service' | 'Responding' | 'Finances & Custody' | 'Fee Waiver';
  issuingBody: string;
  whenRequired: string;
  ruleCitation: string;
  officialUrl: string;
  linkLabel: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  checkedDate: string;
}

export const NJ_DIVORCE_FORMS: OfficialForm[] = [
  {
    id: 'complaint-divorce',
    cnNumber: 'Dissolution Packet',
    title: 'Complaint for Divorce (Dissolution) & Filing Instructions',
    stage: 'Starting a Case',
    issuingBody: 'New Jersey Courts (Family Division)',
    whenRequired: 'Initial pleading stating your grounds (e.g., Irreconcilable Differences) and requested relief. Fee: $300 (+ $25 if custody/parenting time is requested).',
    ruleCitation: 'R. 5:4-2; N.J.S.A. 2A:34-2',
    officialUrl: 'https://www.njcourts.gov/self-help/divorce',
    linkLabel: 'NJ Courts Divorce Packet Guide ↗',
    secondaryUrl: 'https://www.njcourts.gov/forms/11112',
    secondaryLabel: 'Fee Schedule (CN 11112) ↗',
    checkedDate: '2026-12-11',
  },
  {
    id: 'cl-info-sheet',
    cnNumber: 'CN 10486',
    title: 'Confidential Litigant Information Sheet (CLIS)',
    stage: 'Starting a Case',
    issuingBody: 'New Jersey Courts',
    whenRequired: 'Mandatory with initial pleadings; keeps sensitive identifiers (SSN, DOB, addresses) out of the public court file.',
    ruleCitation: 'R. 5:4-2(g)',
    officialUrl: 'https://www.njcourts.gov/forms/10486',
    linkLabel: 'Open CN 10486 on NJCourts ↗',
    checkedDate: '2026-12-11',
  },
  {
    id: 'cdr-brochure',
    cnNumber: 'CN 10888',
    title: 'Dispute Resolution Alternatives to Conventional Litigation (CDR Brochure)',
    stage: 'Starting a Case',
    issuingBody: 'New Jersey Courts',
    whenRequired: 'Descriptive material required to be reviewed and referenced when certifying Complementary Dispute Resolution (mediation/arbitration) awareness.',
    ruleCitation: 'R. 5:4-2(h)',
    officialUrl: 'https://www.njcourts.gov/forms/10888',
    linkLabel: 'Open CN 10888 on NJCourts ↗',
    secondaryUrl: 'https://www.njcourts.gov/forms/10889',
    secondaryLabel: 'CDR Certification (CN 10889) ↗',
    checkedDate: '2026-12-11',
  },
  {
    id: 'insurance-verification',
    cnNumber: 'R. 5:4-2(c), (f)',
    title: 'Certification of Insurance Coverage & Verification / Non-Collusion',
    stage: 'Starting a Case',
    issuingBody: 'New Jersey Courts',
    whenRequired: 'Lists active health, life, auto, and homeowners policies and verifies statements in the Complaint (included in the NJ Divorce Self-Help forms catalog).',
    ruleCitation: 'R. 5:4-2(c), (f)',
    officialUrl: 'https://www.njcourts.gov/self-help/forms',
    linkLabel: 'NJ Courts Forms Catalog ↗',
    checkedDate: '2026-12-11',
  },
  {
    id: 'summons',
    cnNumber: 'R. 4:4-2 / R. 5:4-1',
    title: 'Summons (Civil Family Action) & Proof of Service',
    stage: 'Service',
    issuingBody: 'New Jersey Courts',
    whenRequired: 'Summons must be issued within 15 days of Track Assignment Notice and formally served with the Complaint on your spouse.',
    ruleCitation: 'R. 4:4-1; R. 5:4-1(a)',
    officialUrl: 'https://www.njcourts.gov/self-help/divorce',
    linkLabel: 'NJ Courts Service Instructions ↗',
    checkedDate: '2026-12-11',
  },
  {
    id: 'answer-counterclaim',
    cnNumber: 'Responding Packet',
    title: 'Answer, Answer & Counterclaim, or General Appearance',
    stage: 'Responding',
    issuingBody: 'New Jersey Courts',
    whenRequired: 'Filed by Defendant within 35 days of service ($175 fee, plus $25 if custody/parenting time is requested, unless waived).',
    ruleCitation: 'R. 4:6-1; R. 5:4-3',
    officialUrl: 'https://www.njcourts.gov/self-help/divorce',
    linkLabel: 'NJ Courts Response Instructions ↗',
    checkedDate: '2026-12-11',
  },
  {
    id: 'cis',
    cnNumber: 'CN 10482',
    title: 'Family Part Case Information Statement (CIS)',
    stage: 'Finances & Custody',
    issuingBody: 'New Jersey Courts',
    whenRequired: 'Mandatory financial disclosure when alimony, child support, or equitable distribution is disputed (typically due within 20 days after Answer).',
    ruleCitation: 'R. 5:5-2',
    officialUrl: 'https://www.njcourts.gov/forms/10482',
    linkLabel: 'Open CN 10482 on NJCourts ↗',
    checkedDate: '2026-12-11',
  },
  {
    id: 'child-support-worksheets',
    cnNumber: 'Appendix IX-B / IX-F',
    title: 'NJ Child Support Guidelines Worksheets & Official Calculator',
    stage: 'Finances & Custody',
    issuingBody: 'NJ Courts / NJ Dept. of Human Services',
    whenRequired: 'Used to compute baseline NJ child support awards under the income-shares model (Sole & Shared Parenting worksheets).',
    ruleCitation: 'R. 5:6A; Appendix IX',
    officialUrl: 'https://www.njchildsupport.org/Resources-Forms/Other-Resources/Guidelines-Calculator',
    linkLabel: 'NJ Child Support Calculator ↗',
    secondaryUrl: 'https://www.njcourts.gov/attorneys/rules-of-court',
    secondaryLabel: 'Court Rules Appendix IX ↗',
    checkedDate: '2026-12-11',
  },
  {
    id: 'fee-waiver',
    cnNumber: 'CN 11208',
    title: 'How to File for a Fee Waiver (All Courts Indigency Packet)',
    stage: 'Fee Waiver',
    issuingBody: 'New Jersey Courts',
    whenRequired: 'Application and instructions to ask the court to waive the $300/$325 Complaint or $175/$200 Answer fee based on financial need.',
    ruleCitation: 'R. 1:13-2',
    officialUrl: 'https://www.njcourts.gov/forms/11208',
    linkLabel: 'Open CN 11208 on NJCourts ↗',
    checkedDate: '2026-12-11',
  },
];
