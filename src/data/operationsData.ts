export type OperationStatus =
  | 'Not Started'
  | 'In Progress'
  | 'Submitted'
  | 'Under Review'
  | 'Rework Required'
  | 'Approved'
  | 'Completed'

export type OperationPriority = 'High' | 'Medium' | 'Low'

export type DepartmentName =
  | 'Finance & Billing'
  | 'Client Operations'
  | 'Supply & Logistics'

export interface OperationHistoryEntry {
  timestamp: string
  actor: string
  action: string
  note?: string
}

export interface OperationTask {
  id: string
  title: string
  department: DepartmentName
  assignee: string
  priority: OperationPriority
  dueDate: string
  status: OperationStatus
  description: string
  reworkReason?: string
  history: OperationHistoryEntry[]
}

export interface SyntheticEmployee {
  id: string
  name: string
  role: string
  department: DepartmentName
}

export const DEPARTMENTS: DepartmentName[] = [
  'Finance & Billing',
  'Client Operations',
  'Supply & Logistics',
]

export const ALL_OPERATION_STATUSES: OperationStatus[] = [
  'Not Started',
  'In Progress',
  'Submitted',
  'Under Review',
  'Rework Required',
  'Approved',
  'Completed',
]

export const ALLOWED_TRANSITIONS: Record<OperationStatus, OperationStatus[]> = {
  'Not Started': ['In Progress'],
  'In Progress': ['Submitted'],
  Submitted: ['Under Review'],
  'Under Review': ['Approved', 'Rework Required'],
  'Rework Required': ['In Progress'],
  Approved: ['Completed'],
  Completed: [],
}

export const SYNTHETIC_EMPLOYEES: SyntheticEmployee[] = [
  { id: 'EMP-01', name: 'Nadia Alverez', role: 'Billing Coordinator', department: 'Finance & Billing' },
  { id: 'EMP-02', name: 'Gavin Price', role: 'Accounts Specialist', department: 'Finance & Billing' },
  { id: 'EMP-03', name: 'Meera Krishnan', role: 'Operations Lead', department: 'Client Operations' },
  { id: 'EMP-04', name: 'Thomas Becker', role: 'Intake Analyst', department: 'Client Operations' },
  { id: 'EMP-05', name: 'Claire Dawson', role: 'Dispatch Planner', department: 'Supply & Logistics' },
  { id: 'EMP-06', name: 'Samuel Osei', role: 'Inventory Coordinator', department: 'Supply & Logistics' },
]

export function getRelativeIsoDate(offsetDays: number): string {
  const date = new Date()
  date.setDate(date.getDate() + offsetDays)
  return date.toISOString().slice(0, 10)
}

export function isTaskOverdue(task: OperationTask): boolean {
  if (task.status === 'Completed' || task.status === 'Approved') return false
  const today = getRelativeIsoDate(0)
  return task.dueDate < today
}

