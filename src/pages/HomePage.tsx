import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { ApproachSection, ReliabilitySection } from '../components/ApproachSection'
import { LinkButton } from '../components/Buttons'
import {
  ProviderSearchPreview,
  TaskAllocationPreview,
  WorkflowQualityPreview,
} from '../components/ExperiencePreviews'
import { HeroPreview } from '../components/HeroPreview'
import { WorkflowDiagram } from '../components/WorkflowDiagram'
import { DEMOS_META } from '../data/demosMeta'
import { EXPERIENCE_PROJECTS } from '../data/experienceData'

const CAPABILITIES = [
  {
    number: '01',
    title: 'Business Process Automation',
    description:
      'Replace repetitive manual handoffs, spreadsheets and email-based approvals with structured, traceable workflows.',
  },
  {
    number: '02',
    title: 'Custom Business Applications',
    description:
      'Purpose-built internal tools designed around your specific records, permissions, roles and operational checkpoints.',
  },
  {
    number: '03',
    title: 'Data Management & Processing',
    description:
      'Structured record lookup, validation checks, multi-source comparison and exception queues for clean operational data.',
  },
  {
    number: '04',
    title: 'Workflow & Quality Management',
    description:
      'End-to-end review queues, rework loops, error categorisation and dispute resolution so teams maintain consistent standards.',
  },
]

