import { ArrowRight } from 'lucide-react'
import { LinkButton } from '../components/Buttons'

export function AboutPage() {
  return (
    <div className="bg-[#F5F2EA] py-14 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-12 border-b border-[#DFDED7]">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-mono uppercase tracking-wider text-[#315BEA]">
              About Everyday Automation
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#202321]">
              Practical technology for everyday business challenges.
            </h1>
            <p className="text-base text-[#555851] leading-relaxed">
              Everyday Automation focuses on building practical business software and
              automation solutions around real operational requirements. From structured
              data handling and custom applications to workflow management and reporting,
              our goal is to make everyday business operations simpler, smarter and more
              efficient.
            </p>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#DFDED7] rounded-md p-6 space-y-3">
            <div className="text-xs font-mono uppercase tracking-wider text-[#73766F]">
              Core Commitment
            </div>
            <p className="text-sm text-[#202321] leading-relaxed">
              We understand business processes, design practical software around them, and
              build systems that make everyday operations easier to manage.
            </p>
            <p className="text-xs text-[#73766F] pt-2 border-t border-[#DFDED7]">
              Practical software. Structured workflows. Better operational visibility.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-[#DFDED7] rounded-md p-6 space-y-2.5">
            <div className="text-xs font-mono text-[#315BEA]">01 — FOCUS</div>
            <h2 className="text-lg font-semibold text-[#202321]">
              Process Before Technology
            </h2>
            <p className="text-sm text-[#555851] leading-relaxed">
              Tools are only useful when they match how work actually moves between roles,
              departments, reviews and exception states.
            </p>
          </div>

          <div className="bg-white border border-[#DFDED7] rounded-md p-6 space-y-2.5">
            <div className="text-xs font-mono text-[#315BEA]">02 — CLARITY</div>
            <h2 className="text-lg font-semibold text-[#202321]">
              Structured Data &amp; Rules
            </h2>
            <p className="text-sm text-[#555851] leading-relaxed">
              Clear validation rules, explicit status transitions and role-based access
              prevent small operational mistakes from compounding downstream.
            </p>
          </div>

          <div className="bg-white border border-[#DFDED7] rounded-md p-6 space-y-2.5">
            <div className="text-xs font-mono text-[#315BEA]">03 — TRANSPARENCY</div>
            <h2 className="text-lg font-semibold text-[#202321]">
              Honest Scope &amp; Design
            </h2>
            <p className="text-sm text-[#555851] leading-relaxed">
              This portfolio demonstrates software workflows directly in the browser so
              prospective clients can evaluate interface logic and usability first-hand.
            </p>
          </div>
        </div>

        <div className="bg-[#202321] text-white rounded-md p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-xl font-semibold">
              Explore the portfolio or start a requirements discussion.
            </h2>
            <p className="text-sm text-[#B7B9B2]">
              Review prior experience examples or test the four interactive software
              demonstrations.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <LinkButton to="/demos" variant="primary">
              Try Interactive Demos
              <ArrowRight className="w-4 h-4" />
            </LinkButton>
            <LinkButton
              to="/contact"
              variant="outline"
              className="!bg-transparent !text-white !border-[#4A4F4B] hover:!bg-[#2E322F]"
            >
              Contact
            </LinkButton>
          </div>
        </div>
      </div>
    </div>
  )
}
