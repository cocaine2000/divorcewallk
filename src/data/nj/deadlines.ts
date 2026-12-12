export interface DeadlineItem {
  id: string;
  milestone: string;
  timing: string;
  category: 'Rule-Based Deadline' | 'Statutory Requirement' | 'Typical Duration Estimate';
  trigger: string;
  citation: string;
  notes: string;
}

export const NJ_DEADLINES: DeadlineItem[] = [
  {
    id: 'residency',
    milestone: 'NJ Bona Fide Residency',
    timing: '12 consecutive months before filing',
    category: 'Statutory Requirement',
    trigger: 'Prior to filing Complaint for Divorce',
    citation: 'N.J.S.A. 2A:34-10',
    notes: 'Exception: The 12-month period is waived if the ground for divorce is adultery and a spouse is domiciled in NJ.',
  },
  {
    id: 'irreconcilable-differences',
    milestone: 'Irreconcilable Differences Period',
    timing: 'At least 6 months',
    category: 'Statutory Requirement',
    trigger: 'Breakdown of marriage prior to filing',
    citation: 'N.J.S.A. 2A:34-2(i)',
    notes: 'Most common no-fault ground in NJ; does not require spouses to live in separate homes.',
  },
  {
    id: 'summons-issuance',
    milestone: 'Summons Issuance',
    timing: 'Within 15 days',
    category: 'Rule-Based Deadline',
    trigger: 'Date of Track Assignment Notice',
    citation: 'R. 4:4-1; R. 5:4-1(a)',
    notes: 'Failure to issue timely summons risks administrative dismissal for lack of prosecution under R. 4:37-2(a) / R. 1:13-7.',
  },
  {
    id: 'defendant-answer',
    milestone: 'Defendant Response Window',
    timing: '35 days',
    category: 'Rule-Based Deadline',
    trigger: 'Date of proper service of Summons & Complaint',
    citation: 'R. 4:6-1; R. 5:4-3',
    notes: 'Missing this deadline allows the filing spouse to request Default.',
  },
  {
    id: 'cis-exchange',
    milestone: 'Case Information Statement (CIS)',
    timing: '20 days after Answer/Appearance',
    category: 'Rule-Based Deadline',
    trigger: 'Filing of responsive pleading in contested financial cases',
    citation: 'R. 5:5-2(b)',
    notes: 'Judges may also set custom Case Management Conference (CMC) deadlines by court order.',
  },
  {
    id: 'uncontested-estimate',
    milestone: 'Uncontested Divorce Duration',
    timing: 'Approx. 2 to 6 months',
    category: 'Typical Duration Estimate',
    trigger: 'Complete Marital Settlement Agreement (MSA)',
    citation: 'NJ Judiciary Family Division',
    notes: 'Varies by county docket volume and whether paperwork is complete on first filing.',
  },
  {
    id: 'contested-estimate',
    milestone: 'Contested Divorce Duration',
    timing: 'Approx. 9 to 18+ months',
    category: 'Typical Duration Estimate',
    trigger: 'Disputed custody, alimony, or property',
    citation: 'NJ Courts Best Practices (12-mo target)',
    notes: 'Includes discovery, Parents’ Education Program, Custody Mediation, MESP (R. 5:5-5), Economic Mediation, and ISC.',
  },
];
