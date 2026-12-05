export interface SyntheticProviderRecord {
  npi: string
  firstName: string
  lastName: string
  credential: string
  specialty: string
  address: string
  city: string
  state: string
  zip: string
}

export const SYNTHETIC_PROVIDERS: SyntheticProviderRecord[] = [
  {
    npi: '1049283710',
    firstName: 'Elena',
    lastName: 'Morales',
    credential: 'MD',
    specialty: 'Internal Medicine',
    address: '410 Oakridge Medical Plaza, Suite 210',
    city: 'Columbus',
    state: 'OH',
    zip: '43215',
  },
  {
    npi: '1193847261',
    firstName: 'David',
    lastName: 'Chen',
    credential: 'DO',
    specialty: 'Family Practice',
    address: '882 Cedar Street',
    city: 'Columbus',
    state: 'OH',
    zip: '43214',
  },
  {
    npi: '1284759302',
    firstName: 'Rachel',
    lastName: 'Holloway',
    credential: 'NP',
    specialty: 'Primary Care',
    address: '1504 Pinecrest Avenue',
    city: 'Austin',
    state: 'TX',
    zip: '78701',
  },
  {
    npi: '1395820147',
    firstName: 'Samuel',
    lastName: 'Okafor',
    credential: 'MD',
    specialty: 'Cardiology',
    address: '720 Congress Avenue, Floor 4',
    city: 'Austin',
    state: 'TX',
    zip: '78701',
  },
  {
    npi: '1482930185',
    firstName: 'Claire',
    lastName: 'Bennett',
    credential: 'PA-C',
    specialty: 'Orthopaedics',
    address: '215 Maplewood Boulevard',
    city: 'Raleigh',
    state: 'NC',
    zip: '27601',
  },
  {
    npi: '1573029481',
    firstName: 'Elena',
    lastName: 'Vance',
    credential: 'MD',
    specialty: 'Endocrinology',
    address: '630 Hillsborough Street',
    city: 'Raleigh',
    state: 'NC',
    zip: '27603',
  },
  {
    npi: '1684920312',
    firstName: 'Martin',
    lastName: 'Kowalski',
    credential: 'MD',
    specialty: 'Pulmonology',
    address: '940 Peachtree Park Drive',
    city: 'Atlanta',
    state: 'GA',
    zip: '30309',
  },
  {
    npi: '1792048123',
    firstName: 'Priya',
    lastName: 'Natarajan',
    credential: 'DO',
    specialty: 'Neurology',
    address: '305 West Market Street',
    city: 'Charlotte',
    state: 'NC',
    zip: '28202',
  },
]

export interface ExperienceTaskItem {
  id: string
  title: string
  assignee: string
  department: string
  status: 'Assigned' | 'In Progress' | 'Completed'
  updatedAt: string
  notes: string
}

export const INITIAL_EXPERIENCE_TASKS: ExperienceTaskItem[] = [
  {
    id: 'TSK-204',
    title: 'Verify monthly vendor invoice batch',
    assignee: 'Hannah Reid',
    department: 'Accounts',
    status: 'In Progress',
    updatedAt: '09:40',
    notes: 'Cross-checking 14 supplier purchase references before weekly export.',
  },
  {
    id: 'TSK-205',
    title: 'Prepare weekly regional dispatch manifest',
    assignee: 'Liam Patel',
    department: 'Logistics',
    status: 'Assigned',
    updatedAt: '10:05',
    notes: 'Confirm carrier pickup windows for northern depot.',
  },
  {
    id: 'TSK-206',
    title: 'Archive Q3 compliance checklists',
    assignee: 'Hannah Reid',
    department: 'Operations',
    status: 'Completed',
    updatedAt: 'Yesterday',
    notes: 'Signed checklists stored in indexed archive folder.',
  },
  {
    id: 'TSK-207',
    title: 'Update client onboarding pack templates',
    assignee: 'Owen Brooks',
    department: 'Client Services',
    status: 'In Progress',
    updatedAt: '11:15',
    notes: 'Revising intake checklist wording per team lead review.',
  },
]

export interface LobFormDefinition {
  department: string
  lobs: {
    name: string
    formTitle: string
    fields: { key: string; label: string; placeholder: string; defaultValue: string }[]
  }[]
}

