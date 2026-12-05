import { ArrowLeft, Menu, RotateCcw, X } from 'lucide-react'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export interface DemoNavItem {
  id: string
  label: string
  icon: React.ReactNode
  badge?: string | number
}

interface DemoShellProps {
  productName: string
  productSubtitle: string
  navItems: DemoNavItem[]
  activeNav: string
  onSelectNav: (id: string) => void
  onReset: () => void
  topActions?: React.ReactNode
  sidebarFooter?: React.ReactNode
  children: React.ReactNode
}

export function DemoShell({
  productName,
  productSubtitle,
  navItems,
  activeNav,
  onSelectNav,
  onReset,
  topActions,
  sidebarFooter,
  children,
}: DemoShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [resetMessage, setResetMessage] = useState(false)

  const handleReset = () => {
    onReset()
    setResetMessage(true)
    window.setTimeout(() => setResetMessage(false), 2200)
  }

  return (
    <div className="min-h-screen bg-[#F5F2EA] text-[#202321] flex flex-col">
      {/* Top application bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-[#DFDED7]">
        <div className="px-4 lg:px-6 h-14 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-1.5 rounded border border-[#DFDED7] hover:bg-[#FAF8F3] cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close app navigation' : 'Open app navigation'}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>

            <Link
              to="/demos"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#555851] hover:text-[#202321] px-2 py-1 rounded hover:bg-[#F5F2EA] transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Back to portfolio</span>
              <span className="sm:hidden">Portfolio</span>
            </Link>

            <span className="h-4 w-px bg-[#DFDED7] hidden sm:inline-block" aria-hidden="true" />

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-semibold text-[#202321] truncate">
                  {productName}
                </h1>
                <span className="hidden xl:inline-flex items-center px-2 py-0.5 text-[11px] font-mono bg-[#F5F2EA] text-[#73766F] border border-[#DFDED7] rounded">
                  Interactive concept demonstration — sample data only.
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {topActions}
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border border-[#DFDED7] bg-white text-[#202321] hover:border-[#202321] hover:bg-[#FAF8F3] transition-colors cursor-pointer"
              title="Restore initial synthetic dataset"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{resetMessage ? 'Demo Reset' : 'Reset Demo'}</span>
            </button>
          </div>
        </div>

        {/* Subtle mobile/tablet disclaimer bar */}
        <div className="xl:hidden px-4 py-1 bg-[#FAF8F3] border-t border-[#DFDED7] text-[11px] font-mono text-[#73766F]">
          Interactive concept demonstration — sample data only.
        </div>
      </header>

      <div className="flex-1 flex min-w-0 relative">
        {/* Desktop left sidebar */}
        <aside className="hidden lg:flex lg:flex-col w-60 shrink-0 bg-[#202321] text-[#F5F2EA] border-r border-[#323633]">
          <div className="px-4 py-4 border-b border-[#323633]">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#9A9D96]">
              Everyday Automation
            </div>
            <div className="text-xs text-[#DEDCD4] mt-1 leading-snug">
              {productSubtitle}
            </div>
          </div>

          <nav className="flex-1 p-3 space-y-1" aria-label={`${productName} sections`}>
            {navItems.map((item) => {
              const active = item.id === activeNav
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNav(item.id)}
                  className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-sm rounded transition-colors cursor-pointer text-left ${
                    active
                      ? 'bg-[#315BEA] text-white font-medium'
                      : 'text-[#DEDCD4] hover:bg-[#2E322F] hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <span className="shrink-0 opacity-90">{item.icon}</span>
                    <span className="truncate">{item.label}</span>
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className={`text-xs font-mono px-1.5 py-0.5 rounded tabular-nums ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-[#2E322F] text-[#B7B9B2]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              )
            })}
          </nav>

          {sidebarFooter && (
            <div className="p-3 border-t border-[#323633] text-xs text-[#B7B9B2]">
              {sidebarFooter}
            </div>
          )}
        </aside>

        {/* Mobile slide-down nav */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-14 z-30 bg-[#202321] text-[#F5F2EA] border-b border-[#323633] shadow-lg">
            <nav className="p-3 space-y-1" aria-label="Mobile application navigation">
              {navItems.map((item) => {
                const active = item.id === activeNav
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      onSelectNav(item.id)
                      setMobileMenuOpen(false)
                    }}
                    className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-sm rounded cursor-pointer text-left ${
                      active
                        ? 'bg-[#315BEA] text-white font-medium'
                        : 'text-[#DEDCD4] hover:bg-[#2E322F]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                    {item.badge !== undefined && (
                      <span className="text-xs font-mono px-1.5 py-0.5 rounded bg-black/20">
                        {item.badge}
                      </span>
                    )}
                  </button>
                )
              })}
            </nav>
          </div>
        )}

        {/* Main workspace content */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
          <div className="max-w-7xl mx-auto">{children}</div>
        </main>
      </div>
    </div>
  )
}
