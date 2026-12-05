import { ArrowRight } from 'lucide-react'
import { ApproachSection, ReliabilitySection } from '../components/ApproachSection'
import { LinkButton } from '../components/Buttons'

export function ApproachPage() {
  return (
    <div>
      <ApproachSection />
      <ReliabilitySection />
      <section className="bg-[#F5F2EA] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="text-xl font-semibold text-[#202321]">
              See these workflow principles in action.
            </h2>
            <p className="text-sm text-[#555851]">
              Test state transitions, validation rules, exception handling and audit
              history inside our four interactive concept demonstrations.
            </p>
          </div>
          <LinkButton to="/demos" variant="primary">
            Explore Interactive Demos
            <ArrowRight className="w-4 h-4" />
          </LinkButton>
        </div>
      </section>
    </div>
  )
}
