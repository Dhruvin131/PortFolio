import { ArrowRight } from 'lucide-react'
import { LinkButton } from '../components/Buttons'
import { WorkflowDiagram } from '../components/WorkflowDiagram'
import { DEMOS_META } from '../data/demosMeta'

export function DemosHubPage() {
  return (
    <div className="bg-[#F5F2EA] py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-[#DFDED7]">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-mono uppercase tracking-wider text-[#315BEA]">
              Interactive Product Demonstrations
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#202321]">
              Explore What Business Software Can Do
            </h1>
            <p className="text-base text-[#555851] leading-relaxed">
              Go beyond screenshots. Explore practical demonstrations of how structured
              software can manage real business workflows.
            </p>
          </div>
          <div className="lg:col-span-5 flex items-end">
            <div className="p-4 bg-white border border-[#DFDED7] rounded text-xs text-[#555851] leading-relaxed">
              Each demonstration opens in a dedicated application workspace using
              synthetic sample data and browser-side state. No sign-in or backend
              connection is required, and you can reset any demonstration at any time.
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8">
          {DEMOS_META.map((demo) => (
            <article
              key={demo.id}
              className="bg-white border border-[#DFDED7] rounded-md p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="text-xs font-mono px-2 py-0.5 bg-[#202321] text-white rounded">
                    DEMONSTRATION {demo.number}
                  </span>
                  <span className="text-xs font-mono px-2 py-0.5 bg-[#DCE5FF] text-[#2448C7] border border-[#B8C8FA] rounded">
                    {demo.statusLabel}
                  </span>
                </div>

                <h2 className="text-2xl font-semibold text-[#202321]">{demo.title}</h2>

                <div className="space-y-2 text-sm text-[#555851] leading-relaxed">
                  <p>
                    <strong className="text-[#202321]">Business problem: </strong>
                    {demo.businessProblem}
                  </p>
                  <p>
                    <strong className="text-[#202321]">System workflow: </strong>
                    {demo.workflowSummary}
                  </p>
                </div>

                <div className="pt-2">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#73766F] mb-2">
                    Core Workflow
                  </div>
                  <WorkflowDiagram steps={demo.workflowSteps} compact />
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#FAF8F3] border border-[#DFDED7] rounded p-5 space-y-4">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#73766F]">
                  Interactive Capabilities
                </div>
                <ul className="space-y-2 text-xs text-[#202321]">
                  {demo.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#315BEA] mt-1.5 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-2">
                  <LinkButton to={demo.route} variant="primary" className="w-full">
                    Open {demo.shortTitle} Demo
                    <ArrowRight className="w-4 h-4" />
                  </LinkButton>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
