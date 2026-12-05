import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  ProviderSearchPreview,
  TaskAllocationPreview,
  WorkflowQualityPreview,
} from '../components/ExperiencePreviews'
import { WorkflowDiagram } from '../components/WorkflowDiagram'
import { EXPERIENCE_PROJECTS } from '../data/experienceData'

export function ExperiencePage() {
  return (
    <div className="bg-[#F5F2EA] py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-10 border-b border-[#DFDED7]">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-xs font-mono uppercase tracking-wider text-[#315BEA]">
              Development Background
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#202321]">
              Selected Development Experience
            </h1>
            <p className="text-base text-[#555851] leading-relaxed">
              Examples of software development work involving structured data search, task
              management and operational workflows.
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

        <div className="space-y-14">
          {EXPERIENCE_PROJECTS.map((project, index) => (
            <section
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
                  <h2 className="text-2xl font-semibold text-[#202321]">
                    {project.title}
                  </h2>
                  <p className="text-sm text-[#555851] leading-relaxed">
                    {project.description}
                  </p>
                  <div className="space-y-2 pt-2 border-t border-[#DFDED7] text-xs">
                    <div>
                      <strong className="text-[#202321]">Problem: </strong>
                      <span className="text-[#555851]">{project.problem}</span>
                    </div>
                    <div>
                      <strong className="text-[#202321]">Solution: </strong>
                      <span className="text-[#555851]">{project.solution}</span>
                    </div>
                    <div>
                      <strong className="text-[#202321]">Technology: </strong>
                      <span className="font-mono text-[#202321]">
                        {project.technology}
                      </span>
                    </div>
                  </div>
                  <Link
                    to={`/experience/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#315BEA] hover:text-[#2448C7]"
                  >
                    Open detailed project view
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#73766F] mb-2">
                      Workflow
                    </div>
                    <WorkflowDiagram steps={project.workflow} />
                  </div>
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#73766F] mb-2">
                      Key Features
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.features.map((feature) => (
                        <span
                          key={feature}
                          className="px-2.5 py-1 text-xs bg-[#FAF8F3] border border-[#DFDED7] rounded"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-[#73766F] bg-[#FAF8F3] border border-[#DFDED7] rounded px-3 py-2">
                    {project.scopeNote}
                  </p>
                </div>
              </div>

              {index === 0 && <ProviderSearchPreview />}
              {index === 1 && <TaskAllocationPreview />}
              {index === 2 && <WorkflowQualityPreview />}
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
