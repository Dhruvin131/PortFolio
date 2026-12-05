import React from 'react'

interface WorkflowDiagramProps {
  steps: string[]
  activeStepIndex?: number
  onStepClick?: (index: number) => void
  compact?: boolean
}

export function WorkflowDiagram({
  steps,
  activeStepIndex,
  onStepClick,
  compact = false,
}: WorkflowDiagramProps) {
  return (
    <div
      className={`flex flex-wrap items-center gap-y-2 ${compact ? 'gap-x-1.5' : 'gap-x-2'}`}
      role="list"
      aria-label="Workflow sequence"
    >
      {steps.map((step, index) => {
        const isActive = activeStepIndex === index
        const isCompleted =
          typeof activeStepIndex === 'number' && index < activeStepIndex
        const Tag = onStepClick ? 'button' : 'div'

        return (
          <React.Fragment key={step}>
            <Tag
              role="listitem"
              type={onStepClick ? 'button' : undefined}
              onClick={onStepClick ? () => onStepClick(index) : undefined}
              className={`inline-flex items-center gap-2 border rounded transition-colors text-left ${
                compact ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-xs font-medium'
              } ${
                isActive
                  ? 'bg-[#315BEA] text-white border-[#315BEA]'
                  : isCompleted
                    ? 'bg-[#DCE5FF] text-[#202321] border-[#B8C8FA]'
                    : 'bg-white text-[#202321] border-[#DFDED7]'
              } ${onStepClick ? 'cursor-pointer hover:border-[#315BEA]' : ''}`}
            >
              <span
                className={`font-mono text-[10px] ${
                  isActive ? 'text-white/90' : 'text-[#73766F]'
                }`}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <span>{step}</span>
            </Tag>
            {index < steps.length - 1 && (
              <svg
                width="16"
                height="12"
                viewBox="0 0 16 12"
                fill="none"
                aria-hidden="true"
                className="shrink-0 text-[#73766F]"
              >
                <path
                  d="M1 6H14M14 6L9.5 1.5M14 6L9.5 10.5"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </React.Fragment>
        )
      })}
    </div>
  )
}
