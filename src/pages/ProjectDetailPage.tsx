import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { LinkButton } from '../components/Buttons'
import {
  ProviderSearchPreview,
  TaskAllocationPreview,
  WorkflowQualityPreview,
} from '../components/ExperiencePreviews'
import { WorkflowDiagram } from '../components/WorkflowDiagram'
import { EXPERIENCE_PROJECTS } from '../data/experienceData'

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const project = EXPERIENCE_PROJECTS.find((p) => p.slug === slug)

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="text-2xl font-semibold text-[#202321]">
          Project record not found
        </h1>
        <LinkButton to="/experience" variant="primary">
          Return to Experience
        </LinkButton>
      </div>
    )
  }

  return (
    <div className="bg-[#F5F2EA] py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <Link
            to="/experience"
            className="inline-flex items-center gap-1.5 text-sm text-[#555851] hover:text-[#202321]"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Selected Development Experience
          </Link>
        </div>

        <div className="bg-white border border-[#DFDED7] rounded-md p-6 sm:p-10 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#DFDED7] pb-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2.5">
                <span className="text-xs font-mono px-2 py-0.5 bg-[#202321] text-white rounded">
                  EXPERIENCE {project.number}
                </span>
                <span className="text-xs text-[#73766F] font-medium">
                  {project.category}
                </span>
              </div>
              <h1 className="text-3xl font-semibold text-[#202321]">{project.title}</h1>
            </div>
            <div className="text-xs font-mono px-3 py-1.5 bg-[#FAF8F3] border border-[#DFDED7] rounded">
              Technology: {project.technology}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-6 space-y-4">
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-[#73766F] mb-1.5">
                  Overview
                </h2>
                <p className="text-sm text-[#202321] leading-relaxed">
                  {project.description}
                </p>
              </div>
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-[#73766F] mb-1.5">
                  Operational Problem
                </h2>
                <p className="text-sm text-[#555851] leading-relaxed">
                  {project.problem}
                </p>
              </div>
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-[#73766F] mb-1.5">
                  Structured Solution
                </h2>
                <p className="text-sm text-[#555851] leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-[#73766F] mb-2">
                  System Workflow
                </h2>
                <WorkflowDiagram steps={project.workflow} />
              </div>

              <div>
                <h2 className="text-xs font-mono uppercase tracking-wider text-[#73766F] mb-2">
                  Capabilities
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#202321]">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="px-3 py-2 bg-[#FAF8F3] border border-[#DFDED7] rounded"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 bg-[#FAF8F3] border border-[#DFDED7] rounded text-xs text-[#555851]">
                {project.scopeNote}
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#DFDED7] space-y-3">
            <h2 className="text-sm font-semibold text-[#202321]">
              Interactive Portfolio Demonstration
            </h2>
            {project.slug === 'provider-data-search' && <ProviderSearchPreview />}
            {project.slug === 'task-allocation-reporting' && <TaskAllocationPreview />}
            {project.slug === 'workflow-quality-management' && <WorkflowQualityPreview />}
          </div>
        </div>
      </div>
    </div>
  )
}
