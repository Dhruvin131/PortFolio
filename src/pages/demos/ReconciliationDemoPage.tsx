import {
  AlertOctagon,
  CheckCircle2,
  Database,
  GitCompare,
  History,
  LayoutDashboard,
  Search,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button } from '../../components/Buttons'
import { type DemoNavItem, DemoShell } from '../../components/DemoShell'
import { StatusBadge } from '../../components/StatusBadge'
import {
  createInitialDiscrepancies,
  createInitialTransactions,
  type DataSourceName,
  type DiscrepancyCase,
  type ResolutionHistoryItem,
  type SyntheticTransaction,
} from '../../data/reconciliationData'
import { useLocalStorageState } from '../../hooks/useLocalStorageState'

type ReconView = 'overview' | 'sources' | 'matching' | 'exceptions' | 'history'

const SOURCES: DataSourceName[] = [
  'Internal sales records',
  'Payment records',
  'Bank transaction records',
]

export function ReconciliationDemoPage() {
  const [transactions, setTransactions, resetTransactions] = useLocalStorageState<
    SyntheticTransaction[]
  >('ea_demo_recon_tx_v1', createInitialTransactions())

  const [discrepancies, setDiscrepancies, resetDiscrepancies] = useLocalStorageState<
    DiscrepancyCase[]
  >('ea_demo_recon_disc_v1', createInitialDiscrepancies())

  const [history, setHistory, resetHistory] = useLocalStorageState<
    ResolutionHistoryItem[]
  >('ea_demo_recon_hist_v1', [])

  const [activeView, setActiveView] = useState<ReconView>('overview')
  const [sourceFilter, setSourceFilter] = useState<string>('All')
  const [matchFilter, setMatchFilter] = useState<string>('All')
  const [searchRef, setSearchRef] = useState('')
  const [selectedDiscrepancyId, setSelectedDiscrepancyId] = useState<string>('DISC-01')
  const [resolutionReason, setResolutionReason] = useState('')
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error'
    message: string
  } | null>(null)

  const pendingExceptions = useMemo(
    () => discrepancies.filter((d) => d.status !== 'Resolved'),
    [discrepancies]
  )

  const selectedDiscrepancy = useMemo(
    () =>
      discrepancies.find((d) => d.groupId === selectedDiscrepancyId) ??
      pendingExceptions[0] ??
      discrepancies[0],
    [discrepancies, selectedDiscrepancyId, pendingExceptions]
  )

  const relatedRecords = useMemo(() => {
    if (!selectedDiscrepancy) return []
    return transactions.filter(
      (tx) => tx.reference === selectedDiscrepancy.reference
    )
  }, [transactions, selectedDiscrepancy])

  const filteredTransactions = useMemo(() => {
    const q = searchRef.trim().toLowerCase()
    return transactions.filter((tx) => {
      if (sourceFilter !== 'All' && tx.source !== sourceFilter) return false
      if (matchFilter !== 'All') {
        if (matchFilter === 'ExceptionsOnly') {
          if (tx.matchStatus === 'Matched' || tx.matchStatus === 'Resolved') return false
        } else if (tx.matchStatus !== matchFilter) {
          return false
        }
      }
      if (
        q &&
        !tx.reference.toLowerCase().includes(q) &&
        !tx.description.toLowerCase().includes(q)
      ) {
        return false
      }
      return true
    })
  }, [transactions, sourceFilter, matchFilter, searchRef])

  const summary = useMemo(() => {
    const totalRecords = transactions.length
    const matchedCount = transactions.filter(
      (t) => t.matchStatus === 'Matched' || t.matchStatus === 'Resolved'
    ).length
    const unmatchedCount = transactions.filter(
      (t) => t.matchStatus === 'Unmatched'
    ).length
    const mismatchCount = transactions.filter(
      (t) => t.matchStatus === 'Amount Mismatch' || t.matchStatus === 'Date Mismatch'
    ).length
    const pendingCases = pendingExceptions.length
    const resolvedCases = discrepancies.filter((d) => d.status === 'Resolved').length
    return {
      totalRecords,
      matchedCount,
      unmatchedCount,
      mismatchCount,
      pendingCases,
      resolvedCases,
    }
  }, [transactions, pendingExceptions, discrepancies])

  const handleResolveOrFlag = (action: 'Resolved' | 'Flagged for Review') => {
    if (!selectedDiscrepancy) return
    if (!resolutionReason.trim()) {
      setFeedback({
        type: 'error',
        message: 'Please record a resolution or investigation reason first.',
      })
      return
    }

    const nowTime = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    })

    setDiscrepancies((prev) =>
      prev.map((d) =>
        d.groupId === selectedDiscrepancy.groupId
          ? {
              ...d,
              status: action,
              resolutionReason: resolutionReason.trim(),
              resolvedAt: nowTime,
            }
          : d
      )
    )

    setTransactions((prev) =>
      prev.map((tx) =>
        tx.reference === selectedDiscrepancy.reference
          ? {
              ...tx,
              matchStatus: action === 'Resolved' ? 'Resolved' : 'Flagged for Review',
            }
          : tx
      )
    )

    setHistory((prev) => [
      {
        id: `HIST-${prev.length + 1}`,
        groupId: selectedDiscrepancy.groupId,
        reference: selectedDiscrepancy.reference,
        action,
        reason: resolutionReason.trim(),
        timestamp: nowTime,
      },
      ...prev,
    ])

    setResolutionReason('')
    setFeedback({
      type: 'success',
      message: `${selectedDiscrepancy.reference} marked as "${action}".`,
    })
  }

  const handleReset = () => {
    resetTransactions()
    resetDiscrepancies()
    resetHistory()
    setSourceFilter('All')
    setMatchFilter('All')
    setSearchRef('')
    setSelectedDiscrepancyId('DISC-01')
    setResolutionReason('')
    setFeedback(null)
  }

  const navItems: DemoNavItem[] = [
    {
      id: 'overview',
      label: 'Overview',
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: 'sources',
      label: 'Source Records',
      icon: <Database className="w-4 h-4" />,
      badge: transactions.length,
    },
    {
      id: 'matching',
      label: 'Matching Results',
      icon: <GitCompare className="w-4 h-4" />,
    },
    {
      id: 'exceptions',
      label: 'Exceptions',
      icon: <AlertOctagon className="w-4 h-4" />,
      badge: pendingExceptions.length,
    },
    {
      id: 'history',
      label: 'Resolution History',
      icon: <History className="w-4 h-4" />,
      badge: history.length,
    },
  ]

  return (
    <DemoShell
      productName="Data Reconciliation & Exception Management Platform"
      productSubtitle="Multi-source matching & discrepancy investigation"
      navItems={navItems}
      activeNav={activeView}
      onSelectNav={(id) => {
        setActiveView(id as ReconView)
        setFeedback(null)
      }}
      onReset={handleReset}
      sidebarFooter={
        <div className="space-y-1">
          <div className="font-mono text-[10px] uppercase text-[#9A9D96]">
            Synthetic Dataset Note
          </div>
          <div className="text-[11px] leading-snug">
            Deterministic synthetic records across 3 sources. No live bank connections
            are active.
          </div>
        </div>
      }
    >
      {/* Dynamic Summary Figures */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
        <div className="bg-white border border-[#DFDED7] rounded p-3.5">
          <div className="text-xs text-[#73766F]">Total Source Rows</div>
          <div className="text-2xl font-semibold text-[#202321] tabular-nums mt-1">
            {summary.totalRecords}
          </div>
        </div>
        <div className="bg-white border border-[#DFDED7] rounded p-3.5">
          <div className="text-xs text-[#73766F]">Matched / Resolved</div>
          <div className="text-2xl font-semibold text-[#1E633E] tabular-nums mt-1">
            {summary.matchedCount}
          </div>
        </div>
        <div className="bg-white border border-[#DFDED7] rounded p-3.5">
          <div className="text-xs text-[#73766F]">Unmatched Rows</div>
          <div className="text-2xl font-semibold text-[#9E2D24] tabular-nums mt-1">
            {summary.unmatchedCount}
          </div>
        </div>
        <div className="bg-white border border-[#DFDED7] rounded p-3.5">
          <div className="text-xs text-[#73766F]">Pending Exceptions</div>
          <div className="text-2xl font-semibold text-[#8F5A12] tabular-nums mt-1">
            {summary.pendingCases}
          </div>
        </div>
        <div className="bg-white border border-[#DFDED7] rounded p-3.5 col-span-2 lg:col-span-1">
          <div className="text-xs text-[#73766F]">Cases Resolved</div>
          <div className="text-2xl font-semibold text-[#315BEA] tabular-nums mt-1">
            {summary.resolvedCases}
          </div>
        </div>
      </div>

      {feedback && (
        <div
          role="status"
          className={`mb-5 px-4 py-3 rounded border text-xs ${
            feedback.type === 'error'
              ? 'bg-[#FAEAEA] border-[#E8C1BD] text-[#9E2D24]'
              : 'bg-[#E5F1EA] border-[#BBDAC7] text-[#1E633E]'
          }`}
        >
          {feedback.message}
        </div>
      )}

      {/* OVERVIEW */}
      {activeView === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SOURCES.map((source) => {
              const rows = transactions.filter((t) => t.source === source)
              const totalAmt = rows.reduce((acc, r) => acc + r.amount, 0)
              const exceptionRows = rows.filter(
                (r) => r.matchStatus !== 'Matched' && r.matchStatus !== 'Resolved'
              ).length
              return (
                <div
                  key={source}
                  className="bg-white border border-[#DFDED7] rounded-md p-5 space-y-3"
                >
                  <div className="text-xs font-mono uppercase text-[#73766F]">
                    Synthetic Source
                  </div>
                  <h2 className="text-base font-semibold text-[#202321]">{source}</h2>
                  <div className="flex justify-between text-xs border-t border-[#DFDED7] pt-3">
                    <span className="text-[#555851]">Imported Rows</span>
                    <span className="font-mono font-semibold">{rows.length}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-[#555851]">Synthetic Volume</span>
                    <span className="font-mono font-semibold">
                      ${totalAmt.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-[#555851]">Rows with Exceptions</span>
                    <span
                      className={`font-mono font-semibold ${
                        exceptionRows > 0 ? 'text-[#9E2D24]' : 'text-[#1E633E]'
                      }`}
                    >
                      {exceptionRows}
                    </span>
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setSourceFilter(source)
                      setMatchFilter('All')
                      setActiveView('sources')
                    }}
                  >
                    Filter Source Records
                  </Button>
                </div>
              )
            })}
          </div>

          <div className="bg-white border border-[#DFDED7] rounded-md p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-semibold text-[#202321]">
                  Pending Exception Queue ({pendingExceptions.length})
                </h2>
                <p className="text-xs text-[#73766F]">
                  Select any discrepancy to compare Internal sales, Payment, and Bank
                  records side by side.
                </p>
              </div>
              <Button
                size="sm"
                variant="primary"
                onClick={() => setActiveView('exceptions')}
              >
                Open Investigation Workspace
              </Button>
            </div>

            {pendingExceptions.length === 0 ? (
              <div className="p-6 text-center bg-[#E5F1EA]/50 border border-[#BBDAC7] rounded text-xs text-[#1E633E]">
                All synthetic exceptions have been resolved. View Resolution History or
                click Reset Demo to test again.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {pendingExceptions.map((exc) => (
                  <div
                    key={exc.groupId}
                    className="p-4 border border-[#DFDED7] rounded bg-[#FAF8F3]/60 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-[#73766F]">
                        {exc.groupId} · {exc.reference}
                      </span>
                      <StatusBadge
                        status={
                          exc.status === 'Pending' ? exc.issueType : exc.status
                        }
                      />
                    </div>
                    <p className="text-xs text-[#202321] leading-relaxed">
                      {exc.summary}
                    </p>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setSelectedDiscrepancyId(exc.groupId)
                        setActiveView('exceptions')
                      }}
                    >
                      Investigate {exc.reference}
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* SOURCE RECORDS & MATCHING RESULTS */}
      {(activeView === 'sources' || activeView === 'matching') && (
        <div className="space-y-4">
          <div className="bg-white border border-[#DFDED7] rounded-md p-4 flex flex-wrap items-end gap-3">
            <div className="flex-1 min-w-[200px]">
              <label
                htmlFor="recon-search"
                className="block text-[11px] font-medium text-[#555851] mb-1"
              >
                Search reference or description
              </label>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#73766F] absolute left-2.5 top-2.5" />
                <input
                  id="recon-search"
                  type="text"
                  value={searchRef}
                  onChange={(e) => setSearchRef(e.target.value)}
                  placeholder="e.g. REF-9003 or Beacon"
                  className="w-full pl-8 pr-3 py-1.5 text-xs border border-[#DFDED7] rounded"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="recon-source-filter"
                className="block text-[11px] font-medium text-[#555851] mb-1"
              >
                Data Source
              </label>
              <select
                id="recon-source-filter"
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value)}
                className="px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded bg-white"
              >
                <option value="All">All 3 Synthetic Sources</option>
                {SOURCES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="recon-match-filter"
                className="block text-[11px] font-medium text-[#555851] mb-1"
              >
                Match Category
              </label>
              <select
                id="recon-match-filter"
                value={matchFilter}
                onChange={(e) => setMatchFilter(e.target.value)}
                className="px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded bg-white"
              >
                <option value="All">All Categories</option>
                <option value="Matched">Matched</option>
                <option value="Unmatched">Unmatched</option>
                <option value="Amount Mismatch">Amount Mismatch</option>
                <option value="Date Mismatch">Date Mismatch</option>
                <option value="Duplicate">Duplicate</option>
                <option value="Flagged for Review">Flagged for Review</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>

            {(sourceFilter !== 'All' || matchFilter !== 'All' || searchRef) && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setSourceFilter('All')
                  setMatchFilter('All')
                  setSearchRef('')
                }}
              >
                Clear Filters
              </Button>
            )}
          </div>

          <div className="bg-white border border-[#DFDED7] rounded-md overflow-hidden">
            {filteredTransactions.length === 0 ? (
              <div className="p-8 text-center text-xs text-[#73766F]">
                No synthetic transaction records match these filters.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-[#DFDED7] bg-[#FAF8F3] text-[10px] font-mono uppercase text-[#73766F]">
                      <th className="py-2.5 px-3">Reference</th>
                      <th className="py-2.5 px-3">Date</th>
                      <th className="py-2.5 px-3">Source</th>
                      <th className="py-2.5 px-3">Description</th>
                      <th className="py-2.5 px-3 text-right">Amount</th>
                      <th className="py-2.5 px-3">Match Status</th>
                      <th className="py-2.5 px-3">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DFDED7]">
                    {filteredTransactions.map((tx) => {
                      const linkedCase = discrepancies.find(
                        (d) => d.reference === tx.reference
                      )
                      return (
                        <tr key={tx.id} className="hover:bg-[#FAF8F3]">
                          <td className="py-2.5 px-3 font-mono font-medium text-[#202321]">
                            {tx.reference}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-[#555851]">
                            {tx.date}
                          </td>
                          <td className="py-2.5 px-3 text-[#555851]">{tx.source}</td>
                          <td className="py-2.5 px-3 text-[#202321]">
                            {tx.description}
                          </td>
                          <td className="py-2.5 px-3 font-mono text-right tabular-nums">
                            ${tx.amount.toFixed(2)}
                          </td>
                          <td className="py-2.5 px-3">
                            <StatusBadge status={tx.matchStatus} />
                          </td>
                          <td className="py-2.5 px-3">
                            {linkedCase ? (
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedDiscrepancyId(linkedCase.groupId)
                                  setActiveView('exceptions')
                                }}
                                className="text-[#315BEA] hover:underline font-medium cursor-pointer"
                              >
                                Inspect
                              </button>
                            ) : (
                              <span className="text-[#73766F]">—</span>
                            )}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* EXCEPTIONS & INVESTIGATION PANEL */}
      {activeView === 'exceptions' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          {/* Pending Exceptions List */}
          <div className="xl:col-span-5 bg-white border border-[#DFDED7] rounded-md overflow-hidden">
            <div className="px-4 py-3 bg-[#FAF8F3] border-b border-[#DFDED7] flex items-center justify-between">
              <span className="text-xs font-semibold text-[#202321]">
                Pending Discrepancies ({pendingExceptions.length})
              </span>
              <span className="text-[11px] font-mono text-[#73766F]">
                Synthetic sample
              </span>
            </div>

            {pendingExceptions.length === 0 ? (
              <div className="p-8 text-center space-y-2">
                <CheckCircle2 className="w-6 h-6 text-[#1E633E] mx-auto" />
                <p className="text-sm font-medium text-[#202321]">
                  No pending discrepancies remaining.
                </p>
                <p className="text-xs text-[#73766F]">
                  Check Resolution History to review logged decisions or click Reset Demo.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-[#DFDED7]">
                {pendingExceptions.map((exc) => {
                  const isSelected = selectedDiscrepancy?.groupId === exc.groupId
                  return (
                    <button
                      key={exc.groupId}
                      type="button"
                      onClick={() => {
                        setSelectedDiscrepancyId(exc.groupId)
                        setFeedback(null)
                      }}
                      className={`w-full text-left p-4 cursor-pointer transition-colors space-y-1.5 ${
                        isSelected ? 'bg-[#DCE5FF]/45' : 'hover:bg-[#FAF8F3]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono font-medium text-[#202321]">
                          {exc.groupId} · {exc.reference}
                        </span>
                        <StatusBadge
                          status={exc.status === 'Pending' ? exc.issueType : exc.status}
                        />
                      </div>
                      <p className="text-xs text-[#555851] leading-relaxed">
                        {exc.summary}
                      </p>
                    </button>
                  )
                })}
              </div>
            )}
          </div>

          {/* Investigation Panel */}
          <div className="xl:col-span-7 bg-white border border-[#DFDED7] rounded-md p-5 space-y-5">
            {!selectedDiscrepancy || selectedDiscrepancy.status === 'Resolved' ? (
              <div className="py-10 text-center text-xs text-[#73766F]">
                {pendingExceptions.length === 0
                  ? 'All discrepancies are resolved.'
                  : 'Select a pending discrepancy on the left to compare source records.'}
              </div>
            ) : (
              <>
                <div className="border-b border-[#DFDED7] pb-4 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono text-[#73766F]">
                      INVESTIGATION — {selectedDiscrepancy.groupId} (
                      {selectedDiscrepancy.reference})
                    </span>
                    <StatusBadge status={selectedDiscrepancy.issueType} />
                  </div>
                  <p className="text-sm font-medium text-[#202321]">
                    {selectedDiscrepancy.summary}
                  </p>
                </div>

                {/* Side-by-side comparison across 3 sources */}
                <div className="space-y-2.5">
                  <div className="text-[11px] font-mono uppercase tracking-wider text-[#73766F]">
                    Related Source Records Comparison
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {SOURCES.map((sourceName) => {
                      const matches = relatedRecords.filter(
                        (r) => r.source === sourceName
                      )
                      return (
                        <div
                          key={sourceName}
                          className="border border-[#DFDED7] rounded p-3 bg-[#FAF8F3]/70 space-y-2"
                        >
                          <div className="text-[11px] font-semibold text-[#202321] border-b border-[#DFDED7] pb-1.5">
                            {sourceName}
                          </div>
                          {matches.length === 0 ? (
                            <div className="p-2.5 rounded bg-[#FAEAEA] border border-[#E8C1BD] text-[11px] text-[#9E2D24]">
                              No matching record found in this source.
                            </div>
                          ) : (
                            matches.map((rec) => (
                              <div
                                key={rec.id}
                                className="p-2 bg-white border border-[#DFDED7] rounded text-xs space-y-1"
                              >
                                <div className="font-mono text-[10px] text-[#73766F]">
                                  {rec.id} · {rec.date}
                                </div>
                                <div className="text-[#202321] leading-snug">
                                  {rec.description}
                                </div>
                                <div className="font-mono font-semibold text-[#202321]">
                                  ${rec.amount.toFixed(2)}
                                </div>
                              </div>
                            ))
                          )}
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* Resolution Controls */}
                <div className="pt-3 border-t border-[#DFDED7] space-y-3">
                  <div>
                    <label
                      htmlFor="recon-resolution-reason"
                      className="block text-xs font-medium text-[#202321] mb-1"
                    >
                      Resolution / Investigation Reason
                    </label>
                    <textarea
                      id="recon-resolution-reason"
                      rows={3}
                      value={resolutionReason}
                      onChange={(e) => setResolutionReason(e.target.value)}
                      placeholder="e.g. Confirmed $50.00 gateway processing fee deducted prior to settlement..."
                      className="w-full px-3 py-2 text-xs border border-[#DFDED7] rounded"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => handleResolveOrFlag('Resolved')}
                    >
                      Mark Discrepancy Resolved
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleResolveOrFlag('Flagged for Review')}
                    >
                      Flag for Further Review
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* RESOLUTION HISTORY */}
      {activeView === 'history' && (
        <div className="bg-white border border-[#DFDED7] rounded-md p-6 space-y-4">
          <div>
            <h2 className="text-lg font-semibold text-[#202321]">
              Resolution &amp; Investigation Log ({history.length})
            </h2>
            <p className="text-xs text-[#73766F] mt-1">
              Every recorded resolution and review flag during this session is tracked
              here.
            </p>
          </div>

          {history.length === 0 ? (
            <div className="p-8 text-center border border-[#DFDED7] rounded bg-[#FAF8F3] text-xs text-[#73766F]">
              No resolution actions recorded yet. Open the Exceptions tab to investigate
              and resolve a discrepancy.
            </div>
          ) : (
            <div className="space-y-2.5">
              {history.map((item) => (
                <div
                  key={item.id}
                  className="p-4 border border-[#DFDED7] rounded bg-[#FAF8F3]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-[#73766F]">
                        {item.groupId} · {item.reference}
                      </span>
                      <StatusBadge status={item.action} />
                    </div>
                    <p className="text-xs text-[#202321]">{item.reason}</p>
                  </div>
                  <span className="text-xs font-mono text-[#73766F] shrink-0">
                    Logged at {item.timestamp}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </DemoShell>
  )
}