export const EXPERIENCE_QA_SETUP: LobFormDefinition[] = [
  {
    department: 'Customer Support',
    lobs: [
      {
        name: 'Account Verification',
        formTitle: 'Verification Call Checklist',
        fields: [
          {
            key: 'referenceId',
            label: 'Case Reference',
            placeholder: 'CASE-4091',
            defaultValue: 'CASE-4091',
          },
          {
            key: 'checkOutcome',
            label: 'Identity Verification Outcome',
            placeholder: 'Confirmed two-factor details',
            defaultValue: 'Confirmed account holder and secondary reference',
          },
        ],
      },
      {
        name: 'Billing Adjustments',
        formTitle: 'Credit Adjustment Log',
        fields: [
          {
            key: 'referenceId',
            label: 'Invoice Reference',
            placeholder: 'INV-8820',
            defaultValue: 'INV-8820',
          },
          {
            key: 'checkOutcome',
            label: 'Adjustment Summary',
            placeholder: 'Reason and calculated adjustment',
            defaultValue: 'Duplicate charge credited ($45.00)',
          },
        ],
      },
    ],
  },
  {
    department: 'Claims Processing',
    lobs: [
      {
        name: 'Standard Intake',
        formTitle: 'Intake Completeness Review',
        fields: [
          {
            key: 'referenceId',
            label: 'Submission Number',
            placeholder: 'CLM-3120',
            defaultValue: 'CLM-3120',
          },
          {
            key: 'checkOutcome',
            label: 'Supporting Docs Check',
            placeholder: 'List documents verified',
            defaultValue: 'Signed declaration and itemised receipt attached',
          },
        ],
      },
      {
        name: 'Escalated Exceptions',
        formTitle: 'Exception Escalation Sheet',
        fields: [
          {
            key: 'referenceId',
            label: 'Exception Ticket',
            placeholder: 'EXC-904',
            defaultValue: 'EXC-904',
          },
          {
            key: 'checkOutcome',
            label: 'Escalation Reason',
            placeholder: 'Describe mismatch or missing item',
            defaultValue: 'Date discrepancy between form and receipt',
          },
        ],
      },
    ],
  },
]

export interface ExperienceProject {
  slug: string
  number: string
  title: string
  category: string
  description: string
  problem: string
  solution: string
  features: string[]
  technology: string
  workflow: string[]
  scopeNote: string
}

export const EXPERIENCE_PROJECTS: ExperienceProject[] = [
  {
    slug: 'provider-data-search',
    number: '01',
    title: 'Provider Data Search Tool',
    category: 'Data Search & Desktop Application',
    description:
      'A desktop search application built to help users locate provider records within a downloadable CMS dataset.',
    problem:
      'Searching provider records manually across large datasets can be time-consuming.',
    solution:
      'A structured search application that lets users find matching records using multiple search criteria.',
    features: [
      'First name',
      'Last name',
      'City',
      'State',
      'Address',
      'Structured record lookup',
      'Search results table',
    ],
    technology: 'Python, PySide6, DuckDB',
    workflow: [
      'Downloaded CMS Dataset',
      'Search Criteria',
      'Database Query',
      'Matching Provider Records',
    ],
    scopeNote:
      'Searches downloadable CMS provider records locally. Does not place calls to providers, verify phone numbers, or retrieve medical records.',
  },
  {
    slug: 'task-allocation-reporting',
    number: '02',
    title: 'Task Allocation & Reporting System',
    category: 'Operations Management',
    description:
      'A desktop application for task allocation, completion tracking, reporting and role-based information access.',
    problem:
      'Without structured ownership and visibility rules, daily task assignments and completion status become difficult for managers to track consistently.',
    solution:
      'A role-aware desktop workspace where managers allocate tasks, team members update progress within defined permissions, and leadership reviews operational summaries.',
    features: [
      'Task allocation',
      'Task completion',
      'Status updates',
      'Role-based access control (RBAC)',
      'Viewing and modification restrictions',
      'Management reporting',
    ],
    technology: 'Python, PySide6',
    workflow: [
      'Manager Assigns Task',
      'Team Member Works',
      'Status Updated',
      'Role Permissions Applied',
      'Manager Reviews Reports',
    ],
    scopeNote:
      'The interactive preview on this site is a recreation built for portfolio demonstration, not the original application.',
  },
  {
    slug: 'workflow-quality-management',
    number: '03',
    title: 'Workflow & Quality Management System',
    category: 'Workflow Automation & Quality Assurance',
    description:
      'A workflow application for managing departments, lines of business, agent form submissions, QA reviews and dispute resolution.',
    problem:
      'Multi-department quality assurance breaks down when form submissions, QA review outcomes, and agent disputes are tracked across disconnected spreadsheets or emails.',
    solution:
      'A unified operational workflow connecting department and line-of-business setup, structured agent form submissions, QA review queues, dispute creation, and manager resolution.',
    features: [
      'Department management',
      'Line of Business (LOB) management',
      'Forms associated with LOBs',
      'Agent submissions',
      'QA reviews',
      'Dispute creation',
      'Manager / team leader resolution',
    ],
    technology: 'Not specified',
    workflow: [
      'Administrator Setup',
      'Department / LOB',
      'Agent Form Submission',
      'QA Review',
      'Dispute if Required',
      'Manager Resolution',
    ],
    scopeNote:
      'Forms are structured and mapped per line of business within the workflow.',
  },
]