export function createInitialOperationsTasks(): OperationTask[] {
  return [
    {
      id: 'OP-101',
      title: 'Prepare monthly supplier remittance schedule',
      department: 'Finance & Billing',
      assignee: 'Nadia Alverez',
      priority: 'High',
      dueDate: getRelativeIsoDate(-3),
      status: 'Under Review',
      description: 'Consolidate approved vendor bills for mid-month payment run.',
      history: [
        { timestamp: '09:00', actor: 'Nadia Alverez', action: 'Created & started task' },
        { timestamp: '11:20', actor: 'Nadia Alverez', action: 'Submitted for review' },
        { timestamp: '13:05', actor: 'Operations Reviewer', action: 'Moved to Under Review' },
      ],
    },
    {
      id: 'OP-102',
      title: 'Verify quarterly client fee adjustments',
      department: 'Finance & Billing',
      assignee: 'Gavin Price',
      priority: 'Medium',
      dueDate: getRelativeIsoDate(2),
      status: 'Submitted',
      description: 'Check revised rate cards against active service agreements.',
      history: [
        { timestamp: '08:45', actor: 'Gavin Price', action: 'Started verification' },
        { timestamp: '14:10', actor: 'Gavin Price', action: 'Submitted for review' },
      ],
    },
    {
      id: 'OP-103',
      title: 'Reconcile petty cash voucher log',
      department: 'Finance & Billing',
      assignee: 'Nadia Alverez',
      priority: 'Low',
      dueDate: getRelativeIsoDate(-2),
      status: 'Rework Required',
      description: 'Match branch receipts to monthly ledger entries.',
      reworkReason: 'Missing scanned receipt for voucher #PC-19 ($38.50).',
      history: [
        { timestamp: 'Yesterday', actor: 'Nadia Alverez', action: 'Submitted for review' },
        {
          timestamp: '09:15',
          actor: 'Finance Reviewer',
          action: 'Returned for Rework',
          note: 'Missing scanned receipt for voucher #PC-19 ($38.50).',
        },
      ],
    },
    {
      id: 'OP-104',
      title: 'Issue recurring maintenance invoice batch',
      department: 'Finance & Billing',
      assignee: 'Gavin Price',
      priority: 'High',
      dueDate: getRelativeIsoDate(4),
      status: 'Approved',
      description: 'Generate scheduled invoices for annual support contracts.',
      history: [
        { timestamp: 'Yesterday', actor: 'Gavin Price', action: 'Submitted batch' },
        { timestamp: '10:30', actor: 'Finance Reviewer', action: 'Approved batch' },
      ],
    },
    {
      id: 'OP-105',
      title: 'Close prior-month credit note register',
      department: 'Finance & Billing',
      assignee: 'Nadia Alverez',
      priority: 'Medium',
      dueDate: getRelativeIsoDate(-5),
      status: 'Completed',
      description: 'Finalise and archive approved credit adjustments.',
      history: [
        { timestamp: '3 days ago', actor: 'Finance Reviewer', action: 'Approved' },
        { timestamp: '2 days ago', actor: 'Nadia Alverez', action: 'Marked Completed' },
      ],
    },
    {
      id: 'OP-106',
      title: 'Review new corporate onboarding packet',
      department: 'Client Operations',
      assignee: 'Meera Krishnan',
      priority: 'High',
      dueDate: getRelativeIsoDate(-1),
      status: 'In Progress',
      description: 'Validate signed intake checklist, SLA contacts and billing details.',
      history: [{ timestamp: '09:30', actor: 'Meera Krishnan', action: 'Moved to In Progress' }],
    },
    {
      id: 'OP-107',
      title: 'Update regional escalation contact matrix',
      department: 'Client Operations',
      assignee: 'Thomas Becker',
      priority: 'Medium',
      dueDate: getRelativeIsoDate(3),
      status: 'Not Started',
      description: 'Confirm primary and backup supervisors across four service desks.',
      history: [{ timestamp: '08:15', actor: 'Meera Krishnan', action: 'Assigned task' }],
    },
    {
      id: 'OP-108',
      title: 'Audit dormant account closure checklist',
      department: 'Client Operations',
      assignee: 'Thomas Becker',
      priority: 'High',
      dueDate: getRelativeIsoDate(1),
      status: 'Under Review',
      description: 'Verify final export acknowledgement and access revocation timestamps.',
      history: [
        { timestamp: 'Yesterday', actor: 'Thomas Becker', action: 'Submitted for review' },
        { timestamp: '10:00', actor: 'Operations Reviewer', action: 'Moved to Under Review' },
      ],
    },
    {
      id: 'OP-109',
      title: 'Standardise intake confirmation email templates',
      department: 'Client Operations',
      assignee: 'Meera Krishnan',
      priority: 'Low',
      dueDate: getRelativeIsoDate(6),
      status: 'Completed',
      description: 'Update standard wording for turnaround expectations.',
      history: [{ timestamp: 'Yesterday', actor: 'Meera Krishnan', action: 'Completed' }],
    },
    {
      id: 'OP-110',
      title: 'Prepare weekly SLA exception summary',
      department: 'Client Operations',
      assignee: 'Thomas Becker',
      priority: 'Medium',
      dueDate: getRelativeIsoDate(-4),
      status: 'Submitted',
      description: 'Compile late-response cases with root-cause tags for Monday review.',
      history: [{ timestamp: '11:45', actor: 'Thomas Becker', action: 'Submitted for review' }],
    },
    {
      id: 'OP-111',
      title: 'Confirm carrier pickup slots for Depot North',
      department: 'Supply & Logistics',
      assignee: 'Claire Dawson',
      priority: 'High',
      dueDate: getRelativeIsoDate(0),
      status: 'In Progress',
      description: 'Lock morning pallet collection times with regional freight partner.',
      history: [{ timestamp: '08:00', actor: 'Claire Dawson', action: 'Started scheduling' }],
    },
    {
      id: 'OP-112',
      title: 'Cycle count discrepancy check — Bay 4',
      department: 'Supply & Logistics',
      assignee: 'Samuel Osei',
      priority: 'High',
      dueDate: getRelativeIsoDate(-2),
      status: 'Under Review',
      description: 'Recount 18 SKU bins following receiving log variance.',
      history: [
        { timestamp: 'Yesterday', actor: 'Samuel Osei', action: 'Submitted count sheet' },
        { timestamp: '09:50', actor: 'Logistics Lead', action: 'Moved to Under Review' },
      ],
    },
    {
      id: 'OP-113',
      title: 'Inspect cold-chain packaging stock levels',
      department: 'Supply & Logistics',
      assignee: 'Samuel Osei',
      priority: 'Medium',
      dueDate: getRelativeIsoDate(5),
      status: 'Not Started',
      description: 'Verify minimum reorder threshold ahead of next week dispatches.',
      history: [{ timestamp: '10:20', actor: 'Claire Dawson', action: 'Task created' }],
    },
    {
      id: 'OP-114',
      title: 'Resolve damaged return manifest #RET-402',
      department: 'Supply & Logistics',
      assignee: 'Claire Dawson',
      priority: 'Medium',
      dueDate: getRelativeIsoDate(1),
      status: 'Rework Required',
      description: 'Attach warehouse inspection photos before issuing supplier claim.',
      reworkReason: 'Photo reference missing for carton #3.',
      history: [
        { timestamp: 'Yesterday', actor: 'Claire Dawson', action: 'Submitted for review' },
        {
          timestamp: '08:40',
          actor: 'Logistics Lead',
          action: 'Returned for Rework',
          note: 'Photo reference missing for carton #3.',
        },
      ],
    },
    {
      id: 'OP-115',
      title: 'Archive signed October carrier manifests',
      department: 'Supply & Logistics',
      assignee: 'Samuel Osei',
      priority: 'Low',
      dueDate: getRelativeIsoDate(7),
      status: 'Approved',
      description: 'Verify all 32 proof-of-delivery scans are indexed.',
      history: [{ timestamp: 'Yesterday', actor: 'Logistics Lead', action: 'Approved archive' }],
    },
  ]
}
