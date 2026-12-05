const APPROACH_STAGES = [
  {
    number: '01',
    title: 'Understand',
    description:
      'Understand the existing process, users, requirements and operational challenges.',
  },
  {
    number: '02',
    title: 'Define',
    description:
      'Translate the problem into clear requirements, scope and expected system behaviour.',
  },
  {
    number: '03',
    title: 'Design',
    description:
      'Plan the workflows, data structure, user experience and architecture.',
  },
  {
    number: '04',
    title: 'Build',
    description: 'Develop the application, automation or integration.',
  },
  {
    number: '05',
    title: 'Validate',
    description:
      'Test normal operations, edge cases, access control, exceptions and data accuracy.',
  },
  {
    number: '06',
    title: 'Deliver & Improve',
    description: 'Deploy, document, hand over and support the solution.',
  },
]

const RELIABILITY_AREAS = [
  {
    number: '01',
    title: 'Workflow Integrity',
    description:
      'Records move through defined stages in the right order, preventing incomplete submissions from skipping review or approval steps.',
  },
  {
    number: '02',
    title: 'Data Accuracy',
    description:
      'Required fields, formats, totals and cross-record references are validated before information is accepted into downstream workflows.',
  },
  {
    number: '03',
    title: 'Access Control',
    description:
      'Users see and modify only what matches their operational role, keeping assignments, approvals and administrative settings separated.',
  },
  {
    number: '04',
    title: 'Exception Handling',
    description:
      'Missing fields, mismatched figures, rejected work and disputed reviews have explicit paths instead of informal workarounds.',
  },
  {
    number: '05',
    title: 'Audit & Traceability',
    description:
      'Status changes, reviewer decisions, resolution notes and timestamps are recorded so teams can trace why a record stands where it does.',
  },
  {
    number: '06',
    title: 'Maintainability',
    description:
      'Clear structure, readable components and predictable business rules make software straightforward to document, hand over and extend.',
  },
]

export function ApproachSection() {
  return (
    <section
      id="approach"
      className="py-20 sm:py-24 border-b border-[#DFDED7] bg-[#F5F2EA]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono uppercase tracking-wider text-[#315BEA] mb-3">
              Our Approach
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#202321]">
              From business problem to working system.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#555851] leading-relaxed border-l-2 border-[#315BEA] pl-4">
              We focus on making the complete process work—not just building screens or
              writing scripts.
            </p>
          </div>
        </div>

        {/* Custom SVG Process Diagram */}
        <div className="mb-10 bg-white border border-[#DFDED7] rounded-md p-4 sm:p-6 overflow-x-auto">
          <svg
            viewBox="0 0 960 110"
            className="w-full min-w-[680px] h-auto"
            role="img"
            aria-label="Six-stage engineering process from Understand to Deliver and Improve"
          >
            <line
              x1="40"
              y1="42"
              x2="920"
              y2="42"
              stroke="#DFDED7"
              strokeWidth="2"
            />
            {APPROACH_STAGES.map((stage, i) => {
              const x = 80 + i * 160
              const isHighlighted = i === 2 || i === 4
              return (
                <g key={stage.number}>
                  <circle
                    cx={x}
                    cy={42}
                    r="16"
                    fill={isHighlighted ? '#315BEA' : '#202321'}
                  />
                  <text
                    x={x}
                    y={46}
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="11"
                    fontFamily="JetBrains Mono, monospace"
                    fontWeight="500"
                  >
                    {stage.number}
                  </text>
                  <text
                    x={x}
                    y={82}
                    textAnchor="middle"
                    fill="#202321"
                    fontSize="13"
                    fontWeight="600"
                    fontFamily="Inter, sans-serif"
                  >
                    {stage.title}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        {/* Six Stage Details */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#DFDED7] bg-white">
          {APPROACH_STAGES.map((stage) => (
            <div
              key={stage.number}
              className="p-6 border-r border-b border-[#DFDED7] flex flex-col justify-between gap-3"
            >
              <div>
                <div className="text-xs font-mono text-[#315BEA] mb-2">
                  {stage.number} — {stage.title.toUpperCase()}
                </div>
                <h3 className="text-lg font-semibold text-[#202321] mb-2">
                  {stage.title}
                </h3>
                <p className="text-sm text-[#555851] leading-relaxed">
                  {stage.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ReliabilitySection() {
  return (
    <section className="py-20 sm:py-24 bg-[#202321] text-[#F5F2EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono uppercase tracking-wider text-[#DCE5FF] mb-3">
              Reliability &amp; Engineering Discipline
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
              A useful business system must work beyond the happy path.
            </h2>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <p className="text-sm text-[#B7B9B2] leading-relaxed">
              Everyday operations always involve missing inputs, corrections, role
              boundaries and exceptions. Software is designed around those realities from
              the start.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#343835] border border-[#343835]">
          {RELIABILITY_AREAS.map((area) => (
            <div key={area.number} className="bg-[#202321] p-6 sm:p-7 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[#DCE5FF]">{area.number}</span>
                <span className="h-px flex-1 bg-[#343835] ml-3" />
              </div>
              <h3 className="text-base font-semibold text-white">{area.title}</h3>
              <p className="text-sm text-[#B7B9B2] leading-relaxed">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
