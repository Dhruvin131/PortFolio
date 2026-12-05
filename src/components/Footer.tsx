import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="bg-[#202321] text-[#F5F2EA] border-t border-[#323633]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#343835]">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span
                className="w-5 h-5 rounded bg-[#F5F2EA] flex flex-col justify-center gap-0.5 p-1"
                aria-hidden="true"
              >
                <span className="block h-0.5 w-2 bg-[#202321]" />
                <span className="block h-0.5 w-full bg-[#315BEA]" />
                <span className="block h-0.5 w-2.5 bg-[#202321]" />
              </span>
              <span className="font-semibold tracking-tight text-base">
                Everyday Automation
              </span>
            </div>
            <p className="text-sm text-[#B7B9B2] max-w-sm leading-relaxed">
              Business Automation &amp; Software Solutions. Making everyday business
              operations simpler, smarter and more efficient.
            </p>
            <p className="text-xs text-[#8D9089]">
              Practical software. Structured workflows. Better operational visibility.
            </p>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#9A9D96]">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-[#DEDCD4] hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/experience"
                  className="text-[#DEDCD4] hover:text-white transition-colors"
                >
                  Experience
                </Link>
              </li>
              <li>
                <Link
                  to="/demos"
                  className="text-[#DEDCD4] hover:text-white transition-colors"
                >
                  Interactive Demos
                </Link>
              </li>
              <li>
                <Link
                  to="/approach"
                  className="text-[#DEDCD4] hover:text-white transition-colors"
                >
                  Our Approach
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[#DEDCD4] hover:text-white transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#DEDCD4] hover:text-white transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#9A9D96]">
              Interactive Demonstrations
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  to="/demos/operations"
                  className="text-[#DEDCD4] hover:text-white transition-colors"
                >
                  Business Operations Platform
                </Link>
              </li>
              <li>
                <Link
                  to="/demos/documents"
                  className="text-[#DEDCD4] hover:text-white transition-colors"
                >
                  Document Verification Platform
                </Link>
              </li>
              <li>
                <Link
                  to="/demos/reconciliation"
                  className="text-[#DEDCD4] hover:text-white transition-colors"
                >
                  Data Reconciliation Platform
                </Link>
              </li>
              <li>
                <Link
                  to="/demos/quality"
                  className="text-[#DEDCD4] hover:text-white transition-colors"
                >
                  Quality &amp; Dispute Resolution
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[#9A9D96]">
              Contact Details
            </h3>
            <ul className="space-y-1.5 text-sm text-[#B7B9B2] font-mono text-xs">
              <li>[Your Name]</li>
              <li>[Phone Number]</li>
              <li>[Email Address]</li>
              <li>[Website]</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#8D9089]">
          <p>
            Everyday Automation — Portfolio &amp; Interactive Software Concept Demonstrations.
          </p>
          <p>
            All interactive demonstrations run locally in your browser using synthetic sample data.
          </p>
        </div>
      </div>
    </footer>
  )
}
