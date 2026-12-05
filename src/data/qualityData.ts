export type QaStatus = 'Pending QA' | 'Approved' | 'Error Found'
export type QualityResult = 'Pending' | 'Pass' | 'Fail' | 'Overturned Pass'
export type DisputeStatus =
  | 'None'
  | 'Disputed'
  | 'Manager Review'
  | 'Resolved'
  | 'Reopened'

export interface QaHistoryEntry {
  timestamp: string
  actor: string
  event: string
  note?: string
}

export interface QaSubmission {
  id: string
  agent: string
  department: 'Customer Support' | 'Claims Processing' | 'Billing Operations'
  lob: string
  submissionDate: string
  qaStatus: QaStatus
  qualityResult: QualityResult
  errorCategory: string
  disputeStatus: DisputeStatus
  assignedManager: string
  resolutionNote: string
  formResponse: { question: string; answer: string }[]
  history: QaHistoryEntry[]
}

export const QA_DEPARTMENTS = [
  'Customer Support',
  'Claims Processing',
  'Billing Operations',
] as const

export const ERROR_CATEGORIES = [
  'Incomplete Documentation',
  'Verification Step Missed',
  'Incorrect Fee / Amount',
  'Policy Wording Error',
  'Missing Reference ID',
]

export const QA_MANAGERS = [
  'Helen Brooks (Team Lead)',
  'Marcus Vance (QA Manager)',
  'Priya Nair (Operations Manager)',
]

