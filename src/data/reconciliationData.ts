export type DataSourceName =
  | 'Internal sales records'
  | 'Payment records'
  | 'Bank transaction records'

export type MatchStatus =
  | 'Matched'
  | 'Unmatched'
  | 'Amount Mismatch'
  | 'Date Mismatch'
  | 'Duplicate'
  | 'Flagged for Review'
  | 'Resolved'

export interface SyntheticTransaction {
  id: string
  reference: string
  date: string
  description: string
  amount: number
  source: DataSourceName
  matchStatus: MatchStatus
  discrepancyGroupId?: string
}

export interface DiscrepancyCase {
  groupId: string
  reference: string
  issueType: 'Unmatched' | 'Amount Mismatch' | 'Date Mismatch' | 'Duplicate'
  summary: string
  status: 'Pending' | 'Flagged for Review' | 'Resolved'
  resolutionReason?: string
  resolvedAt?: string
}

export interface ResolutionHistoryItem {
  id: string
  groupId: string
  reference: string
  action: 'Resolved' | 'Flagged for Review'
  reason: string
  timestamp: string
}

export function createInitialTransactions(): SyntheticTransaction[] {
  return [
    // Exact Match 1 (REF-9001)
    {
      id: 'TX-01',
      reference: 'REF-9001',
      date: '2026-12-01',
      description: 'Alder Retail Group — Monthly Order',
      amount: 1450.0,
      source: 'Internal sales records',
      matchStatus: 'Matched',
      discrepancyGroupId: 'GRP-9001',
    },
    {
      id: 'TX-02',
      reference: 'REF-9001',
      date: '2026-12-01',
      description: 'Gateway Settlement #GS-412',
      amount: 1450.0,
      source: 'Payment records',
      matchStatus: 'Matched',
      discrepancyGroupId: 'GRP-9001',
    },
    {
      id: 'TX-03',
      reference: 'REF-9001',
      date: '2026-12-01',
      description: 'ACH Credit — Alder Retail',
      amount: 1450.0,
      source: 'Bank transaction records',
      matchStatus: 'Matched',
      discrepancyGroupId: 'GRP-9001',
    },

    // Exact Match 2 (REF-9002)
    {
      id: 'TX-04',
      reference: 'REF-9002',
      date: '2026-12-02',
      description: 'Westlake Clinics — Supply Batch',
      amount: 820.5,
      source: 'Internal sales records',
      matchStatus: 'Matched',
      discrepancyGroupId: 'GRP-9002',
    },
    {
      id: 'TX-05',
      reference: 'REF-9002',
      date: '2026-12-02',
      description: 'Card Settlement #CS-883',
      amount: 820.5,
      source: 'Payment records',
      matchStatus: 'Matched',
      discrepancyGroupId: 'GRP-9002',
    },
    {
      id: 'TX-06',
      reference: 'REF-9002',
      date: '2026-12-02',
      description: 'Bank Deposit — Westlake',
      amount: 820.5,
      source: 'Bank transaction records',
      matchStatus: 'Matched',
      discrepancyGroupId: 'GRP-9002',
    },

    // Amount Mismatch (REF-9003)
    {
      id: 'TX-07',
      reference: 'REF-9003',
      date: '2026-12-02',
      description: 'Beacon Logistics — Freight Invoice',
      amount: 2400.0,
      source: 'Internal sales records',
      matchStatus: 'Amount Mismatch',
      discrepancyGroupId: 'DISC-01',
    },
    {
      id: 'TX-08',
      reference: 'REF-9003',
      date: '2026-12-02',
      description: 'Payment Gateway #PG-904',
      amount: 2350.0,
      source: 'Payment records',
      matchStatus: 'Amount Mismatch',
      discrepancyGroupId: 'DISC-01',
    },
    {
      id: 'TX-09',
      reference: 'REF-9003',
      date: '2026-12-02',
      description: 'Wire Transfer — Beacon Logistics',
      amount: 2350.0,
      source: 'Bank transaction records',
      matchStatus: 'Amount Mismatch',
      discrepancyGroupId: 'DISC-01',
    },

    // Unmatched / Missing Transaction (REF-9004 — present in sales & payment, missing from bank)
    {
      id: 'TX-10',
      reference: 'REF-9004',
      date: '2026-12-03',
      description: 'Crestview Packaging — Order #482',
      amount: 675.0,
      source: 'Internal sales records',
      matchStatus: 'Unmatched',
      discrepancyGroupId: 'DISC-02',
    },
    {
      id: 'TX-11',
      reference: 'REF-9004',
      date: '2026-12-03',
      description: 'Payment Authorised #PA-519',
      amount: 675.0,
      source: 'Payment records',
      matchStatus: 'Unmatched',
      discrepancyGroupId: 'DISC-02',
    },

    // Duplicate Record (REF-9005 — recorded twice in Payment records)
    {
      id: 'TX-12',
      reference: 'REF-9005',
      date: '2026-12-03',
      description: 'Harbor Dental — Equipment Maintenance',
      amount: 540.0,
      source: 'Internal sales records',
      matchStatus: 'Duplicate',
      discrepancyGroupId: 'DISC-03',
    },
    {
      id: 'TX-13',
      reference: 'REF-9005',
      date: '2026-12-03',
      description: 'Card Settlement #CS-910 (Entry A)',
      amount: 540.0,
      source: 'Payment records',
      matchStatus: 'Duplicate',
      discrepancyGroupId: 'DISC-03',
    },
    {
      id: 'TX-14',
      reference: 'REF-9005',
      date: '2026-12-03',
      description: 'Card Settlement #CS-910 (Entry B — Duplicate)',
      amount: 540.0,
      source: 'Payment records',
      matchStatus: 'Duplicate',
      discrepancyGroupId: 'DISC-03',
    },
    {
      id: 'TX-15',
      reference: 'REF-9005',
      date: '2026-12-03',
      description: 'Bank Settlement — Harbor Dental',
      amount: 540.0,
      source: 'Bank transaction records',
      matchStatus: 'Duplicate',
      discrepancyGroupId: 'DISC-03',
    },

    // Date Mismatch (REF-9006)
    {
      id: 'TX-16',
      reference: 'REF-9006',
      date: '2026-12-01',
      description: 'Solstice Catering — Event Deposit',
      amount: 1120.0,
      source: 'Internal sales records',
      matchStatus: 'Date Mismatch',
      discrepancyGroupId: 'DISC-04',
    },
    {
      id: 'TX-17',
      reference: 'REF-9006',
      date: '2026-12-01',
      description: 'Payment Log #PL-302',
      amount: 1120.0,
      source: 'Payment records',
      matchStatus: 'Date Mismatch',
      discrepancyGroupId: 'DISC-04',
    },
    {
      id: 'TX-18',
      reference: 'REF-9006',
      date: '2026-12-04',
      description: 'Cleared Deposit — Solstice Catering',
      amount: 1120.0,
      source: 'Bank transaction records',
      matchStatus: 'Date Mismatch',
      discrepancyGroupId: 'DISC-04',
    },
  ]
}

export function createInitialDiscrepancies(): DiscrepancyCase[] {
  return [
    {
      groupId: 'DISC-01',
      reference: 'REF-9003',
      issueType: 'Amount Mismatch',
      summary:
        'Internal sales lists $2,400.00, while Payment and Bank records show $2,350.00 ($50.00 variance).',
      status: 'Pending',
    },
    {
      groupId: 'DISC-02',
      reference: 'REF-9004',
      issueType: 'Unmatched',
      summary:
        'Recorded in Internal sales and Payment records ($675.00), missing from Bank transaction records.',
      status: 'Pending',
    },
    {
      groupId: 'DISC-03',
      reference: 'REF-9005',
      issueType: 'Duplicate',
      summary:
        'Two identical $540.00 entries found in Payment records for a single $540.00 sale and bank credit.',
      status: 'Pending',
    },
    {
      groupId: 'DISC-04',
      reference: 'REF-9006',
      issueType: 'Date Mismatch',
      summary:
        'Internal sales and Payment date is 2026-12-01, while Bank settlement cleared on 2026-12-04.',
      status: 'Pending',
    },
  ]
}
