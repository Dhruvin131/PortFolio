import {
  AlertTriangle,
  BarChart2,
  ClipboardCheck,
  Gavel,
  LayoutDashboard,
  Search,
  Tags,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button } from '../../components/Buttons'
import { type DemoNavItem, DemoShell } from '../../components/DemoShell'
import { StatusBadge } from '../../components/StatusBadge'
import {
  createInitialQaSubmissions,
  ERROR_CATEGORIES,
  QA_DEPARTMENTS,
  QA_MANAGERS,
  type QaSubmission,
  type QualityResult,
} from '../../data/qualityData'
import { useLocalStorageState } from '../../hooks/useLocalStorageState'

type QaView = 'overview' | 'submissions' | 'disputes' | 'categories'

export function QualityDemoPage() {
  const [submissions, setSubmissions, resetSubmissions] = useLocalStorageState<
    QaSubmission[]
  >('ea_demo_quality_v1', createInitialQaSubmissions())

  const [activeView, setActiveView] = useState<QaView>('submissions')
  const [deptFilter, setDeptFilter] = useState<string>('All')
  const [qaStatusFilter, setQaStatusFilter] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedId, setSelectedId] = useState<string>('QA-701')

  // Action form state
  const [selectedErrorCat, setSelectedErrorCat] = useState<string>(ERROR_CATEGORIES[0])
  const [errorNote, setErrorNote] = useState('')
  const [disputeReason, setDisputeReason] = useState('')
  const [managerChoice, setManagerChoice] = useState<string>(QA_MANAGERS[0])
  const [resolutionNoteInput, setResolutionNoteInput] = useState('')
  const [resolutionOutcome, setResolutionOutcome] = useState<
    'Pass (Overturned)' | 'Fail (Upheld)'
  >('Pass (Overturned)')
  const [feedback, setFeedback] = useState<{
    type: 'success' | 'error'
    message: string
  } | null>(null)

  const selected = useMemo(
    () => submissions.find((s) => s.id === selectedId) ?? submissions[0],
    [submissions, selectedId]
  )

  const filteredSubmissions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return submissions.filter((s) => {
      if (deptFilter !== 'All' && s.department !== deptFilter) return false
      if (qaStatusFilter !== 'All' && s.qaStatus !== qaStatusFilter) return false
      if (
        q &&
        !s.id.toLowerCase().includes(q) &&
        !s.agent.toLowerCase().includes(q) &&
        !s.lob.toLowerCase().includes(q)
      ) {
        return false
      }
      return true
    })
  }, [submissions, deptFilter, qaStatusFilter, searchQuery])

  const disputedSubmissions = useMemo(
    () => submissions.filter((s) => s.disputeStatus !== 'None'),
    [submissions]
  )

  const activeDisputesCount = useMemo(
    () =>
      submissions.filter(
        (s) =>
          s.disputeStatus === 'Disputed' ||
          s.disputeStatus === 'Manager Review' ||
          s.disputeStatus === 'Reopened'
      ).length,
    [submissions]
  )

  const summary = useMemo(() => {
    const total = submissions.length
    const pendingQa = submissions.filter((s) => s.qaStatus === 'Pending QA').length
    const approved = submissions.filter(
      (s) => s.qualityResult === 'Pass' || s.qualityResult === 'Overturned Pass'
    ).length
    const errorsFound = submissions.filter((s) => s.qaStatus === 'Error Found').length
    return { total, pendingQa, approved, errorsFound, activeDisputes: activeDisputesCount }
  }, [submissions, activeDisputesCount])

  const nowTime = () =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })

  const handleApproveSubmission = (id: string) => {
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              qaStatus: 'Approved',
              qualityResult: 'Pass',
              errorCategory: '',
              history: [
                ...s.history,
                {
                  timestamp: nowTime(),
                  actor: 'QA Reviewer',
                  event: 'Marked Approved (Pass)',
                },
              ],
            }
          : s
      )
    )
    setFeedback({ type: 'success', message: `${id} marked Approved (Pass).` })
  }

  const handleFlagError = (id: string) => {
    if (!selectedErrorCat) {
      setFeedback({ type: 'error', message: 'Select an error category first.' })
      return
    }
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              qaStatus: 'Error Found',
              qualityResult: 'Fail',
              errorCategory: selectedErrorCat,
              history: [
                ...s.history,
                {
                  timestamp: nowTime(),
                  actor: 'QA Reviewer',
                  event: `Error Found — ${selectedErrorCat}`,
                  note: errorNote.trim() || undefined,
                },
              ],
            }
          : s
      )
    )
    setErrorNote('')
    setFeedback({
      type: 'success',
      message: `${id} flagged under "${selectedErrorCat}".`,
    })
  }

  const handleCreateDispute = (id: string) => {
    if (!disputeReason.trim()) {
      setFeedback({
        type: 'error',
        message: 'Enter a dispute justification before creating a dispute.',
      })
      return
    }
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              disputeStatus: 'Disputed',
              assignedManager: managerChoice,
              history: [
                ...s.history,
                {
                  timestamp: nowTime(),
                  actor: s.agent,
                  event: `Dispute Created (Assigned to ${managerChoice})`,
                  note: disputeReason.trim(),
                },
              ],
            }
          : s
      )
    )
    setDisputeReason('')
    setFeedback({
      type: 'success',
      message: `Dispute opened for ${id} and assigned to ${managerChoice}.`,
    })
  }

  const handleAssignManager = (id: string, manager: string) => {
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              assignedManager: manager,
              disputeStatus:
                s.disputeStatus === 'Disputed' ? 'Manager Review' : s.disputeStatus,
              history: [
                ...s.history,
                {
                  timestamp: nowTime(),
                  actor: 'QA Coordinator',
                  event: `Assigned dispute to ${manager} (Manager Review)`,
                },
              ],
            }
          : s
      )
    )
    setFeedback({
      type: 'success',
      message: `Dispute for ${id} assigned to ${manager}.`,
    })
  }

  const handleResolveDispute = (id: string) => {
    if (!resolutionNoteInput.trim()) {
      setFeedback({
        type: 'error',
        message: 'Please enter a manager resolution note before resolving.',
      })
      return
    }
    const nextQualityResult: QualityResult =
      resolutionOutcome === 'Pass (Overturned)' ? 'Overturned Pass' : 'Fail'

    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              disputeStatus: 'Resolved',
              qualityResult: nextQualityResult,
              qaStatus:
                nextQualityResult === 'Overturned Pass' ? 'Approved' : 'Error Found',
              resolutionNote: resolutionNoteInput.trim(),
              history: [
                ...s.history,
                {
                  timestamp: nowTime(),
                  actor: s.assignedManager || managerChoice,
                  event: `Dispute Resolved — Final Result: ${nextQualityResult}`,
                  note: resolutionNoteInput.trim(),
                },
              ],
            }
          : s
      )
    )
    setResolutionNoteInput('')
    setFeedback({
      type: 'success',
      message: `Dispute on ${id} resolved (${nextQualityResult}).`,
    })
  }

  const handleReopenDispute = (id: string) => {
    setSubmissions((prev) =>
      prev.map((s) =>
        s.id === id
          ? {
              ...s,
              disputeStatus: 'Reopened',
              history: [
                ...s.history,
                {
                  timestamp: nowTime(),
                  actor: 'Quality Lead',
                  event: 'Dispute Reopened for further review',
                },
              ],
            }
          : s
      )
    )
    setFeedback({
      type: 'success',
      message: `Dispute on ${id} reopened for further manager review.`,
    })
  }

  const handleReset = () => {
    resetSubmissions()
    setDeptFilter('All')
    setQaStatusFilter('All')
    setSearchQuery('')
    setSelectedId('QA-701')
    setFeedback(null)
    setErrorNote('')
    setDisputeReason('')
    setResolutionNoteInput('')
  }

  const navItems: DemoNavItem[] = [
    {
      id: 'overview',
      label: 'Quality Overview',
      icon: <LayoutDashboard className="w-4 h-4" />,
    },
    {
      id: 'submissions',
      label: 'Submission & QA Queue',
      icon: <ClipboardCheck className="w-4 h-4" />,
      badge: submissions.length,
    },
    {
      id: 'disputes',
      label: 'Dispute Management',
      icon: <Gavel className="w-4 h-4" />,
      badge: activeDisputesCount,
    },
    {
      id: 'categories',
      label: 'Error Categories',
      icon: <Tags className="w-4 h-4" />,
    },
  ]

  return (
    <DemoShell
      productName="Quality Assurance & Dispute Resolution Platform"
      productSubtitle="Submission QA, error tagging & manager dispute resolution"
      navItems={navItems}
      activeNav={activeView}
      onSelectNav={(id) => {
        setActiveView(id as QaView)
        setFeedback(null)
      }}
      onReset={handleReset}
      sidebarFooter={
        <div className="space-y-1">
          <div className="font-mono text-[10px] uppercase text-[#9A9D96]">
            QA Lifecycle
          </div>
          <div className="text-[11px] leading-snug">
            Submission → QA Review → Approved or Error → Dispute → Manager Review →
            Resolved / Reopened.
          </div>
        </div>
      }
    >
      {/* Dynamic Summary Figures */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
        <div className="bg-white border border-[#DFDED7] rounded p-3.5">
          <div className="text-xs text-[#73766F]">Total Submissions</div>
          <div className="text-2xl font-semibold text-[#202321] tabular-nums mt-1">
            {summary.total}
          </div>
        </div>
        <div className="bg-white border border-[#DFDED7] rounded p-3.5">
          <div className="text-xs text-[#73766F]">Pending QA</div>
          <div className="text-2xl font-semibold text-[#315BEA] tabular-nums mt-1">
            {summary.pendingQa}
          </div>
        </div>
        <div className="bg-white border border-[#DFDED7] rounded p-3.5">
          <div className="text-xs text-[#73766F]">Passed / Overturned</div>
          <div className="text-2xl font-semibold text-[#1E633E] tabular-nums mt-1">
            {summary.approved}
          </div>
        </div>
        <div className="bg-white border border-[#DFDED7] rounded p-3.5">
          <div className="text-xs text-[#73766F]">Errors Flagged</div>
          <div className="text-2xl font-semibold text-[#9E2D24] tabular-nums mt-1">
            {summary.errorsFound}
          </div>
        </div>
        <div className="bg-white border border-[#DFDED7] rounded p-3.5 col-span-2 lg:col-span-1">
          <div className="text-xs text-[#73766F]">Active Disputes</div>
          <div className="text-2xl font-semibold text-[#8F5A12] tabular-nums mt-1">
            {summary.activeDisputes}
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

      {/* QUALITY OVERVIEW */}
      {activeView === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-[#DFDED7] rounded-md p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#202321]">
                Department Quality Breakdown
              </h2>
              <BarChart2 className="w-4 h-4 text-[#73766F]" />
            </div>
            <div className="space-y-3">
              {QA_DEPARTMENTS.map((dept) => {
                const deptRows = submissions.filter((s) => s.department === dept)
                const passed = deptRows.filter(
                  (s) => s.qualityResult === 'Pass' || s.qualityResult === 'Overturned Pass'
                ).length
                const errors = deptRows.filter((s) => s.qaStatus === 'Error Found').length
                const disputes = deptRows.filter(
                  (s) => s.disputeStatus !== 'None'
                ).length
                return (
                  <div
                    key={dept}
                    className="p-4 bg-[#FAF8F3] border border-[#DFDED7] rounded space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-sm font-medium text-[#202321]">{dept}</span>
                      <span className="text-xs font-mono text-[#555851]">
                        {deptRows.length} submissions
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-4 text-xs">
                      <span className="text-[#1E633E]">Passed: {passed}</span>
                      <span className="text-[#9E2D24]">Errors: {errors}</span>
                      <span className="text-[#8F5A12]">Disputes: {disputes}</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#DFDED7] rounded-md p-5 space-y-4">
            <h2 className="text-base font-semibold text-[#202321]">
              Disputes Awaiting Manager Action
            </h2>
            {activeDisputesCount === 0 ? (
              <p className="text-xs text-[#73766F]">
                No open disputes currently awaiting manager resolution.
              </p>
            ) : (
              <div className="space-y-2.5">
                {disputedSubmissions
                  .filter((d) => d.disputeStatus !== 'Resolved')
                  .map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => {
                        setSelectedId(sub.id)
                        setActiveView('submissions')
                      }}
                      className="w-full text-left p-3 border border-[#DFDED7] rounded bg-[#FAF8F3]/70 hover:border-[#315BEA] cursor-pointer space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-mono text-[#73766F]">
                          {sub.id} · {sub.agent}
                        </span>
                        <StatusBadge status={sub.disputeStatus} />
                      </div>
                      <div className="text-xs font-medium text-[#202321]">
                        {sub.errorCategory} — {sub.department}
                      </div>
                      <div className="text-[11px] text-[#555851]">
                        Manager: {sub.assignedManager || 'Unassigned'}
                      </div>
                    </button>
                  ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUBMISSIONS & QA REVIEW */}
      {activeView === 'submissions' && (
        <div className="space-y-4">
          <div className="bg-white border border-[#DFDED7] rounded-md p-4 flex flex-wrap items-end gap-3">
            <div className="flex-1 min-w-[200px]">
              <label
                htmlFor="qa-search"
                className="block text-[11px] font-medium text-[#555851] mb-1"
              >
                Search agent, submission ID or LOB
              </label>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#73766F] absolute left-2.5 top-2.5" />
                <input
                  id="qa-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g. QA-702 or Alicia"
                  className="w-full pl-8 pr-3 py-1.5 text-xs border border-[#DFDED7] rounded"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="qa-dept-filter"
                className="block text-[11px] font-medium text-[#555851] mb-1"
              >
                Department
              </label>
              <select
                id="qa-dept-filter"
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
                className="px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded bg-white"
              >
                <option value="All">All Departments</option>
                {QA_DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="qa-status-filter"
                className="block text-[11px] font-medium text-[#555851] mb-1"
              >
                QA Status
              </label>
              <select
                id="qa-status-filter"
                value={qaStatusFilter}
                onChange={(e) => setQaStatusFilter(e.target.value)}
                className="px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded bg-white"
              >
                <option value="All">All QA Statuses</option>
                <option value="Pending QA">Pending QA</option>
                <option value="Approved">Approved</option>
                <option value="Error Found">Error Found</option>
              </select>
            </div>

            {(deptFilter !== 'All' || qaStatusFilter !== 'All' || searchQuery) && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setDeptFilter('All')
                  setQaStatusFilter('All')
                  setSearchQuery('')
                }}
              >
                Clear
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            {/* Queue Table */}
            <div className="xl:col-span-6 bg-white border border-[#DFDED7] rounded-md overflow-hidden">
              {filteredSubmissions.length === 0 ? (
                <div className="p-8 text-center text-xs text-[#73766F]">
                  No submissions match the selected filters.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-[#DFDED7] bg-[#FAF8F3] text-[10px] font-mono uppercase text-[#73766F]">
                        <th className="py-2.5 px-3">ID</th>
                        <th className="py-2.5 px-3">Agent / LOB</th>
                        <th className="py-2.5 px-3">QA Status</th>
                        <th className="py-2.5 px-3">Dispute</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DFDED7]">
                      {filteredSubmissions.map((sub) => {
                        const isSelected = sub.id === selected.id
                        return (
                          <tr
                            key={sub.id}
                            onClick={() => {
                              setSelectedId(sub.id)
                              setFeedback(null)
                            }}
                            className={`cursor-pointer transition-colors ${
                              isSelected ? 'bg-[#DCE5FF]/45' : 'hover:bg-[#FAF8F3]'
                            }`}
                          >
                            <td className="py-2.5 px-3 font-mono text-[#555851] whitespace-nowrap">
                              {sub.id}
                              <div className="text-[10px] text-[#73766F]">
                                {sub.submissionDate}
                              </div>
                            </td>
                            <td className="py-2.5 px-3">
                              <div className="font-medium text-[#202321]">
                                {sub.agent}
                              </div>
                              <div className="text-[11px] text-[#73766F]">
                                {sub.department} · {sub.lob}
                              </div>
                            </td>
                            <td className="py-2.5 px-3">
                              <StatusBadge status={sub.qaStatus} />
                              {sub.errorCategory && (
                                <div className="text-[10px] text-[#9E2D24] mt-0.5">
                                  {sub.errorCategory}
                                </div>
                              )}
                            </td>
                            <td className="py-2.5 px-3">
                              {sub.disputeStatus === 'None' ? (
                                <span className="text-[#73766F]">—</span>
                              ) : (
                                <StatusBadge status={sub.disputeStatus} />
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

            {/* Submission Review & Dispute Detail Panel */}
            <div className="xl:col-span-6 bg-white border border-[#DFDED7] rounded-md p-5 space-y-5">
              <div className="border-b border-[#DFDED7] pb-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-mono text-[#73766F]">
                    {selected.id} · {selected.submissionDate}
                  </span>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={selected.qaStatus} />
                    {selected.disputeStatus !== 'None' && (
                      <StatusBadge status={selected.disputeStatus} />
                    )}
                  </div>
                </div>
                <h2 className="text-base font-semibold text-[#202321]">
                  {selected.agent} — {selected.department} ({selected.lob})
                </h2>
                <div className="text-xs text-[#555851]">
                  <strong>Final Quality Result:</strong> {selected.qualityResult}
                  {selected.errorCategory && (
                    <span>
                      {' '}
                      · <strong>Error Category:</strong> {selected.errorCategory}
                    </span>
                  )}
                </div>
              </div>

              {/* Sample Form Response */}
              <div className="space-y-2">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#73766F]">
                  Agent Form Response (Synthetic)
                </div>
                <div className="bg-[#FAF8F3] border border-[#DFDED7] rounded p-3 space-y-2 text-xs">
                  {selected.formResponse.map((field) => (
                    <div
                      key={field.question}
                      className="flex justify-between gap-4 border-b border-dashed border-[#DFDED7] pb-1.5 last:border-b-0 last:pb-0"
                    >
                      <span className="text-[#555851]">{field.question}</span>
                      <span className="font-mono text-[#202321] text-right">
                        {field.answer}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Stage 1: QA Review Actions */}
              <div className="p-4 border border-[#DFDED7] rounded space-y-3 bg-[#FAF8F3]/50">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#73766F]">
                  QA Review Decision
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label
                      htmlFor="qa-error-cat"
                      className="block text-[11px] text-[#555851] mb-1"
                    >
                      Error Category (if flagging)
                    </label>
                    <select
                      id="qa-error-cat"
                      value={selectedErrorCat}
                      onChange={(e) => setSelectedErrorCat(e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded bg-white"
                    >
                      {ERROR_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="qa-error-note"
                      className="block text-[11px] text-[#555851] mb-1"
                    >
                      QA Reviewer Note
                    </label>
                    <input
                      id="qa-error-note"
                      type="text"
                      value={errorNote}
                      onChange={(e) => setErrorNote(e.target.value)}
                      placeholder="Optional QA finding note..."
                      className="w-full px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded bg-white"
                    />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => handleApproveSubmission(selected.id)}
                  >
                    Mark Approved (Pass)
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => handleFlagError(selected.id)}
                  >
                    Flag Error
                  </Button>
                </div>
              </div>

              {/* Stage 2: Create Dispute (if Error Found and no dispute yet) */}
              {selected.qaStatus === 'Error Found' &&
                selected.disputeStatus === 'None' && (
                  <div className="p-4 border border-[#E7CFA8] bg-[#F9EFE0]/60 rounded space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#8F5A12]">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Create Dispute &amp; Escalate to Manager</span>
                    </div>
                    <div>
                      <label
                        htmlFor="qa-dispute-mgr"
                        className="block text-[11px] text-[#555851] mb-1"
                      >
                        Assign Dispute Manager
                      </label>
                      <select
                        id="qa-dispute-mgr"
                        value={managerChoice}
                        onChange={(e) => setManagerChoice(e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded bg-white"
                      >
                        {QA_MANAGERS.map((mgr) => (
                          <option key={mgr} value={mgr}>
                            {mgr}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="qa-dispute-reason"
                        className="block text-[11px] text-[#555851] mb-1"
                      >
                        Dispute Reason
                      </label>
                      <input
                        id="qa-dispute-reason"
                        type="text"
                        value={disputeReason}
                        onChange={(e) => setDisputeReason(e.target.value)}
                        placeholder="Why is the agent disputing this QA finding?"
                        className="w-full px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded bg-white"
                      />
                    </div>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => handleCreateDispute(selected.id)}
                    >
                      Create Dispute
                    </Button>
                  </div>
                )}

              {/* Stage 3: Manager Resolution / Reopen */}
              {selected.disputeStatus !== 'None' && (
                <div className="p-4 border border-[#DFDED7] rounded space-y-3 bg-white">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#73766F]">
                      Dispute &amp; Manager Resolution
                    </span>
                    <StatusBadge status={selected.disputeStatus} />
                  </div>

                  <div>
                    <label
                      htmlFor="qa-assign-mgr"
                      className="block text-[11px] text-[#555851] mb-1"
                    >
                      Assigned Manager
                    </label>
                    <select
                      id="qa-assign-mgr"
                      value={selected.assignedManager || QA_MANAGERS[0]}
                      onChange={(e) =>
                        handleAssignManager(selected.id, e.target.value)
                      }
                      className="w-full px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded bg-white"
                    >
                      {QA_MANAGERS.map((mgr) => (
                        <option key={mgr} value={mgr}>
                          {mgr}
                        </option>
                      ))}
                    </select>
                  </div>

                  {selected.disputeStatus === 'Resolved' ? (
                    <div className="space-y-3">
                      <div className="p-3 bg-[#E5F1EA] border border-[#BBDAC7] rounded text-xs text-[#1E633E]">
                        <strong>Manager Resolution Note:</strong>{' '}
                        {selected.resolutionNote}
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleReopenDispute(selected.id)}
                      >
                        Reopen Resolved Dispute
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      <div>
                        <label
                          htmlFor="qa-res-outcome"
                          className="block text-[11px] text-[#555851] mb-1"
                        >
                          Resolution Decision
                        </label>
                        <select
                          id="qa-res-outcome"
                          value={resolutionOutcome}
                          onChange={(e) =>
                            setResolutionOutcome(
                              e.target.value as
                                | 'Pass (Overturned)'
                                | 'Fail (Upheld)'
                            )
                          }
                          className="w-full px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded bg-white"
                        >
                          <option value="Pass (Overturned)">
                            Overturn Error → Pass (Overturned Pass)
                          </option>
                          <option value="Fail (Upheld)">
                            Uphold QA Finding → Final Fail
                          </option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="qa-res-note"
                          className="block text-[11px] text-[#555851] mb-1"
                        >
                          Manager Resolution Note
                        </label>
                        <textarea
                          id="qa-res-note"
                          rows={2}
                          value={resolutionNoteInput}
                          onChange={(e) => setResolutionNoteInput(e.target.value)}
                          placeholder="Record manager review reasoning..."
                          className="w-full px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded"
                        />
                      </div>
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => handleResolveDispute(selected.id)}
                      >
                        Resolve Dispute
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {/* Status History */}
              <div className="pt-2 border-t border-[#DFDED7]">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#73766F] mb-2">
                  Status &amp; Audit History
                </div>
                <ul className="space-y-2 text-xs max-h-48 overflow-y-auto">
                  {selected.history.map((h, idx) => (
                    <li
                      key={`${h.timestamp}-${idx}`}
                      className="pl-2.5 border-l-2 border-[#DFDED7]"
                    >
                      <div className="font-medium text-[#202321]">{h.event}</div>
                      <div className="text-[11px] text-[#73766F]">
                        {h.actor} · {h.timestamp}
                      </div>
                      {h.note && (
                        <div className="text-[11px] text-[#555851] mt-0.5">
                          {h.note}
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DISPUTE MANAGEMENT VIEW */}
      {activeView === 'disputes' && (
        <div className="bg-white border border-[#DFDED7] rounded-md p-6 space-y-4">
          <h2 className="text-lg font-semibold text-[#202321]">
            Dispute Management Queue ({disputedSubmissions.length})
          </h2>
          {disputedSubmissions.length === 0 ? (
            <p className="text-xs text-[#73766F]">
              No disputes created yet. Flag an error and raise a dispute from the
              Submission &amp; QA Queue.
            </p>
          ) : (
            <div className="space-y-3">
              {disputedSubmissions.map((sub) => (
                <div
                  key={sub.id}
                  className="p-4 border border-[#DFDED7] rounded flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono text-[#73766F]">{sub.id}</span>
                      <StatusBadge status={sub.disputeStatus} />
                      <span className="text-xs text-[#9E2D24] font-medium">
                        {sub.errorCategory}
                      </span>
                    </div>
                    <div className="text-sm font-medium text-[#202321]">
                      {sub.agent} — {sub.department} ({sub.lob})
                    </div>
                    <div className="text-xs text-[#555851]">
                      Assigned Manager: {sub.assignedManager || 'Unassigned'} · Result:{' '}
                      {sub.qualityResult}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {sub.disputeStatus === 'Resolved' && (
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleReopenDispute(sub.id)}
                      >
                        Reopen
                      </Button>
                    )}
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => {
                        setSelectedId(sub.id)
                        setActiveView('submissions')
                      }}
                    >
                      Open Dispute Case
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ERROR CATEGORIES VIEW */}
      {activeView === 'categories' && (
        <div className="bg-white border border-[#DFDED7] rounded-md p-6 space-y-4">
          <h2 className="text-lg font-semibold text-[#202321]">
            Error Category Distribution
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ERROR_CATEGORIES.map((cat) => {
              const count = submissions.filter((s) => s.errorCategory === cat).length
              return (
                <div
                  key={cat}
                  className="p-4 border border-[#DFDED7] rounded bg-[#FAF8F3]/60 space-y-2"
                >
                  <div className="text-sm font-semibold text-[#202321]">{cat}</div>
                  <div className="text-2xl font-mono font-semibold text-[#315BEA] tabular-nums">
                    {count}
                  </div>
                  <div className="text-xs text-[#73766F]">
                    Flagged synthetic submissions in this category
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </DemoShell>
  )
}