export function createInitialQaSubmissions(): QaSubmission[] {
  return [
    {
      id: 'QA-701',
      agent: 'Daniel Foster',
      department: 'Customer Support',
      lob: 'Account Verification',
      submissionDate: '2026-12-03',
      qaStatus: 'Pending QA',
      qualityResult: 'Pending',
      errorCategory: '',
      disputeStatus: 'None',
      assignedManager: '',
      resolutionNote: '',
      formResponse: [
        { question: 'Case Reference', answer: 'CASE-8102' },
        { question: 'Caller Identity Verified', answer: 'Yes — 2 security questions' },
        { question: 'Action Taken', answer: 'Updated primary billing contact email' },
        { question: 'Confirmation Sent', answer: 'Yes — template email logged' },
      ],
      history: [
        { timestamp: '09:10', actor: 'Daniel Foster', event: 'Agent submitted form' },
      ],
    },
    {
      id: 'QA-702',
      agent: 'Alicia Gomez',
      department: 'Claims Processing',
      lob: 'Standard Intake',
      submissionDate: '2026-12-03',
      qaStatus: 'Error Found',
      qualityResult: 'Fail',
      errorCategory: 'Incomplete Documentation',
      disputeStatus: 'Disputed',
      assignedManager: 'Marcus Vance (QA Manager)',
      resolutionNote: '',
      formResponse: [
        { question: 'Claim Reference', answer: 'CLM-5504' },
        { question: 'Supporting Receipt Checked', answer: 'Attached (page 1 only)' },
        { question: 'Date of Incident Confirmed', answer: '2026-11-22' },
        { question: 'Intake Checklist Completed', answer: 'Yes' },
      ],
      history: [
        { timestamp: 'Yesterday 14:20', actor: 'Alicia Gomez', event: 'Agent submitted form' },
        {
          timestamp: 'Yesterday 16:05',
          actor: 'QA Reviewer',
          event: 'Error Found — Incomplete Documentation',
          note: 'Itemised page 2 of receipt missing from intake pack.',
        },
        {
          timestamp: 'Today 09:05',
          actor: 'Alicia Gomez',
          event: 'Dispute Created',
          note: 'Original upload included a combined PDF; page 2 is attached under supplemental file.',
        },
      ],
    },
    {
      id: 'QA-703',
      agent: 'Kevin O’Connor',
      department: 'Billing Operations',
      lob: 'Credit Adjustments',
      submissionDate: '2026-12-02',
      qaStatus: 'Error Found',
      qualityResult: 'Fail',
      errorCategory: 'Incorrect Fee / Amount',
      disputeStatus: 'Manager Review',
      assignedManager: 'Helen Brooks (Team Lead)',
      resolutionNote: '',
      formResponse: [
        { question: 'Invoice Number', answer: 'INV-6690' },
        { question: 'Adjustment Amount', answer: '$120.00' },
        { question: 'Approval Reference', answer: 'SUP-441' },
        { question: 'Customer Notified', answer: 'Yes' },
      ],
      history: [
        { timestamp: '2 days ago', actor: 'Kevin O’Connor', event: 'Agent submitted form' },
        {
          timestamp: 'Yesterday',
          actor: 'QA Reviewer',
          event: 'Error Found — Incorrect Fee / Amount',
          note: 'Credit entered as $120.00 instead of pro-rata $105.00.',
        },
        {
          timestamp: 'Yesterday',
          actor: 'Kevin O’Connor',
          event: 'Dispute Created & Assigned to Helen Brooks (Team Lead)',
          note: 'Supervisor email SUP-441 authorised full $120.00 goodwill credit.',
        },
      ],
    },
    {
      id: 'QA-704',
      agent: 'Sonia Patel',
      department: 'Customer Support',
      lob: 'Escalated Exceptions',
      submissionDate: '2026-12-02',
      qaStatus: 'Approved',
      qualityResult: 'Pass',
      errorCategory: '',
      disputeStatus: 'None',
      assignedManager: '',
      resolutionNote: '',
      formResponse: [
        { question: 'Escalation Ticket', answer: 'ESC-309' },
        { question: 'SLA Timer Met', answer: 'Yes — resolved in 4 hours' },
        { question: 'Supervisor Sign-off', answer: 'Recorded' },
      ],
      history: [
        { timestamp: '2 days ago', actor: 'Sonia Patel', event: 'Agent submitted form' },
        { timestamp: 'Yesterday', actor: 'QA Reviewer', event: 'Marked Approved (Pass)' },
      ],
    },
    {
      id: 'QA-705',
      agent: 'Trevor Walsh',
      department: 'Claims Processing',
      lob: 'Standard Intake',
      submissionDate: '2026-12-01',
      qaStatus: 'Error Found',
      qualityResult: 'Overturned Pass',
      errorCategory: 'Verification Step Missed',
      disputeStatus: 'Resolved',
      assignedManager: 'Priya Nair (Operations Manager)',
      resolutionNote:
        'Verification timestamp confirmed in secondary call log. Quality result overturned to Pass.',
      formResponse: [
        { question: 'Claim Reference', answer: 'CLM-5410' },
        { question: 'Policy Active Check', answer: 'Active through 2027-03-01' },
        { question: 'Secondary Verification', answer: 'Confirmed via callback log' },
      ],
      history: [
        { timestamp: '3 days ago', actor: 'Trevor Walsh', event: 'Agent submitted form' },
        {
          timestamp: '2 days ago',
          actor: 'QA Reviewer',
          event: 'Error Found — Verification Step Missed',
        },
        {
          timestamp: '2 days ago',
          actor: 'Trevor Walsh',
          event: 'Dispute Created',
        },
        {
          timestamp: 'Yesterday',
          actor: 'Priya Nair (Operations Manager)',
          event: 'Dispute Resolved — Overturned Pass',
          note: 'Verification timestamp confirmed in secondary call log.',
        },
      ],
    },
    {
      id: 'QA-706',
      agent: 'Maya Lin',
      department: 'Billing Operations',
      lob: 'Invoice Queries',
      submissionDate: '2026-12-04',
      qaStatus: 'Pending QA',
      qualityResult: 'Pending',
      errorCategory: '',
      disputeStatus: 'None',
      assignedManager: '',
      resolutionNote: '',
      formResponse: [
        { question: 'Invoice Reference', answer: 'INV-7012' },
        { question: 'Discrepancy Category', answer: 'Tax rate exemption certificate' },
        { question: 'Certificate Attached', answer: 'Yes — CERT-891' },
      ],
      history: [
        { timestamp: 'Today 10:15', actor: 'Maya Lin', event: 'Agent submitted form' },
      ],
    },
    {
      id: 'QA-707',
      agent: 'Daniel Foster',
      department: 'Customer Support',
      lob: 'Account Verification',
      submissionDate: '2026-12-04',
      qaStatus: 'Error Found',
      qualityResult: 'Fail',
      errorCategory: 'Missing Reference ID',
      disputeStatus: 'None',
      assignedManager: '',
      resolutionNote: '',
      formResponse: [
        { question: 'Case Reference', answer: '[Blank]' },
        { question: 'Caller Identity Verified', answer: 'Yes' },
        { question: 'Action Taken', answer: 'Address update logged' },
      ],
      history: [
        { timestamp: 'Today 08:45', actor: 'Daniel Foster', event: 'Agent submitted form' },
        {
          timestamp: 'Today 11:00',
          actor: 'QA Reviewer',
          event: 'Error Found — Missing Reference ID',
          note: 'Case reference field left blank on submission.',
        },
      ],
    },
  ]
}
