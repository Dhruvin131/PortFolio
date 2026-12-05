type Tone = 'neutral' | 'blue' | 'amber' | 'green' | 'red' | 'charcoal'

const TONE_MAP: Record<Tone, string> = {
  neutral: 'bg-[#F5F2EA] text-[#555851] border-[#DFDED7]',
  blue: 'bg-[#DCE5FF] text-[#2448C7] border-[#B8C8FA]',
  amber: 'bg-[#F9EFE0] text-[#8F5A12] border-[#E7CFA8]',
  green: 'bg-[#E5F1EA] text-[#1E633E] border-[#BBDAC7]',
  red: 'bg-[#FAEAEA] text-[#9E2D24] border-[#E8C1BD]',
  charcoal: 'bg-[#202321] text-white border-[#202321]',
}

const STATUS_TONE: Record<string, Tone> = {
  'Not Started': 'neutral',
  'In Progress': 'blue',
  Submitted: 'amber',
  'Under Review': 'blue',
  'Rework Required': 'red',
  Approved: 'green',
  Completed: 'charcoal',
  Pending: 'neutral',
  'Needs Review': 'amber',
  'Needs Correction': 'red',
  Reviewed: 'blue',
  Rejected: 'red',
  Matched: 'green',
  Unmatched: 'red',
  'Amount Mismatch': 'amber',
  'Date Mismatch': 'amber',
  Duplicate: 'red',
  'Flagged for Review': 'amber',
  Resolved: 'green',
  'Pending QA': 'neutral',
  'Error Found': 'red',
  Disputed: 'amber',
  'Manager Review': 'blue',
  Reopened: 'red',
  High: 'red',
  Medium: 'amber',
  Low: 'neutral',
}

interface StatusBadgeProps {
  status: string
  tone?: Tone
  className?: string
}

export function StatusBadge({ status, tone, className = '' }: StatusBadgeProps) {
  const resolvedTone = tone ?? STATUS_TONE[status] ?? 'neutral'
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-xs font-medium border rounded whitespace-nowrap ${TONE_MAP[resolvedTone]} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80" aria-hidden="true" />
      {status}
    </span>
  )
}
