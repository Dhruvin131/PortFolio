export interface DemoMeta {
  id: string
  number: string
  route: string
  title: string
  shortTitle: string
  statusLabel: string
  businessProblem: string
  workflowSummary: string
  highlights: string[]
  workflowSteps: string[]
}

export const DEMOS_META: DemoMeta[] = [
  {
    id: 'operations',
    number: '01',
    route: '/demos/operations',
    title: 'Business Operations Management Platform',
    shortTitle: 'Operations Management',
    statusLabel: 'Interactive Concept Demonstration',
    businessProblem:
      'Managing daily work across departments breaks down when assignments, overdue items, review queues and rework are handled informally.',
    workflowSummary:
      'Enforces structured task transitions from assignment through submission, review, rework and final completion.',
    highlights: [
      'Filter 15 synthetic tasks by department, status or search term',
      'Enforced workflow state transitions with validation messages',
      'Create new tasks, reassign staff, approve or send back for rework',
      'Live department workload, overdue flags and operational summary',
    ],
    workflowSteps: ['Not Started', 'In Progress', 'Submitted', 'Under Review', 'Approved', 'Completed'],
  },
  {
    id: 'documents',
    number: '02',
    route: '/demos/documents',
    title: 'Document Intelligence & Verification Platform',
    shortTitle: 'Document Verification',
    statusLabel: 'Interactive Concept Demonstration',
    businessProblem:
      'Incoming invoices, purchase orders and application forms often arrive with missing references or mismatched totals that require manual checking.',
    workflowSummary:
      'Reviews pre-filled sample extraction fields, runs deterministic local validation rules and routes exceptions for correction.',
    highlights: [
      'Inspect synthetic invoices, purchase orders and application forms',
      'Edit extracted field values and run local validation checks',
      'Detect missing references, zero/invalid amounts and date errors',
      'Approve, reject or return documents for correction',
    ],
    workflowSteps: ['Document Inbox', 'Sample Fields', 'Local Validation', 'Human Review', 'Approved / Correction'],
  },
  {
    id: 'reconciliation',
    number: '03',
    route: '/demos/reconciliation',
    title: 'Data Reconciliation & Exception Management Platform',
    shortTitle: 'Data Reconciliation',
    statusLabel: 'Interactive Concept Demonstration',
    businessProblem:
      'Discrepancies between internal sales records, payment logs and bank statements are tedious to spot and track without structured matching.',
    workflowSummary:
      'Compares three synthetic transaction sources, surfaces mismatches or duplicates and logs formal resolution reasons.',
    highlights: [
      'Filter across internal sales, payment records and bank transactions',
      'Inspect exact matches, missing records, duplicates and mismatches',
      'Investigate side-by-side source comparisons in an inspection panel',
      'Resolve exceptions with recorded notes and audit history',
    ],
    workflowSteps: ['Three Data Sources', 'Match Categorisation', 'Discrepancy Investigation', 'Resolution Log'],
  },
  {
    id: 'quality',
    number: '04',
    route: '/demos/quality',
    title: 'Quality Assurance & Dispute Resolution Platform',
    shortTitle: 'Quality & Disputes',
    statusLabel: 'Interactive Concept Demonstration',
    businessProblem:
      'Quality reviews lose accountability when flagged agent errors, error categories and manager dispute decisions are tracked outside a shared workflow.',
    workflowSummary:
      'Connects agent form submissions to QA review, error categorisation, dispute escalation, manager resolution and status history.',
    highlights: [
      'Filter submissions by department, QA status or agent search',
      'Approve compliant submissions or flag categorised errors',
      'Raise disputes, assign managers and record resolution notes',
      'Reopen resolved disputes and inspect full status history',
    ],
    workflowSteps: ['Submission Queue', 'QA Review', 'Error / Dispute', 'Manager Resolution', 'Final Status'],
  },
]