export function HomePage() {
  return (
    <div>
      {/* HERO SECTION */}
      <section className="border-b border-[#DFDED7] bg-[#F5F2EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-[#DCE5FF] text-[#2448C7] text-xs font-mono rounded border border-[#B8C8FA]">
                <span>Business Automation &amp; Software Solutions</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight text-[#202321] leading-[1.08]">
                Business operations should work smarter. Not harder.
              </h1>

              <p className="text-base sm:text-lg text-[#555851] leading-relaxed">
                We design practical software systems that simplify workflows, organise
                information and give businesses better control over their everyday
                operations.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <LinkButton to="/experience" variant="primary" size="lg">
                  Explore Our Work
                  <ArrowRight className="w-4 h-4" />
                </LinkButton>
                <LinkButton to="/demos" variant="outline" size="lg">
                  Try Interactive Demos
                </LinkButton>
              </div>

              <p className="text-xs font-mono text-[#73766F] pt-3 border-t border-[#DFDED7]">
                Practical software. Structured workflows. Better operational visibility.
              </p>
            </div>

            <div className="lg:col-span-7">
              <HeroPreview />
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION & CAPABILITY AREAS */}
      <section className="py-20 border-b border-[#DFDED7] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-6">
              <p className="text-xs font-mono uppercase tracking-wider text-[#315BEA] mb-3">
                What We Build
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#202321]">
                Software built around the way businesses actually work.
              </h2>
            </div>
            <div className="lg:col-span-6 flex items-end">
              <p className="text-base text-[#555851] leading-relaxed">
                Everyday Automation focuses on practical software and automation solutions
                for businesses that need better control over daily processes, information
                and operations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#DFDED7]">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.number}
                className="p-6 sm:p-8 border-r border-b border-[#DFDED7] bg-[#FAF8F3]/50 flex gap-5"
              >
                <span className="text-xs font-mono text-[#315BEA] pt-1 shrink-0">
                  {cap.number}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-[#202321] mb-2">
                    {cap.title}
                  </h3>
                  <p className="text-sm text-[#555851] leading-relaxed">
                    {cap.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED DEVELOPMENT EXPERIENCE */}
      <section className="py-20 sm:py-24 border-b border-[#DFDED7] bg-[#F5F2EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-[#315BEA]">
                Prior Work
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#202321]">
                Selected Development Experience
              </h2>
              <p className="text-base text-[#555851]">
                Examples of software development work involving structured data search,
                task management and operational workflows.
              </p>
            </div>
            <div className="lg:col-span-5 flex items-end">
              <div className="p-4 bg-white border border-[#DFDED7] rounded text-xs text-[#555851] leading-relaxed">
                Project descriptions have been generalised to respect confidentiality. These
                examples represent prior development experience and are not presented as
                independent customer deployments.
              </div>
            </div>
          </div>

          <div className="space-y-16">
            {EXPERIENCE_PROJECTS.map((project, index) => (
              <article
                key={project.slug}
                className="bg-white border border-[#DFDED7] rounded-md p-6 sm:p-8 space-y-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-5 space-y-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono px-2 py-0.5 bg-[#202321] text-white rounded">
                        EXPERIENCE {project.number}
                      </span>
                      <span className="text-xs text-[#73766F] font-medium">
                        {project.category}
                      </span>
                    </div>

                    <h3 className="text-2xl font-semibold text-[#202321]">
                      {project.title}
                    </h3>

                    <p className="text-sm text-[#555851] leading-relaxed">
                      {project.description}
                    </p>

                    <div className="space-y-2 pt-2 border-t border-[#DFDED7] text-xs">
                      <div>
                        <span className="font-semibold text-[#202321]">Problem: </span>
                        <span className="text-[#555851]">{project.problem}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-[#202321]">Solution: </span>
                        <span className="text-[#555851]">{project.solution}</span>
                      </div>
                      <div>
                        <span className="font-semibold text-[#202321]">Technology: </span>
                        <span className="font-mono text-[#202321]">
                          {project.technology}
                        </span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <Link
                        to={`/experience/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#315BEA] hover:text-[#2448C7]"
                      >
                        View full case notes &amp; details
                        <ArrowUpRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  <div className="lg:col-span-7 space-y-5">
                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#73766F] mb-2">
                        Process Workflow
                      </div>
                      <WorkflowDiagram steps={project.workflow} compact />
                    </div>

                    <div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-[#73766F] mb-2">
                        Implemented Capabilities
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.features.map((feat) => (
                          <span
                            key={feat}
                            className="px-2.5 py-1 text-xs bg-[#FAF8F3] border border-[#DFDED7] rounded text-[#202321]"
                          >
                            {feat}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="text-xs text-[#73766F] bg-[#FAF8F3] border border-[#DFDED7] rounded px-3 py-2">
                      {project.scopeNote}
                    </p>
                  </div>
                </div>

                {/* Working Interactive Preview */}
                <div>
                  {index === 0 && <ProviderSearchPreview />}
                  {index === 1 && <TaskAllocationPreview />}
                  {index === 2 && <WorkflowQualityPreview />}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE PRODUCT DEMONSTRATIONS */}
      <section className="py-20 sm:py-24 border-b border-[#DFDED7] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-xs font-mono uppercase tracking-wider text-[#315BEA]">
                Interactive Product Demonstrations
              </p>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#202321]">
                Explore What Business Software Can Do
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-base text-[#555851] leading-relaxed">
                Go beyond screenshots. Explore practical demonstrations of how structured
                software can manage real business workflows.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {DEMOS_META.map((demo) => (
              <div
                key={demo.id}
                className="border border-[#DFDED7] rounded-md bg-[#FAF8F3]/60 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-mono px-2 py-0.5 bg-[#315BEA] text-white rounded">
                      DEMO {demo.number}
                    </span>
                    <span className="text-xs font-mono px-2 py-0.5 bg-[#DCE5FF] text-[#2448C7] border border-[#B8C8FA] rounded">
                      {demo.statusLabel}
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold text-[#202321]">{demo.title}</h3>

                  <p className="text-sm text-[#555851] leading-relaxed">
                    <strong className="text-[#202321] font-medium">
                      Business context:{' '}
                    </strong>
                    {demo.businessProblem}
                  </p>

                  <WorkflowDiagram steps={demo.workflowSteps} compact />
                </div>

                <div className="lg:col-span-5 bg-white border border-[#DFDED7] rounded p-5 space-y-4">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#73766F]">
                    What You Can Test Live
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
                      Launch Interactive Application
                      <ArrowRight className="w-4 h-4" />
                    </LinkButton>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <ApproachSection />

      {/* RELIABILITY & ENGINEERING DISCIPLINE */}
      <ReliabilitySection />

      {/* ABOUT & CONTACT BAND */}
      <section className="py-20 bg-[#F5F2EA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 bg-white border border-[#DFDED7] rounded-md p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-xs font-mono uppercase tracking-wider text-[#315BEA]">
                  About Everyday Automation
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold text-[#202321]">
                  Practical technology for everyday business challenges.
                </h2>
                <p className="text-sm text-[#555851] leading-relaxed">
                  Everyday Automation focuses on building practical business software and
                  automation solutions around real operational requirements. From
                  structured data handling and custom applications to workflow management
                  and reporting, our goal is to make everyday business operations simpler,
                  smarter and more efficient.
                </p>
              </div>
              <div>
                <LinkButton to="/about" variant="outline">
                  Read About Our Practice
                </LinkButton>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#202321] text-white border border-[#202321] rounded-md p-8 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <p className="text-xs font-mono uppercase tracking-wider text-[#DCE5FF]">
                  Start a Conversation
                </p>
                <h2 className="text-2xl sm:text-3xl font-semibold">
                  Have an operational challenge worth solving?
                </h2>
                <p className="text-sm text-[#DEDCD4] leading-relaxed">
                  Tell us how your business currently works, where the difficulties are,
                  and what you would like to improve. We can explore a practical software
                  or automation solution around your requirements.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <LinkButton to="/contact" variant="primary">
                  Discuss a Requirement
                  <ArrowRight className="w-4 h-4" />
                </LinkButton>
                <LinkButton
                  to="/demos"
                  variant="outline"
                  className="!bg-transparent !text-white !border-[#4A4F4B] hover:!bg-[#2E322F]"
                >
                  Explore Live Demos
                </LinkButton>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
