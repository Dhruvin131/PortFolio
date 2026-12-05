import {
  AlertCircle,
  CheckCircle2,
  FileCheck2,
  FileText,
  Inbox,
  ListChecks,
  ShieldAlert,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button } from '../../components/Buttons'
import { type DemoNavItem, DemoShell } from '../../components/DemoShell'
import { StatusBadge } from '../../components/StatusBadge'
import {
  createInitialDocuments,
  type DocumentReviewStatus,
  type ExtractedFields,
  type SyntheticDocumentRecord,
  validateDocumentFields,
} from '../../data/documentsData'
import { useLocalStorageState } from '../../hooks/useLocalStorageState'

type DocView = 'workspace' | 'review-queue' | 'exceptions'

const REVIEW_STATUSES: DocumentReviewStatus[] = [
  'Needs Review',
  'Reviewed',
  'Needs Correction',
  'Approved',
  'Rejected',
]

export function DocumentDemoPage() {
  const [documents, setDocuments, resetDocuments] = useLocalStorageState<
    SyntheticDocumentRecord[]
  >('ea_demo_documents_v1', createInitialDocuments())

  const [activeView, setActiveView] = useState<DocView>('workspace')
  const [selectedDocId, setSelectedDocId] = useState<string>('DOC-401')
  const [statusFilter, setStatusFilter] = useState<string>('All')
  const [actionFeedback, setActionFeedback] = useState<{
    type: 'success' | 'error'
    message: string
  } | null>(null)
  const [decisionNote, setDecisionNote] = useState('')
  const [validatedDocIds, setValidatedDocIds] = useState<Record<string, boolean>>({})

  const selectedDoc = useMemo(
    () => documents.find((d) => d.id === selectedDocId) ?? documents[0],
    [documents, selectedDocId]
  )

  const liveValidationIssues = useMemo(
    () => validateDocumentFields(selectedDoc.type, selectedDoc.extracted),
    [selectedDoc]
  )

  const docsWithIssues = useMemo(
    () =>
      documents.map((doc) => ({
        doc,
        issues: validateDocumentFields(doc.type, doc.extracted),
      })),
    [documents]
  )

  const filteredDocuments = useMemo(() => {
    return docsWithIssues.filter(({ doc }) =>
      statusFilter === 'All' ? true : doc.reviewStatus === statusFilter
    )
  }, [docsWithIssues, statusFilter])

  const exceptionList = useMemo(
    () =>
      docsWithIssues.filter(
        ({ doc, issues }) =>
          issues.length > 0 ||
          doc.reviewStatus === 'Needs Correction' ||
          doc.reviewStatus === 'Rejected'
      ),
    [docsWithIssues]
  )

  const reviewQueue = useMemo(
    () =>
      docsWithIssues.filter(
        ({ doc }) =>
          doc.reviewStatus === 'Needs Review' || doc.reviewStatus === 'Reviewed'
      ),
    [docsWithIssues]
  )

  const summary = useMemo(() => {
    return {
      total: documents.length,
      needsReview: documents.filter((d) => d.reviewStatus === 'Needs Review').length,
      exceptions: exceptionList.length,
      approved: documents.filter((d) => d.reviewStatus === 'Approved').length,
    }
  }, [documents, exceptionList])

  const handleFieldChange = (key: keyof ExtractedFields, value: string) => {
    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === selectedDoc.id
          ? { ...doc, extracted: { ...doc.extracted, [key]: value } }
          : doc
      )
    )
    setActionFeedback(null)
  }

  const handleRunValidation = () => {
    setValidatedDocIds((prev) => ({ ...prev, [selectedDoc.id]: true }))
    if (liveValidationIssues.length === 0) {
      setActionFeedback({
        type: 'success',
        message: `${selectedDoc.id} passed all local validation rules with 0 exceptions.`,
      })
    } else {
      setActionFeedback({
        type: 'error',
        message: `${selectedDoc.id} flagged ${liveValidationIssues.length} validation ${
          liveValidationIssues.length === 1 ? 'issue' : 'issues'
        }. Review the messages below before approving.`,
      })
    }
  }

  const updateReviewStatus = (
    docId: string,
    nextStatus: DocumentReviewStatus,
    requireValid = false
  ) => {
    const target = documents.find((d) => d.id === docId)
    if (!target) return
    const issues = validateDocumentFields(target.type, target.extracted)

    if (requireValid && issues.length > 0) {
      setValidatedDocIds((prev) => ({ ...prev, [docId]: true }))
      setActionFeedback({
        type: 'error',
        message: `Cannot approve ${docId} while ${issues.length} validation ${
          issues.length === 1 ? 'error remains' : 'errors remain'
        }. Correct the extracted fields or send for correction.`,
      })
      return
    }

    if (
      (nextStatus === 'Rejected' || nextStatus === 'Needs Correction') &&
      !decisionNote.trim() &&
      issues.length === 0
    ) {
      setActionFeedback({
        type: 'error',
        message:
          'Enter a reviewer note explaining why this document is rejected or sent for correction.',
      })
      return
    }

    setDocuments((prev) =>
      prev.map((doc) =>
        doc.id === docId
          ? {
              ...doc,
              reviewStatus: nextStatus,
              reviewerNote:
                decisionNote.trim() ||
                (issues.length > 0 ? issues[0].message : doc.reviewerNote),
            }
          : doc
      )
    )
    setDecisionNote('')
    setActionFeedback({
      type: 'success',
      message: `${docId} marked as "${nextStatus}".`,
    })
  }

  const handleReset = () => {
    resetDocuments()
    setSelectedDocId('DOC-401')
    setStatusFilter('All')
    setActionFeedback(null)
    setDecisionNote('')
    setValidatedDocIds({})
  }

  const navItems: DemoNavItem[] = [
    {
      id: 'workspace',
      label: 'Document Inbox',
      icon: <Inbox className="w-4 h-4" />,
      badge: documents.length,
    },
    {
      id: 'review-queue',
      label: 'Review Queue',
      icon: <ListChecks className="w-4 h-4" />,
      badge: reviewQueue.length,
    },
    {
      id: 'exceptions',
      label: 'Exception List',
      icon: <ShieldAlert className="w-4 h-4" />,
      badge: exceptionList.length,
    },
  ]

  return (
    <DemoShell
      productName="Document Intelligence & Verification Platform"
      productSubtitle="Extraction review, validation & exception handling"
      navItems={navItems}
      activeNav={activeView}
      onSelectNav={(id) => {
        setActiveView(id as DocView)
        setActionFeedback(null)
      }}
      onReset={handleReset}
      sidebarFooter={
        <div className="space-y-1">
          <div className="font-mono text-[10px] uppercase text-[#9A9D96]">
            Extraction Scope
          </div>
          <div className="text-[11px] leading-snug">
            Sample extraction results — AI integration not connected. Validation rules run
            locally in browser state.
          </div>
        </div>
      }
    >
      {/* Summary Bar */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        <div className="bg-white border border-[#DFDED7] rounded p-3.5">
          <div className="text-xs text-[#73766F]">Inbox Documents</div>
          <div className="text-2xl font-semibold text-[#202321] tabular-nums mt-1">
            {summary.total}
          </div>
        </div>
        <div className="bg-white border border-[#DFDED7] rounded p-3.5">
          <div className="text-xs text-[#73766F]">Needs Review</div>
          <div className="text-2xl font-semibold text-[#8F5A12] tabular-nums mt-1">
            {summary.needsReview}
          </div>
        </div>
        <div className="bg-white border border-[#DFDED7] rounded p-3.5">
          <div className="text-xs text-[#73766F]">Active Exceptions</div>
          <div className="text-2xl font-semibold text-[#9E2D24] tabular-nums mt-1">
            {summary.exceptions}
          </div>
        </div>
        <div className="bg-white border border-[#DFDED7] rounded p-3.5">
          <div className="text-xs text-[#73766F]">Approved</div>
          <div className="text-2xl font-semibold text-[#1E633E] tabular-nums mt-1">
            {summary.approved}
          </div>
        </div>
      </div>

      {actionFeedback && (
        <div
          role="status"
          className={`mb-5 px-4 py-3 rounded border text-xs ${
            actionFeedback.type === 'error'
              ? 'bg-[#FAEAEA] border-[#E8C1BD] text-[#9E2D24]'
              : 'bg-[#E5F1EA] border-[#BBDAC7] text-[#1E633E]'
          }`}
        >
          {actionFeedback.message}
        </div>
      )}

      {activeView === 'workspace' && (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
          {/* Document Inbox Column */}
          <div className="xl:col-span-4 bg-white border border-[#DFDED7] rounded-md overflow-hidden">
            <div className="p-3.5 bg-[#FAF8F3] border-b border-[#DFDED7] space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#202321]">
                  Document Inbox
                </span>
                <span className="text-[11px] font-mono text-[#73766F]">
                  {filteredDocuments.length} shown
                </span>
              </div>
              <div>
                <label htmlFor="doc-status-filter" className="sr-only">
                  Filter by review status
                </label>
                <select
                  id="doc-status-filter"
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded bg-white"
                >
                  <option value="All">All Review Statuses</option>
                  {REVIEW_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="divide-y divide-[#DFDED7] max-h-[620px] overflow-y-auto">
              {filteredDocuments.length === 0 ? (
                <div className="p-6 text-center text-xs text-[#73766F]">
                  No documents match the selected review status.
                </div>
              ) : (
                filteredDocuments.map(({ doc, issues }) => {
                  const isSelected = doc.id === selectedDoc.id
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => {
                        setSelectedDocId(doc.id)
                        setActionFeedback(null)
                      }}
                      className={`w-full text-left p-3.5 cursor-pointer transition-colors space-y-1.5 ${
                        isSelected ? 'bg-[#DCE5FF]/45' : 'hover:bg-[#FAF8F3]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono text-[#73766F]">
                          {doc.id} · {doc.type}
                        </span>
                        <StatusBadge status={doc.reviewStatus} />
                      </div>
                      <div className="text-xs font-medium text-[#202321] truncate">
                        {doc.fileName}
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[#73766F]">{doc.receivedAt}</span>
                        {issues.length > 0 ? (
                          <span className="text-[#9E2D24] font-medium">
                            {issues.length}{' '}
                            {issues.length === 1 ? 'validation flag' : 'validation flags'}
                          </span>
                        ) : (
                          <span className="text-[#1E633E]">Rules clean</span>
                        )}
                      </div>
                    </button>
                  )
                })
              )}
            </div>
          </div>

          {/* Document Preview + Extracted Data Verification */}
          <div className="xl:col-span-8 space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Synthetic Document Preview */}
              <div className="bg-white border border-[#DFDED7] rounded-md overflow-hidden">
                <div className="px-4 py-2.5 bg-[#FAF8F3] border-b border-[#DFDED7] flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#202321]">
                    <FileText className="w-3.5 h-3.5 text-[#315BEA]" />
                    <span>Synthetic Document Preview</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#73766F]">
                    {selectedDoc.type}
                  </span>
                </div>

                <div className="p-4 bg-[#F5F2EA]/70">
                  <div className="bg-white border border-[#DFDED7] rounded p-4 space-y-3 shadow-xs">
                    <div className="flex items-start justify-between border-b border-[#DFDED7] pb-2.5">
                      <div>
                        <div className="text-[10px] font-mono uppercase text-[#73766F]">
                          Source Document Facsimile
                        </div>
                        <div className="text-sm font-semibold text-[#202321]">
                          {selectedDoc.fileName}
                        </div>
                      </div>
                      <StatusBadge status={selectedDoc.reviewStatus} />
                    </div>

                    <dl className="space-y-2 text-xs">
                      {selectedDoc.sourceLines.map((line) => (
                        <div
                          key={line.label}
                          className="flex justify-between gap-3 py-1 border-b border-dashed border-[#EAE6DC]"
                        >
                          <dt className="text-[#73766F]">{line.label}</dt>
                          <dd className="font-mono text-[#202321] text-right">
                            {line.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>

              {/* Extracted Data Panel */}
              <div className="bg-white border border-[#DFDED7] rounded-md overflow-hidden">
                <div className="px-4 py-2.5 bg-[#FAF8F3] border-b border-[#DFDED7] flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#202321]">
                    <FileCheck2 className="w-3.5 h-3.5 text-[#315BEA]" />
                    <span>Extracted Fields</span>
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#DCE5FF] text-[#2448C7]">
                    Sample extraction results — AI integration not connected.
                  </span>
                </div>

                <div className="p-4 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="doc-field-number"
                        className="block text-[11px] font-medium text-[#555851] mb-1"
                      >
                        Document / Invoice Number
                      </label>
                      <input
                        id="doc-field-number"
                        type="text"
                        value={selectedDoc.extracted.documentNumber}
                        onChange={(e) =>
                          handleFieldChange('documentNumber', e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 text-xs font-mono border border-[#DFDED7] rounded"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="doc-field-ref"
                        className="block text-[11px] font-medium text-[#555851] mb-1"
                      >
                        Reference Code (PO / Dept)
                      </label>
                      <input
                        id="doc-field-ref"
                        type="text"
                        value={selectedDoc.extracted.referenceCode}
                        onChange={(e) =>
                          handleFieldChange('referenceCode', e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 text-xs font-mono border border-[#DFDED7] rounded"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="doc-field-party"
                      className="block text-[11px] font-medium text-[#555851] mb-1"
                    >
                      Supplier / Applicant Name
                    </label>
                    <input
                      id="doc-field-party"
                      type="text"
                      value={selectedDoc.extracted.partyName}
                      onChange={(e) => handleFieldChange('partyName', e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="doc-field-date"
                        className="block text-[11px] font-medium text-[#555851] mb-1"
                      >
                        Document Date (YYYY-MM-DD)
                      </label>
                      <input
                        id="doc-field-date"
                        type="text"
                        value={selectedDoc.extracted.documentDate}
                        onChange={(e) =>
                          handleFieldChange('documentDate', e.target.value)
                        }
                        className="w-full px-2.5 py-1.5 text-xs font-mono border border-[#DFDED7] rounded"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="doc-field-due"
                        className="block text-[11px] font-medium text-[#555851] mb-1"
                      >
                        Due / Effective Date
                      </label>
                      <input
                        id="doc-field-due"
                        type="text"
                        value={selectedDoc.extracted.dueDate}
                        onChange={(e) => handleFieldChange('dueDate', e.target.value)}
                        placeholder="Optional or YYYY-MM-DD"
                        className="w-full px-2.5 py-1.5 text-xs font-mono border border-[#DFDED7] rounded"
                      />
                    </div>
                  </div>

                  {(selectedDoc.type === 'Invoice' ||
                    selectedDoc.type === 'Purchase order') && (
                    <div className="grid grid-cols-3 gap-2.5">
                      <div>
                        <label
                          htmlFor="doc-field-sub"
                          className="block text-[11px] font-medium text-[#555851] mb-1"
                        >
                          Subtotal
                        </label>
                        <input
                          id="doc-field-sub"
                          type="text"
                          value={selectedDoc.extracted.subtotal}
                          onChange={(e) =>
                            handleFieldChange('subtotal', e.target.value)
                          }
                          className="w-full px-2 py-1.5 text-xs font-mono border border-[#DFDED7] rounded"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="doc-field-tax"
                          className="block text-[11px] font-medium text-[#555851] mb-1"
                        >
                          Tax
                        </label>
                        <input
                          id="doc-field-tax"
                          type="text"
                          value={selectedDoc.extracted.tax}
                          onChange={(e) => handleFieldChange('tax', e.target.value)}
                          className="w-full px-2 py-1.5 text-xs font-mono border border-[#DFDED7] rounded"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="doc-field-total"
                          className="block text-[11px] font-medium text-[#555851] mb-1"
                        >
                          Total Amount
                        </label>
                        <input
                          id="doc-field-total"
                          type="text"
                          value={selectedDoc.extracted.totalAmount}
                          onChange={(e) =>
                            handleFieldChange('totalAmount', e.target.value)
                          }
                          className="w-full px-2 py-1.5 text-xs font-mono border border-[#DFDED7] rounded"
                        />
                      </div>
                    </div>
                  )}

                  <div className="pt-2">
                    <Button size="sm" variant="secondary" onClick={handleRunValidation}>
                      Run Local Validation Rules
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Validation Status & Review Decision Bar */}
            <div className="bg-white border border-[#DFDED7] rounded-md p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFDED7] pb-3">
                <div className="flex items-center gap-2">
                  {liveValidationIssues.length === 0 ? (
                    <CheckCircle2 className="w-4 h-4 text-[#1E633E]" />
                  ) : (
                    <AlertCircle className="w-4 h-4 text-[#9E2D24]" />
                  )}
                  <h3 className="text-sm font-semibold text-[#202321]">
                    Validation Status ({liveValidationIssues.length}{' '}
                    {liveValidationIssues.length === 1 ? 'issue' : 'issues'})
                  </h3>
                </div>
                {validatedDocIds[selectedDoc.id] && (
                  <span className="text-[11px] font-mono text-[#73766F]">
                    Validation checked
                  </span>
                )}
              </div>

              {liveValidationIssues.length === 0 ? (
                <div className="p-3 rounded bg-[#E5F1EA] border border-[#BBDAC7] text-xs text-[#1E633E]">
                  All required reference, date, and amount consistency checks pass.
                </div>
              ) : (
                <ul className="space-y-1.5">
                  {liveValidationIssues.map((issue, idx) => (
                    <li
                      key={`${issue.field}-${idx}`}
                      className="p-2.5 rounded bg-[#FAEAEA] border border-[#E8C1BD] text-xs text-[#9E2D24]"
                    >
                      {issue.message}
                    </li>
                  ))}
                </ul>
              )}

              <div className="pt-2 border-t border-[#DFDED7] space-y-3">
                <div>
                  <label
                    htmlFor="doc-decision-note"
                    className="block text-[11px] font-medium text-[#555851] mb-1"
                  >
                    Reviewer / Correction Note
                  </label>
                  <input
                    id="doc-decision-note"
                    type="text"
                    value={decisionNote}
                    onChange={(e) => setDecisionNote(e.target.value)}
                    placeholder="Optional approval comment or required correction note..."
                    className="w-full px-3 py-1.5 text-xs border border-[#DFDED7] rounded"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateReviewStatus(selectedDoc.id, 'Reviewed')}
                  >
                    Mark as Reviewed
                  </Button>
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => updateReviewStatus(selectedDoc.id, 'Approved', true)}
                  >
                    Approve Document
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      updateReviewStatus(selectedDoc.id, 'Needs Correction')
                    }
                  >
                    Send for Correction
                  </Button>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => updateReviewStatus(selectedDoc.id, 'Rejected')}
                  >
                    Reject Document
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeView === 'review-queue' && (
        <div className="bg-white border border-[#DFDED7] rounded-md p-6 space-y-4">
          <h2 className="text-lg font-semibold text-[#202321]">
            Document Review Queue ({reviewQueue.length})
          </h2>
          {reviewQueue.length === 0 ? (
            <p className="text-xs text-[#73766F]">
              No documents currently pending review.
            </p>
          ) : (
            <div className="space-y-3">
              {reviewQueue.map(({ doc, issues }) => (
                <div
                  key={doc.id}
                  className="p-4 border border-[#DFDED7] rounded flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-[#73766F]">{doc.id}</span>
                      <StatusBadge status={doc.reviewStatus} />
                      <span className="text-xs text-[#73766F]">{doc.type}</span>
                    </div>
                    <div className="text-sm font-medium text-[#202321]">
                      {doc.fileName}
                    </div>
                    <div className="text-xs text-[#555851]">
                      {issues.length > 0
                        ? `${issues.length} validation issue(s): ${issues[0].message}`
                        : 'No validation issues detected.'}
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => {
                      setSelectedDocId(doc.id)
                      setActiveView('workspace')
                    }}
                  >
                    Open in Verification View
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeView === 'exceptions' && (
        <div className="bg-white border border-[#DFDED7] rounded-md p-6 space-y-4">
          <h2 className="text-lg font-semibold text-[#202321]">
            Validation Exceptions &amp; Corrections ({exceptionList.length})
          </h2>
          {exceptionList.length === 0 ? (
            <p className="text-xs text-[#1E633E]">
              All documents pass validation with no flagged corrections or rejections.
            </p>
          ) : (
            <div className="space-y-3">
              {exceptionList.map(({ doc, issues }) => (
                <div
                  key={doc.id}
                  className="p-4 border border-[#E8C1BD] bg-[#FAEAEA]/40 rounded flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-[#73766F]">{doc.id}</span>
                      <StatusBadge status={doc.reviewStatus} />
                    </div>
                    <div className="text-sm font-medium text-[#202321]">
                      {doc.fileName}
                    </div>
                    {issues.map((iss, idx) => (
                      <div key={idx} className="text-xs text-[#9E2D24]">
                        • {iss.message}
                      </div>
                    ))}
                    {doc.reviewerNote && (
                      <div className="text-xs text-[#555851]">
                        Note: {doc.reviewerNote}
                      </div>
                    )}
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSelectedDocId(doc.id)
                      setActiveView('workspace')
                    }}
                  >
                    Inspect &amp; Fix Fields
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </DemoShell>
  )
}
