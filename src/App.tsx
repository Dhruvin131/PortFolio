import { useEffect } from 'react'
import { HashRouter, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { LinkButton } from './components/Buttons'
import { Footer } from './components/Footer'
import { Navigation } from './components/Navigation'
import { AboutPage } from './pages/AboutPage'
import { ApproachPage } from './pages/ApproachPage'
import { ContactPage } from './pages/ContactPage'
import { DemosHubPage } from './pages/DemosHubPage'
import { ExperiencePage } from './pages/ExperiencePage'
import { HomePage } from './pages/HomePage'
import { ProjectDetailPage } from './pages/ProjectDetailPage'
import { DocumentDemoPage } from './pages/demos/DocumentDemoPage'
import { OperationsDemoPage } from './pages/demos/OperationsDemoPage'
import { QualityDemoPage } from './pages/demos/QualityDemoPage'
import { ReconciliationDemoPage } from './pages/demos/ReconciliationDemoPage'

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Everyday Automation | Business Automation & Software Solutions',
  '/experience': 'Selected Development Experience | Everyday Automation',
  '/demos': 'Interactive Software Demonstrations | Everyday Automation',
  '/approach': 'Our Approach & Engineering Discipline | Everyday Automation',
  '/about': 'About | Everyday Automation',
  '/contact': 'Discuss a Requirement | Everyday Automation',
  '/demos/operations': 'Operations Management Demo | Everyday Automation',
  '/demos/documents': 'Document Verification Demo | Everyday Automation',
  '/demos/reconciliation': 'Data Reconciliation Demo | Everyday Automation',
  '/demos/quality': 'Quality & Dispute Resolution Demo | Everyday Automation',
}

function ScrollAndTitleManager() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    const matchedTitle =
      ROUTE_TITLES[pathname] ??
      (pathname.startsWith('/experience/')
        ? 'Development Experience Detail | Everyday Automation'
        : 'Everyday Automation | Business Automation & Software Solutions')
    document.title = matchedTitle
  }, [pathname])

  return null
}

function PortfolioLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F2EA] text-[#202321]">
      <Navigation />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

function NotFoundPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-4">
      <p className="text-xs font-mono uppercase tracking-wider text-[#315BEA]">404</p>
      <h1 className="text-3xl font-semibold text-[#202321]">Page not found</h1>
      <p className="text-sm text-[#555851]">
        The requested route does not exist in this portfolio application.
      </p>
      <div className="pt-2">
        <LinkButton to="/" variant="primary">
          Return to Homepage
        </LinkButton>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <HashRouter>
      <ScrollAndTitleManager />
      <Routes>
        {/* Portfolio website routes */}
        <Route element={<PortfolioLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/experience/:slug" element={<ProjectDetailPage />} />
          <Route path="/demos" element={<DemosHubPage />} />
          <Route path="/approach" element={<ApproachPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>

        {/* Dedicated mini-application routes (no marketing wrapper) */}
        <Route path="/demos/operations" element={<OperationsDemoPage />} />
        <Route path="/demos/documents" element={<DocumentDemoPage />} />
        <Route path="/demos/reconciliation" element={<ReconciliationDemoPage />} />
        <Route path="/demos/quality" element={<QualityDemoPage />} />
      </Routes>
    </HashRouter>
  )
}
