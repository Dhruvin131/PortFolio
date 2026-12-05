import { Lock, Search, ShieldCheck, X } from 'lucide-react'
import React, { useMemo, useState } from 'react'
import {
  EXPERIENCE_QA_SETUP,
  type ExperienceTaskItem,
  INITIAL_EXPERIENCE_TASKS,
  SYNTHETIC_PROVIDERS,
} from '../data/experienceData'
import { Button } from './Buttons'
import { StatusBadge } from './StatusBadge'

/* -------------------------------------------------------------------------- */
/* EXPERIENCE 01 — PROVIDER DATA SEARCH TOOL PREVIEW                          */
/* -------------------------------------------------------------------------- */

export function ProviderSearchPreview() {
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [city, setCity] = useState('')
  const [stateFilter, setStateFilter] = useState('')
  const [address, setAddress] = useState('')
  const [appliedCriteria, setAppliedCriteria] = useState({
    firstName: '',
    lastName: '',
    city: '',
    state: '',
    address: '',
  })

  const uniqueStates = useMemo(
    () => Array.from(new Set(SYNTHETIC_PROVIDERS.map((p) => p.state))).sort(),
    []
  )

  const results = useMemo(() => {
    return SYNTHETIC_PROVIDERS.filter((record) => {
      if (
        appliedCriteria.firstName &&
        !record.firstName
          .toLowerCase()
          .includes(appliedCriteria.firstName.trim().toLowerCase())
      ) {
        return false
      }
      if (
        appliedCriteria.lastName &&
        !record.lastName
          .toLowerCase()
          .includes(appliedCriteria.lastName.trim().toLowerCase())
      ) {
        return false
      }
      if (
        appliedCriteria.city &&
        !record.city.toLowerCase().includes(appliedCriteria.city.trim().toLowerCase())
      ) {
        return false
      }
      if (appliedCriteria.state && record.state !== appliedCriteria.state) {
        return false
      }
      if (
        appliedCriteria.address &&
        !record.address
          .toLowerCase()
          .includes(appliedCriteria.address.trim().toLowerCase())
      ) {
        return false
      }
      return true
    })
  }, [appliedCriteria])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    setAppliedCriteria({
      firstName,
      lastName,
      city,
      state: stateFilter,
      address,
    })
  }

  const handleClear = () => {
    setFirstName('')
    setLastName('')
    setCity('')
    setStateFilter('')
    setAddress('')
    setAppliedCriteria({
      firstName: '',
      lastName: '',
      city: '',
      state: '',
      address: '',
    })
  }

  return (
    <div className="bg-white border border-[#DFDED7] rounded-md overflow-hidden">
      <div className="px-4 py-2.5 bg-[#202321] text-[#F5F2EA] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-medium">
          <Search className="w-3.5 h-3.5 text-[#DCE5FF]" />
          <span>CMS Provider Record Lookup — Desktop Preview</span>
        </div>
        <span className="text-[11px] font-mono text-[#B7B9B2]">
          Illustrative portfolio demonstration · Synthetic data only
        </span>
      </div>

      <form
        onSubmit={handleSearch}
        className="p-4 bg-[#FAF8F3] border-b border-[#DFDED7] space-y-3"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          <div>
            <label
              htmlFor="exp1-first"
              className="block text-[11px] font-medium text-[#555851] mb-1"
            >
              First Name
            </label>
            <input
              id="exp1-first"
              type="text"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="e.g. Elena"
              className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#DFDED7] rounded text-[#202321]"
            />
          </div>
          <div>
            <label
              htmlFor="exp1-last"
              className="block text-[11px] font-medium text-[#555851] mb-1"
            >
              Last Name
            </label>
            <input
              id="exp1-last"
              type="text"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="e.g. Morales"
              className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#DFDED7] rounded text-[#202321]"
            />
          </div>
          <div>
            <label
              htmlFor="exp1-city"
              className="block text-[11px] font-medium text-[#555851] mb-1"
            >
              City
            </label>
            <input
              id="exp1-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Columbus"
              className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#DFDED7] rounded text-[#202321]"
            />
          </div>
          <div>
            <label
              htmlFor="exp1-state"
              className="block text-[11px] font-medium text-[#555851] mb-1"
            >
              State
            </label>
            <select
              id="exp1-state"
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#DFDED7] rounded text-[#202321]"
            >
              <option value="">All states</option>
              {uniqueStates.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor="exp1-address"
              className="block text-[11px] font-medium text-[#555851] mb-1"
            >
              Address
            </label>
            <input
              id="exp1-address"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Street keyword"
              className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#DFDED7] rounded text-[#202321]"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-2">
            <Button type="submit" size="sm" variant="primary">
              <Search className="w-3.5 h-3.5" />
              Search Records
            </Button>
            <Button type="button" size="sm" variant="outline" onClick={handleClear}>
              <X className="w-3.5 h-3.5" />
              Clear Criteria
            </Button>
          </div>
          <span className="text-xs font-mono text-[#73766F] tabular-nums">
            {results.length} matching synthetic {results.length === 1 ? 'record' : 'records'}
          </span>
        </div>
      </form>

      <div className="overflow-x-auto">
        {results.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-sm font-medium text-[#202321]">
              No provider records match the entered criteria.
            </p>
            <p className="text-xs text-[#73766F] mt-1">
              Clear or broaden your search fields to view synthetic sample records.
            </p>
          </div>
        ) : (
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#DFDED7] bg-[#FAF8F3] text-[#73766F] font-mono uppercase text-[10px]">
                <th className="py-2 px-3">NPI</th>
                <th className="py-2 px-3">Provider</th>
                <th className="py-2 px-3">Specialty</th>
                <th className="py-2 px-3">Address</th>
                <th className="py-2 px-3">City / State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFDED7]">
              {results.map((rec) => (
                <tr key={rec.npi} className="hover:bg-[#FAF8F3]">
                  <td className="py-2 px-3 font-mono text-[#555851]">{rec.npi}</td>
                  <td className="py-2 px-3 font-medium text-[#202321]">
                    {rec.firstName} {rec.lastName}, {rec.credential}
                  </td>
                  <td className="py-2 px-3 text-[#555851]">{rec.specialty}</td>
                  <td className="py-2 px-3 text-[#555851]">{rec.address}</td>
                  <td className="py-2 px-3 text-[#202321]">
                    {rec.city}, {rec.state} {rec.zip}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* EXPERIENCE 02 — TASK ALLOCATION & REPORTING PREVIEW                        */
/* -------------------------------------------------------------------------- */

export function TaskAllocationPreview() {
  const [tasks, setTasks] = useState<ExperienceTaskItem[]>(INITIAL_EXPERIENCE_TASKS)
  const [statusFilter, setStatusFilter] = useState<string>('All')
  const [selectedTaskId, setSelectedTaskId] = useState<string>(INITIAL_EXPERIENCE_TASKS[0].id)
  const [activeRole, setActiveRole] = useState<'Manager' | 'Team Member'>('Manager')
  const currentUser = 'Hannah Reid'

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => (statusFilter === 'All' ? true : t.status === statusFilter))
  }, [tasks, statusFilter])

  const selectedTask = tasks.find((t) => t.id === selectedTaskId) ?? tasks[0]
  const canEditSelected =
    activeRole === 'Manager' || selectedTask.assignee === currentUser

  const handleStatusChange = (
    taskId: string,
    nextStatus: ExperienceTaskItem['status']
  ) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId ? { ...t, status: nextStatus, updatedAt: 'Just now' } : t
      )
    )
  }

  return (
    <div className="bg-white border border-[#DFDED7] rounded-md overflow-hidden">
      <div className="px-4 py-2.5 bg-[#202321] text-[#F5F2EA] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-medium">
          <ShieldCheck className="w-3.5 h-3.5 text-[#DCE5FF]" />
          <span>Task Allocation &amp; Role Permissions — Recreation Preview</span>
        </div>
        <span className="text-[11px] font-mono text-[#B7B9B2]">
          Recreation for demonstration · Not the original application
        </span>
      </div>

      {/* Toolbar: Status filter + Role simulation */}
      <div className="p-3.5 bg-[#FAF8F3] border-b border-[#DFDED7] flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-mono text-[#73766F] mr-1">Filter:</span>
          {['All', 'Assigned', 'In Progress', 'Completed'].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-2.5 py-1 text-xs rounded border cursor-pointer transition-colors ${
                statusFilter === status
                  ? 'bg-[#202321] text-white border-[#202321]'
                  : 'bg-white text-[#202321] border-[#DFDED7] hover:bg-[#F5F2EA]'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-mono text-[#73766F]">Active Role:</span>
          <div className="inline-flex rounded border border-[#DFDED7] bg-white p-0.5">
            {(['Manager', 'Team Member'] as const).map((role) => (
              <button
                key={role}
                type="button"
                onClick={() => setActiveRole(role)}
                className={`px-2.5 py-1 text-xs rounded cursor-pointer transition-colors ${
                  activeRole === role
                    ? 'bg-[#315BEA] text-white font-medium'
                    : 'text-[#555851] hover:text-[#202321]'
                }`}
              >
                {role === 'Team Member' ? 'Team Member (Hannah)' : 'Manager'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#DFDED7]">
        {/* Task table */}
        <div className="lg:col-span-7 divide-y divide-[#DFDED7]">
          {filteredTasks.length === 0 ? (
            <div className="p-6 text-xs text-[#73766F] text-center">
              No synthetic tasks match this status filter.
            </div>
          ) : (
            filteredTasks.map((task) => {
              const isSelected = task.id === selectedTask.id
              return (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => setSelectedTaskId(task.id)}
                  className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                    isSelected ? 'bg-[#DCE5FF]/40' : 'hover:bg-[#FAF8F3]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono text-[#73766F]">
                        {task.id}
                      </span>
                      <span className="text-xs font-medium text-[#202321] truncate">
                        {task.title}
                      </span>
                    </div>
                    <div className="text-[11px] text-[#73766F] mt-0.5">
                      Assigned: {task.assignee} · {task.department}
                    </div>
                  </div>
                  <StatusBadge status={task.status} />
                </button>
              )
            })
          )}
        </div>

        {/* Task Details + RBAC rule */}
        <div className="lg:col-span-5 p-4 bg-[#FAF8F3]/60 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="text-[11px] font-mono text-[#73766F]">
                {selectedTask.id} · {selectedTask.department}
              </div>
              <h4 className="text-sm font-semibold text-[#202321] mt-0.5">
                {selectedTask.title}
              </h4>
            </div>
            <StatusBadge status={selectedTask.status} />
          </div>

          <p className="text-xs text-[#555851] leading-relaxed">{selectedTask.notes}</p>

          <div className="text-xs text-[#555851] space-y-1 pt-2 border-t border-[#DFDED7]">
            <div>
              <span className="text-[#73766F]">Assignee:</span> {selectedTask.assignee}
            </div>
            <div>
              <span className="text-[#73766F]">Last updated:</span> {selectedTask.updatedAt}
            </div>
          </div>

          <div className="pt-2 border-t border-[#DFDED7]">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#73766F] mb-2">
              Role-Based Status Update
            </div>

            {canEditSelected ? (
              <div className="flex flex-wrap gap-1.5">
                {(['Assigned', 'In Progress', 'Completed'] as const).map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => handleStatusChange(selectedTask.id, status)}
                    disabled={selectedTask.status === status}
                    className={`px-2.5 py-1 text-xs rounded border cursor-pointer transition-colors disabled:opacity-45 disabled:cursor-default ${
                      selectedTask.status === status
                        ? 'bg-[#202321] text-white border-[#202321]'
                        : 'bg-white text-[#202321] border-[#DFDED7] hover:border-[#315BEA]'
                    }`}
                  >
                    Mark {status}
                  </button>
                ))}
              </div>
            ) : (
              <div className="p-2.5 rounded border border-[#E7CFA8] bg-[#F9EFE0] text-xs text-[#8F5A12] flex items-start gap-2">
                <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                <span>
                  Permission rule: Team Member ({currentUser}) can view this record but
                  cannot modify tasks assigned to {selectedTask.assignee}. Switch to Manager
                  to edit.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* EXPERIENCE 03 — WORKFLOW & QUALITY MANAGEMENT WALKTHROUGH PREVIEW          */
/* -------------------------------------------------------------------------- */

interface MiniQaSubmission {
  id: string
  department: string
  lob: string
  referenceId: string
  summary: string
  status: 'Pending QA' | 'Approved' | 'Disputed'
}

export function WorkflowQualityPreview() {
  const [department, setDepartment] = useState(EXPERIENCE_QA_SETUP[0].department)
  const currentDept =
    EXPERIENCE_QA_SETUP.find((d) => d.department === department) ?? EXPERIENCE_QA_SETUP[0]
  const [lobName, setLobName] = useState(currentDept.lobs[0].name)

  const currentLob =
    currentDept.lobs.find((l) => l.name === lobName) ?? currentDept.lobs[0]

  const [referenceInput, setReferenceInput] = useState(
    currentLob.fields[0].defaultValue
  )
  const [outcomeInput, setOutcomeInput] = useState(currentLob.fields[1].defaultValue)
  const [submissions, setSubmissions] = useState<MiniQaSubmission[]>([
    {
      id: 'SUB-501',
      department: 'Customer Support',
      lob: 'Account Verification',
      referenceId: 'CASE-4088',
      summary: 'Confirmed account holder and secondary reference',
      status: 'Pending QA',
    },
  ])

  const handleDepartmentChange = (nextDeptName: string) => {
    setDepartment(nextDeptName)
    const foundDept =
      EXPERIENCE_QA_SETUP.find((d) => d.department === nextDeptName) ??
      EXPERIENCE_QA_SETUP[0]
    const nextLob = foundDept.lobs[0]
    setLobName(nextLob.name)
    setReferenceInput(nextLob.fields[0].defaultValue)
    setOutcomeInput(nextLob.fields[1].defaultValue)
  }

  const handleLobChange = (nextLobName: string) => {
    setLobName(nextLobName)
    const foundLob =
      currentDept.lobs.find((l) => l.name === nextLobName) ?? currentDept.lobs[0]
    setReferenceInput(foundLob.fields[0].defaultValue)
    setOutcomeInput(foundLob.fields[1].defaultValue)
  }

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault()
    if (!referenceInput.trim() || !outcomeInput.trim()) return
    const nextNumber = 501 + submissions.length
    setSubmissions((prev) => [
      {
        id: `SUB-${nextNumber}`,
        department,
        lob: currentLob.name,
        referenceId: referenceInput.trim(),
        summary: outcomeInput.trim(),
        status: 'Pending QA',
      },
      ...prev,
    ])
  }

  const updateSubmissionStatus = (
    id: string,
    status: MiniQaSubmission['status']
  ) => {
    setSubmissions((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    )
  }

  return (
    <div className="bg-white border border-[#DFDED7] rounded-md overflow-hidden">
      <div className="px-4 py-2.5 bg-[#202321] text-[#F5F2EA] flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-medium">
          Department / LOB Form Submission &amp; QA Walkthrough
        </span>
        <span className="text-[11px] font-mono text-[#B7B9B2]">
          Illustrative portfolio preview · Synthetic data
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-[#DFDED7]">
        {/* Step 1: Select Dept & LOB + Form */}
        <form onSubmit={handleSubmitForm} className="lg:col-span-6 p-4 space-y-3 bg-[#FAF8F3]/60">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#73766F]">
            1. Agent Form Submission
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label
                htmlFor="exp3-dept"
                className="block text-[11px] font-medium text-[#555851] mb-1"
              >
                Department
              </label>
              <select
                id="exp3-dept"
                value={department}
                onChange={(e) => handleDepartmentChange(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#DFDED7] rounded"
              >
                {EXPERIENCE_QA_SETUP.map((d) => (
                  <option key={d.department} value={d.department}>
                    {d.department}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label
                htmlFor="exp3-lob"
                className="block text-[11px] font-medium text-[#555851] mb-1"
              >
                Line of Business (LOB)
              </label>
              <select
                id="exp3-lob"
                value={currentLob.name}
                onChange={(e) => handleLobChange(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#DFDED7] rounded"
              >
                {currentDept.lobs.map((l) => (
                  <option key={l.name} value={l.name}>
                    {l.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="p-3 bg-white border border-[#DFDED7] rounded space-y-2.5">
            <div className="text-xs font-semibold text-[#202321]">
              LOB Form: {currentLob.formTitle}
            </div>
            <div>
              <label
                htmlFor="exp3-ref"
                className="block text-[11px] text-[#555851] mb-1"
              >
                {currentLob.fields[0].label}
              </label>
              <input
                id="exp3-ref"
                type="text"
                value={referenceInput}
                onChange={(e) => setReferenceInput(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded"
                required
              />
            </div>
            <div>
              <label
                htmlFor="exp3-outcome"
                className="block text-[11px] text-[#555851] mb-1"
              >
                {currentLob.fields[1].label}
              </label>
              <input
                id="exp3-outcome"
                type="text"
                value={outcomeInput}
                onChange={(e) => setOutcomeInput(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded"
                required
              />
            </div>
            <Button type="submit" size="sm" variant="primary">
              Submit to QA Queue
            </Button>
          </div>
        </form>

        {/* Step 2: QA Queue */}
        <div className="lg:col-span-6 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#73766F]">
              2. QA Review Queue ({submissions.length})
            </span>
          </div>

          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {submissions.map((sub) => (
              <div
                key={sub.id}
                className="p-3 border border-[#DFDED7] rounded bg-white space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-mono text-[#73766F]">
                      {sub.id} · {sub.referenceId}
                    </div>
                    <div className="text-xs font-medium text-[#202321]">
                      {sub.department} / {sub.lob}
                    </div>
                  </div>
                  <StatusBadge status={sub.status} />
                </div>
                <p className="text-xs text-[#555851]">{sub.summary}</p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => updateSubmissionStatus(sub.id, 'Approved')}
                    className="px-2.5 py-1 text-[11px] font-medium rounded bg-[#1E633E] text-white hover:opacity-90 cursor-pointer"
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => updateSubmissionStatus(sub.id, 'Disputed')}
                    className="px-2.5 py-1 text-[11px] font-medium rounded border border-[#DFDED7] bg-white text-[#9E2D24] hover:border-[#9E2D24] cursor-pointer"
                  >
                    Create Dispute
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
