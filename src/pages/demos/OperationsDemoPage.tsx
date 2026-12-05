import {
  AlertTriangle,
  BarChart3,
  CheckCircle2,
  ClipboardList,
  LayoutDashboard,
  Plus,
  Search,
  Settings,
  Users,
  X,
} from 'lucide-react'
import React, { useMemo, useState } from 'react'
import { Button } from '../../components/Buttons'
import { type DemoNavItem, DemoShell } from '../../components/DemoShell'
import { StatusBadge } from '../../components/StatusBadge'
import {
  ALL_OPERATION_STATUSES,
  ALLOWED_TRANSITIONS,
  createInitialOperationsTasks,
  DEPARTMENTS,
  type DepartmentName,
  getRelativeIsoDate,
  isTaskOverdue,
  type OperationPriority,
  type OperationStatus,
  type OperationTask,
  SYNTHETIC_EMPLOYEES,
} from '../../data/operationsData'
import { useLocalStorageState } from '../../hooks/useLocalStorageState'

type OpsView = 'overview' | 'tasks' | 'teams' | 'approvals' | 'reports' | 'settings'

export function OperationsDemoPage() {
  const [tasks, setTasks, resetTasks] = useLocalStorageState<OperationTask[]>(
    'ea_demo_operations_v1',
    createInitialOperationsTasks()
  )
  const [activeView, setActiveView] = useState<OpsView>('overview')
  const [departmentFilter, setDepartmentFilter] = useState<string>('All')
  const [statusFilter, setStatusFilter] = useState<string>('All')
  const [overdueOnly, setOverdueOnly] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>('OP-101')
  const [createModalOpen, setCreateModalOpen] = useState(false)
  const [transitionFeedback, setTransitionFeedback] = useState<{
    type: 'error' | 'success'
    message: string
  } | null>(null)
  const [reworkNoteInput, setReworkNoteInput] = useState('')

  // Settings (demonstration only)
  const [strictReviewMode, setStrictReviewMode] = useState(true)
  const [highlightOverdue, setHighlightOverdue] = useState(true)

  // New Task Form State
  const [newTitle, setNewTitle] = useState('')
  const [newDept, setNewDept] = useState<DepartmentName>('Client Operations')
  const [newAssignee, setNewAssignee] = useState(SYNTHETIC_EMPLOYEES[2].name)
  const [newPriority, setNewPriority] = useState<OperationPriority>('Medium')
  const [newDueDate, setNewDueDate] = useState(getRelativeIsoDate(3))
  const [newDescription, setNewDescription] = useState('')
  const [newTaskError, setNewTaskError] = useState<string | null>(null)

  const summary = useMemo(() => {
    const total = tasks.length
    const overdue = tasks.filter(isTaskOverdue).length
    const pendingReview = tasks.filter(
      (t) => t.status === 'Submitted' || t.status === 'Under Review'
    ).length
    const rework = tasks.filter((t) => t.status === 'Rework Required').length
    const completed = tasks.filter(
      (t) => t.status === 'Completed' || t.status === 'Approved'
    ).length
    return { total, overdue, pendingReview, rework, completed }
  }, [tasks])

  const filteredTasks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return tasks.filter((task) => {
      if (departmentFilter !== 'All' && task.department !== departmentFilter) {
        return false
      }
      if (statusFilter !== 'All' && task.status !== statusFilter) {
        return false
      }
      if (overdueOnly && !isTaskOverdue(task)) {
        return false
      }
      if (
        q &&
        !task.id.toLowerCase().includes(q) &&
        !task.title.toLowerCase().includes(q) &&
        !task.assignee.toLowerCase().includes(q)
      ) {
        return false
      }
      return true
    })
  }, [tasks, departmentFilter, statusFilter, overdueOnly, searchQuery])

  const selectedTask = useMemo(
    () => tasks.find((t) => t.id === selectedTaskId) ?? null,
    [tasks, selectedTaskId]
  )

  const approvalQueue = useMemo(
    () => tasks.filter((t) => t.status === 'Submitted' || t.status === 'Under Review'),
    [tasks]
  )

  const handleResetAll = () => {
    resetTasks()
    setDepartmentFilter('All')
    setStatusFilter('All')
    setOverdueOnly(false)
    setSearchQuery('')
    setSelectedTaskId('OP-101')
    setTransitionFeedback(null)
    setReworkNoteInput('')
  }

  const attemptStatusTransition = (
    taskId: string,
    targetStatus: OperationStatus,
    note?: string
  ) => {
    const targetTask = tasks.find((t) => t.id === taskId)
    if (!targetTask) return

    if (targetTask.status === targetStatus) {
      setTransitionFeedback({
        type: 'error',
        message: `${taskId} is already in "${targetStatus}" status.`,
      })
      return
    }

    const allowed = ALLOWED_TRANSITIONS[targetTask.status]
    if (!allowed.includes(targetStatus)) {
      const nextHint =
        allowed.length > 0
          ? `Allowed next ${allowed.length === 1 ? 'stage' : 'stages'}: ${allowed.join(' or ')}.`
          : 'This task has reached its final Completed state.'
      setTransitionFeedback({
        type: 'error',
        message: `Invalid workflow transition: "${targetTask.status}" cannot jump directly to "${targetStatus}". ${nextHint}`,
      })
      return
    }

    if (targetStatus === 'Rework Required' && !note?.trim()) {
      setTransitionFeedback({
        type: 'error',
        message: 'Please provide a rework reason before rejecting this task.',
      })
      return
    }

    const nowTime = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    })

    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== taskId) return task
        return {
          ...task,
          status: targetStatus,
          reworkReason:
            targetStatus === 'Rework Required'
              ? note?.trim()
              : targetStatus === 'Approved' || targetStatus === 'Completed'
                ? undefined
                : task.reworkReason,
          history: [
            ...task.history,
            {
              timestamp: nowTime,
              actor:
                targetStatus === 'Under Review' ||
                targetStatus === 'Approved' ||
                targetStatus === 'Rework Required'
                  ? 'Operations Reviewer'
                  : task.assignee,
              action: `Moved to ${targetStatus}`,
              note: note?.trim() || undefined,
            },
          ],
        }
      })
    )

    setReworkNoteInput('')
    setTransitionFeedback({
      type: 'success',
      message: `${taskId} updated to "${targetStatus}".`,
    })
  }

  const reassignTask = (taskId: string, nextAssignee: string) => {
    const nowTime = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    })
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId
          ? {
              ...task,
              assignee: nextAssignee,
              history: [
                ...task.history,
                {
                  timestamp: nowTime,
                  actor: 'Operations Manager',
                  action: `Reassigned to ${nextAssignee}`,
                },
              ],
            }
          : task
      )
    )
    setTransitionFeedback({
      type: 'success',
      message: `${taskId} reassigned to ${nextAssignee}.`,
    })
  }

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim()) {
      setNewTaskError('Task title is required.')
      return
    }
    if (!newDueDate) {
      setNewTaskError('Due date is required.')
      return
    }
    const maxNum = tasks.reduce((max, t) => {
      const n = Number.parseInt(t.id.replace('OP-', ''), 10)
      return Number.isNaN(n) ? max : Math.max(max, n)
    }, 100)
    const nextId = `OP-${maxNum + 1}`
    const created: OperationTask = {
      id: nextId,
      title: newTitle.trim(),
      department: newDept,
      assignee: newAssignee,
      priority: newPriority,
      dueDate: newDueDate,
      status: 'Not Started',
      description:
        newDescription.trim() ||
        'Created during interactive operations demonstration.',
      history: [
        {
          timestamp: 'Just now',
          actor: 'Operations Manager',
          action: `Created task and assigned to ${newAssignee}`,
        },
      ],
    }

    setTasks((prev) => [created, ...prev])
    setSelectedTaskId(nextId)
    setActiveView('tasks')
    setCreateModalOpen(false)
    setNewTitle('')
    setNewDescription('')
    setNewTaskError(null)
    setTransitionFeedback({
      type: 'success',
      message: `Created ${nextId} ("${created.title}").`,
    })
  }

  const navItems: DemoNavItem[] = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    {
      id: 'tasks',
      label: 'Tasks',
      icon: <ClipboardList className="w-4 h-4" />,
      badge: tasks.length,
    },
    { id: 'teams', label: 'Teams', icon: <Users className="w-4 h-4" /> },
    {
      id: 'approvals',
      label: 'Approvals',
      icon: <CheckCircle2 className="w-4 h-4" />,
      badge: summary.pendingReview,
    },
    { id: 'reports', label: 'Reports', icon: <BarChart3 className="w-4 h-4" /> },
    { id: 'settings', label: 'Settings', icon: <Settings className="w-4 h-4" /> },
  ]

  return (
    <DemoShell
      productName="Business Operations Management Platform"
      productSubtitle="Tasks, approvals, rework & team visibility"
      navItems={navItems}
      activeNav={activeView}
      onSelectNav={(id) => {
        setActiveView(id as OpsView)
        setTransitionFeedback(null)
      }}
      onReset={handleResetAll}
      topActions={
        <Button size="sm" variant="primary" onClick={() => setCreateModalOpen(true)}>
          <Plus className="w-3.5 h-3.5" />
          <span>New Task</span>
        </Button>
      }
      sidebarFooter={
        <div className="space-y-1">
          <div className="font-mono text-[10px] uppercase text-[#9A9D96]">
            Workflow Enforcement
          </div>
          <div className="text-[11px] leading-snug">
            Transitions follow: Not Started → In Progress → Submitted → Under Review →
            Approved → Completed.
          </div>
        </div>
      }
    >
      {/* Top KPI Row — strictly calculated from state */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-6">
        <div className="bg-white border border-[#DFDED7] rounded p-3.5">
          <div className="text-xs text-[#73766F]">Total Tasks</div>
          <div className="text-2xl font-semibold text-[#202321] tabular-nums mt-1">
            {summary.total}
          </div>
        </div>
        <div className="bg-white border border-[#DFDED7] rounded p-3.5">
          <div className="text-xs text-[#73766F]">Review Queue</div>
          <div className="text-2xl font-semibold text-[#315BEA] tabular-nums mt-1">
            {summary.pendingReview}
          </div>
        </div>
        <div className="bg-white border border-[#DFDED7] rounded p-3.5">
          <div className="text-xs text-[#73766F]">Rework Required</div>
          <div className="text-2xl font-semibold text-[#9E2D24] tabular-nums mt-1">
            {summary.rework}
          </div>
        </div>
        <div className="bg-white border border-[#DFDED7] rounded p-3.5">
          <div className="text-xs text-[#73766F]">Overdue Active</div>
          <div className="text-2xl font-semibold text-[#8F5A12] tabular-nums mt-1">
            {summary.overdue}
          </div>
        </div>
        <div className="bg-white border border-[#DFDED7] rounded p-3.5 col-span-2 lg:col-span-1">
          <div className="text-xs text-[#73766F]">Approved / Done</div>
          <div className="text-2xl font-semibold text-[#1E633E] tabular-nums mt-1">
            {summary.completed}
          </div>
        </div>
      </div>

      {transitionFeedback && (
        <div
          role="status"
          className={`mb-5 px-4 py-3 rounded border text-xs flex items-center justify-between gap-3 ${
            transitionFeedback.type === 'error'
              ? 'bg-[#FAEAEA] border-[#E8C1BD] text-[#9E2D24]'
              : 'bg-[#E5F1EA] border-[#BBDAC7] text-[#1E633E]'
          }`}
        >
          <span>{transitionFeedback.message}</span>
          <button
            type="button"
            onClick={() => setTransitionFeedback(null)}
            className="p-0.5 hover:opacity-75 cursor-pointer"
            aria-label="Dismiss notification"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* VIEW: OVERVIEW */}
      {activeView === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-white border border-[#DFDED7] rounded-md p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-[#202321]">
                  Department Workload Breakdown
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveView('tasks')}
                  className="text-xs font-medium text-[#315BEA] hover:underline cursor-pointer"
                >
                  Open Task Board →
                </button>
              </div>
              <div className="space-y-3">
                {DEPARTMENTS.map((dept) => {
                  const deptTasks = tasks.filter((t) => t.department === dept)
                  const deptDone = deptTasks.filter(
                    (t) => t.status === 'Completed' || t.status === 'Approved'
                  ).length
                  const deptOverdue = deptTasks.filter(isTaskOverdue).length
                  const pct =
                    deptTasks.length > 0
                      ? Math.round((deptDone / deptTasks.length) * 100)
                      : 0
                  return (
                    <div
                      key={dept}
                      className="p-3.5 bg-[#FAF8F3] border border-[#DFDED7] rounded space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-sm font-medium text-[#202321]">
                          {dept}
                        </span>
                        <div className="flex items-center gap-3 text-xs font-mono text-[#555851] tabular-nums">
                          <span>{deptTasks.length} tasks</span>
                          <span>{deptDone} approved/done</span>
                          {deptOverdue > 0 && (
                            <span className="text-[#9E2D24] font-semibold">
                              {deptOverdue} overdue
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="w-full h-2 bg-[#DFDED7] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#315BEA] transition-all"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-[#DFDED7] rounded-md p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-[#202321]">
                  Overdue &amp; Rework Attention
                </h2>
                <AlertTriangle className="w-4 h-4 text-[#8F5A12]" />
              </div>

              <div className="space-y-2 max-h-72 overflow-y-auto">
                {tasks.filter((t) => isTaskOverdue(t) || t.status === 'Rework Required')
                  .length === 0 ? (
                  <p className="text-xs text-[#73766F] py-4">
                    No overdue or rework items remaining.
                  </p>
                ) : (
                  tasks
                    .filter((t) => isTaskOverdue(t) || t.status === 'Rework Required')
                    .map((task) => (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => {
                          setSelectedTaskId(task.id)
                          setActiveView('tasks')
                        }}
                        className="w-full text-left p-3 border border-[#DFDED7] rounded hover:border-[#315BEA] bg-[#FAF8F3]/60 cursor-pointer space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-mono text-[#73766F]">
                            {task.id} · Due {task.dueDate}
                          </span>
                          <StatusBadge status={task.status} />
                        </div>
                        <div className="text-xs font-medium text-[#202321]">
                          {task.title}
                        </div>
                        {task.reworkReason && (
                          <div className="text-[11px] text-[#9E2D24]">
                            Rework: {task.reworkReason}
                          </div>
                        )}
                      </button>
                    ))
                )}
              </div>
            </div>
          </div>

          {/* Pending Approvals quick panel */}
          <div className="bg-white border border-[#DFDED7] rounded-md p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#202321]">
                Submitted &amp; Under Review Queue ({approvalQueue.length})
              </h2>
              <button
                type="button"
                onClick={() => setActiveView('approvals')}
                className="text-xs font-medium text-[#315BEA] hover:underline cursor-pointer"
              >
                Open Approvals Workspace →
              </button>
            </div>
            {approvalQueue.length === 0 ? (
              <p className="text-xs text-[#73766F]">
                No tasks currently awaiting review.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {approvalQueue.slice(0, 6).map((task) => (
                  <div
                    key={task.id}
                    className="p-3.5 border border-[#DFDED7] rounded bg-[#FAF8F3]/50 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-[#73766F]">{task.id}</span>
                      <StatusBadge status={task.status} />
                    </div>
                    <div className="text-xs font-medium text-[#202321] line-clamp-2">
                      {task.title}
                    </div>
                    <div className="text-[11px] text-[#73766F]">
                      {task.assignee} · {task.department}
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full"
                      onClick={() => {
                        setSelectedTaskId(task.id)
                        setActiveView('tasks')
                      }}
                    >
                      Inspect &amp; Review
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* VIEW: TASKS */}
      {activeView === 'tasks' && (
        <div className="space-y-4">
          {/* Filter Bar */}
          <div className="bg-white border border-[#DFDED7] rounded-md p-4 flex flex-wrap items-end gap-3">
            <div className="flex-1 min-w-[200px]">
              <label
                htmlFor="ops-search"
                className="block text-[11px] font-medium text-[#555851] mb-1"
              >
                Search by ID, title or assignee
              </label>
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[#73766F] absolute left-2.5 top-2.5" />
                <input
                  id="ops-search"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g. OP-101 or remittance"
                  className="w-full pl-8 pr-3 py-1.5 text-xs border border-[#DFDED7] rounded bg-white"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="ops-dept-filter"
                className="block text-[11px] font-medium text-[#555851] mb-1"
              >
                Department
              </label>
              <select
                id="ops-dept-filter"
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                className="px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded bg-white"
              >
                <option value="All">All Departments</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="ops-status-filter"
                className="block text-[11px] font-medium text-[#555851] mb-1"
              >
                Status
              </label>
              <select
                id="ops-status-filter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded bg-white"
              >
                <option value="All">All Statuses</option>
                {ALL_OPERATION_STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            <label className="inline-flex items-center gap-2 px-3 py-1.5 text-xs border border-[#DFDED7] rounded bg-[#FAF8F3] cursor-pointer">
              <input
                type="checkbox"
                checked={overdueOnly}
                onChange={(e) => setOverdueOnly(e.target.checked)}
              />
              <span>Overdue only</span>
            </label>

            {(departmentFilter !== 'All' ||
              statusFilter !== 'All' ||
              overdueOnly ||
              searchQuery) && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  setDepartmentFilter('All')
                  setStatusFilter('All')
                  setOverdueOnly(false)
                  setSearchQuery('')
                }}
              >
                Clear Filters
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
            {/* Task Table */}
            <div className="xl:col-span-7 bg-white border border-[#DFDED7] rounded-md overflow-hidden">
              {filteredTasks.length === 0 ? (
                <div className="p-10 text-center space-y-2">
                  <p className="text-sm font-medium text-[#202321]">
                    No tasks match your current filters.
                  </p>
                  <p className="text-xs text-[#73766F]">
                    Adjust department, status or search terms to view records.
                  </p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-[#DFDED7] bg-[#FAF8F3] text-[10px] font-mono uppercase text-[#73766F]">
                        <th className="py-2.5 px-3">ID</th>
                        <th className="py-2.5 px-3">Task</th>
                        <th className="py-2.5 px-3">Assignee</th>
                        <th className="py-2.5 px-3">Due</th>
                        <th className="py-2.5 px-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DFDED7]">
                      {filteredTasks.map((task) => {
                        const overdue = highlightOverdue && isTaskOverdue(task)
                        const selected = selectedTask?.id === task.id
                        return (
                          <tr
                            key={task.id}
                            onClick={() => setSelectedTaskId(task.id)}
                            className={`cursor-pointer transition-colors ${
                              selected ? 'bg-[#DCE5FF]/45' : 'hover:bg-[#FAF8F3]'
                            }`}
                          >
                            <td className="py-2.5 px-3 font-mono text-[#555851] whitespace-nowrap">
                              {task.id}
                            </td>
                            <td className="py-2.5 px-3">
                              <div className="font-medium text-[#202321]">
                                {task.title}
                              </div>
                              <div className="text-[11px] text-[#73766F]">
                                {task.department} · {task.priority}
                              </div>
                            </td>
                            <td className="py-2.5 px-3 text-[#202321] whitespace-nowrap">
                              {task.assignee}
                            </td>
                            <td className="py-2.5 px-3 font-mono whitespace-nowrap">
                              <span
                                className={
                                  overdue ? 'text-[#9E2D24] font-semibold' : 'text-[#555851]'
                                }
                              >
                                {task.dueDate}
                              </span>
                              {overdue && (
                                <span className="block text-[10px] text-[#9E2D24]">
                                  OVERDUE
                                </span>
                              )}
                            </td>
                            <td className="py-2.5 px-3">
                              <StatusBadge status={task.status} />
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Detail Panel */}
            <div className="xl:col-span-5 bg-white border border-[#DFDED7] rounded-md p-5 space-y-5">
              {!selectedTask ? (
                <div className="py-10 text-center text-xs text-[#73766F]">
                  Select a task row to inspect details, reassign ownership or advance its
                  workflow stage.
                </div>
              ) : (
                <>
                  <div className="border-b border-[#DFDED7] pb-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-[#73766F]">
                        {selectedTask.id} · {selectedTask.department}
                      </span>
                      <StatusBadge status={selectedTask.status} />
                    </div>
                    <h3 className="text-base font-semibold text-[#202321]">
                      {selectedTask.title}
                    </h3>
                    <p className="text-xs text-[#555851] leading-relaxed">
                      {selectedTask.description}
                    </p>
                    <div className="flex flex-wrap gap-3 pt-1 text-xs text-[#555851]">
                      <span>
                        <strong>Priority:</strong> {selectedTask.priority}
                      </span>
                      <span>
                        <strong>Due:</strong> {selectedTask.dueDate}
                        {isTaskOverdue(selectedTask) && (
                          <span className="ml-1 text-[#9E2D24] font-semibold">
                            (Overdue)
                          </span>
                        )}
                      </span>
                    </div>
                  </div>

                  {selectedTask.reworkReason && (
                    <div className="p-3 bg-[#FAEAEA] border border-[#E8C1BD] rounded text-xs text-[#9E2D24]">
                      <strong>Rework Required:</strong> {selectedTask.reworkReason}
                    </div>
                  )}

                  {/* Reassign */}
                  <div>
                    <label
                      htmlFor="ops-reassign"
                      className="block text-[11px] font-mono uppercase tracking-wider text-[#73766F] mb-1.5"
                    >
                      Assigned Employee
                    </label>
                    <select
                      id="ops-reassign"
                      value={selectedTask.assignee}
                      onChange={(e) => reassignTask(selectedTask.id, e.target.value)}
                      className="w-full px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded bg-white"
                    >
                      {SYNTHETIC_EMPLOYEES.map((emp) => (
                        <option key={emp.id} value={emp.name}>
                          {emp.name} ({emp.department})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Primary Valid Actions */}
                  <div className="space-y-3 pt-2 border-t border-[#DFDED7]">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#73766F]">
                      Valid Next Workflow Actions
                    </div>

                    {selectedTask.status === 'Not Started' && (
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() =>
                          attemptStatusTransition(selectedTask.id, 'In Progress')
                        }
                      >
                        Start Work (→ In Progress)
                      </Button>
                    )}

                    {selectedTask.status === 'In Progress' && (
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() =>
                          attemptStatusTransition(selectedTask.id, 'Submitted')
                        }
                      >
                        Submit for Review (→ Submitted)
                      </Button>
                    )}

                    {selectedTask.status === 'Submitted' && (
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() =>
                          attemptStatusTransition(selectedTask.id, 'Under Review')
                        }
                      >
                        Begin QA / Manager Review (→ Under Review)
                      </Button>
                    )}

                    {selectedTask.status === 'Under Review' && (
                      <div className="space-y-2.5">
                        <div className="flex flex-wrap gap-2">
                          <Button
                            size="sm"
                            variant="primary"
                            onClick={() =>
                              attemptStatusTransition(selectedTask.id, 'Approved')
                            }
                          >
                            Approve Task
                          </Button>
                          <Button
                            size="sm"
                            variant="danger"
                            onClick={() =>
                              attemptStatusTransition(
                                selectedTask.id,
                                'Rework Required',
                                reworkNoteInput
                              )
                            }
                          >
                            Reject &amp; Request Rework
                          </Button>
                        </div>
                        <div>
                          <label
                            htmlFor="ops-rework-note"
                            className="block text-[11px] text-[#555851] mb-1"
                          >
                            Rejection / Rework Note (required if rejecting)
                          </label>
                          <input
                            id="ops-rework-note"
                            type="text"
                            value={reworkNoteInput}
                            onChange={(e) => setReworkNoteInput(e.target.value)}
                            placeholder="Explain what needs correction..."
                            className="w-full px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded"
                          />
                        </div>
                      </div>
                    )}

                    {selectedTask.status === 'Rework Required' && (
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() =>
                          attemptStatusTransition(selectedTask.id, 'In Progress')
                        }
                      >
                        Resume Rework (→ In Progress)
                      </Button>
                    )}

                    {selectedTask.status === 'Approved' && (
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() =>
                          attemptStatusTransition(selectedTask.id, 'Completed')
                        }
                      >
                        Mark Completed
                      </Button>
                    )}

                    {selectedTask.status === 'Completed' && (
                      <p className="text-xs text-[#1E633E]">
                        This task has completed the full operational lifecycle.
                      </p>
                    )}

                    {/* Test strict state transition rule */}
                    <div className="pt-2 border-t border-[#DFDED7]">
                      <label
                        htmlFor="ops-rule-test"
                        className="block text-[11px] text-[#73766F] mb-1"
                      >
                        Test Business Rule Transition (try jumping stages):
                      </label>
                      <select
                        id="ops-rule-test"
                        value=""
                        onChange={(e) => {
                          if (!e.target.value) return
                          attemptStatusTransition(
                            selectedTask.id,
                            e.target.value as OperationStatus,
                            e.target.value === 'Rework Required'
                              ? reworkNoteInput || 'Requested via status check'
                              : undefined
                          )
                        }}
                        className="w-full px-2.5 py-1.5 text-xs border border-[#DFDED7] rounded bg-[#FAF8F3]"
                      >
                        <option value="">Select target status to test rule...</option>
                        {ALL_OPERATION_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            Move to: {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Audit Trail */}
                  <div className="pt-2 border-t border-[#DFDED7]">
                    <div className="text-[11px] font-mono uppercase tracking-wider text-[#73766F] mb-2">
                      Activity History
                    </div>
                    <ul className="space-y-2 text-xs max-h-44 overflow-y-auto">
                      {selectedTask.history.map((entry, idx) => (
                        <li
                          key={`${entry.timestamp}-${idx}`}
                          className="pl-2.5 border-l-2 border-[#DFDED7]"
                        >
                          <div className="font-medium text-[#202321]">{entry.action}</div>
                          <div className="text-[11px] text-[#73766F]">
                            {entry.actor} · {entry.timestamp}
                          </div>
                          {entry.note && (
                            <div className="text-[11px] text-[#9E2D24] mt-0.5">
                              {entry.note}
                            </div>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* VIEW: TEAMS */}
      {activeView === 'teams' && (
        <div className="bg-white border border-[#DFDED7] rounded-md p-6 space-y-5">
          <div>
            <h2 className="text-lg font-semibold text-[#202321]">
              Department Staff &amp; Active Task Load
            </h2>
            <p className="text-xs text-[#73766F] mt-1">
              Synthetic team directory calculated live from current task assignments.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SYNTHETIC_EMPLOYEES.map((emp) => {
              const assigned = tasks.filter((t) => t.assignee === emp.name)
              const active = assigned.filter((t) => t.status !== 'Completed')
              const overdue = assigned.filter(isTaskOverdue)
              return (
                <div
                  key={emp.id}
                  className="p-4 border border-[#DFDED7] rounded bg-[#FAF8F3]/60 space-y-3"
                >
                  <div>
                    <div className="text-[11px] font-mono text-[#73766F]">
                      {emp.id} · {emp.department}
                    </div>
                    <div className="text-sm font-semibold text-[#202321] mt-0.5">
                      {emp.name}
                    </div>
                    <div className="text-xs text-[#555851]">{emp.role}</div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-center bg-white border border-[#DFDED7] rounded p-2 text-xs">
                    <div>
                      <div className="text-[10px] text-[#73766F]">Assigned</div>
                      <div className="font-semibold tabular-nums">{assigned.length}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[#73766F]">Active</div>
                      <div className="font-semibold text-[#315BEA] tabular-nums">
                        {active.length}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-[#73766F]">Overdue</div>
                      <div className="font-semibold text-[#9E2D24] tabular-nums">
                        {overdue.length}
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* VIEW: APPROVALS */}
      {activeView === 'approvals' && (
        <div className="bg-white border border-[#DFDED7] rounded-md p-6 space-y-5">
          <div>
            <h2 className="text-lg font-semibold text-[#202321]">
              Approval &amp; Review Queue ({approvalQueue.length})
            </h2>
            <p className="text-xs text-[#73766F] mt-1">
              Submitted tasks must enter Under Review before they can be Approved or
              returned for Rework.
            </p>
          </div>

          {approvalQueue.length === 0 ? (
            <div className="p-8 text-center border border-[#DFDED7] rounded bg-[#FAF8F3] text-xs text-[#73766F]">
              No submitted tasks waiting in the review queue.
            </div>
          ) : (
            <div className="space-y-3">
              {approvalQueue.map((task) => (
                <div
                  key={task.id}
                  className="p-4 border border-[#DFDED7] rounded flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono text-[#73766F]">{task.id}</span>
                      <StatusBadge status={task.status} />
                      <span className="text-xs text-[#73766F]">{task.department}</span>
                    </div>
                    <div className="text-sm font-medium text-[#202321]">{task.title}</div>
                    <div className="text-xs text-[#555851]">
                      Owner: {task.assignee} · Due {task.dueDate}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {task.status === 'Submitted' && (
                      <Button
                        size="sm"
                        variant="primary"
                        onClick={() => attemptStatusTransition(task.id, 'Under Review')}
                      >
                        Start Review
                      </Button>
                    )}
                    {task.status === 'Under Review' && (
                      <>
                        <Button
                          size="sm"
                          variant="primary"
                          onClick={() => attemptStatusTransition(task.id, 'Approved')}
                        >
                          Approve
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          onClick={() => {
                            setSelectedTaskId(task.id)
                            setActiveView('tasks')
                            setTransitionFeedback({
                              type: 'error',
                              message:
                                'Enter a rework reason in the detail panel to reject this task.',
                            })
                          }}
                        >
                          Request Rework
                        </Button>
                      </>
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setSelectedTaskId(task.id)
                        setActiveView('tasks')
                      }}
                    >
                      Open Detail
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* VIEW: REPORTS */}
      {activeView === 'reports' && (
        <div className="bg-white border border-[#DFDED7] rounded-md p-6 space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-[#202321]">
              Live Operational Status Summary
            </h2>
            <p className="text-xs text-[#73766F] mt-1">
              All counts below are derived dynamically from current task state.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#DFDED7] bg-[#FAF8F3] text-[10px] font-mono uppercase text-[#73766F]">
                  <th className="py-2.5 px-3">Status</th>
                  <th className="py-2.5 px-3">Count</th>
                  <th className="py-2.5 px-3">Share</th>
                  <th className="py-2.5 px-3">Distribution</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#DFDED7]">
                {ALL_OPERATION_STATUSES.map((status) => {
                  const count = tasks.filter((t) => t.status === status).length
                  const pct =
                    tasks.length > 0 ? Math.round((count / tasks.length) * 100) : 0
                  return (
                    <tr key={status}>
                      <td className="py-2.5 px-3">
                        <StatusBadge status={status} />
                      </td>
                      <td className="py-2.5 px-3 font-mono font-semibold tabular-nums">
                        {count}
                      </td>
                      <td className="py-2.5 px-3 font-mono text-[#555851] tabular-nums">
                        {pct}%
                      </td>
                      <td className="py-2.5 px-3 w-1/2">
                        <div className="w-full h-2 bg-[#F5F2EA] rounded overflow-hidden">
                          <div
                            className="h-full bg-[#315BEA]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* VIEW: SETTINGS */}
      {activeView === 'settings' && (
        <div className="bg-white border border-[#DFDED7] rounded-md p-6 max-w-2xl space-y-5">
          <div>
            <h2 className="text-lg font-semibold text-[#202321]">
              Workspace Rules (Demonstration Only)
            </h2>
            <p className="text-xs text-[#73766F] mt-1">
              Toggle local demonstration display preferences. Changes apply only to this
              browser session.
            </p>
          </div>

          <div className="space-y-3">
            <label className="flex items-start justify-between gap-4 p-4 border border-[#DFDED7] rounded bg-[#FAF8F3]/60 cursor-pointer">
              <div>
                <div className="text-sm font-medium text-[#202321]">
                  Highlight overdue task dates
                </div>
                <div className="text-xs text-[#555851]">
                  Marks uncompleted tasks past their due date with an OVERDUE indicator.
                </div>
              </div>
              <input
                type="checkbox"
                checked={highlightOverdue}
                onChange={(e) => setHighlightOverdue(e.target.checked)}
                className="mt-1"
              />
            </label>

            <label className="flex items-start justify-between gap-4 p-4 border border-[#DFDED7] rounded bg-[#FAF8F3]/60 cursor-pointer">
              <div>
                <div className="text-sm font-medium text-[#202321]">
                  Enforce sequential workflow transitions
                </div>
                <div className="text-xs text-[#555851]">
                  Always enabled in this demonstration to block skipping review stages.
                </div>
              </div>
              <input
                type="checkbox"
                checked={strictReviewMode}
                onChange={(e) => setStrictReviewMode(e.target.checked)}
                disabled
                className="mt-1"
              />
            </label>
          </div>
        </div>
      )}

      {/* CREATE TASK MODAL */}
      {createModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-task-heading"
        >
          <div className="bg-white border border-[#DFDED7] rounded-md max-w-lg w-full p-6 space-y-4 shadow-lg">
            <div className="flex items-center justify-between border-b border-[#DFDED7] pb-3">
              <h2
                id="create-task-heading"
                className="text-base font-semibold text-[#202321]"
              >
                Create New Operational Task
              </h2>
              <button
                type="button"
                onClick={() => setCreateModalOpen(false)}
                className="p-1 rounded hover:bg-[#FAF8F3] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateTask} className="space-y-3.5">
              <div>
                <label
                  htmlFor="new-task-title"
                  className="block text-xs font-medium text-[#202321] mb-1"
                >
                  Task Title
                </label>
                <input
                  id="new-task-title"
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Verify supplier tax registration records"
                  className="w-full px-3 py-2 text-xs border border-[#DFDED7] rounded"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="new-task-dept"
                    className="block text-xs font-medium text-[#202321] mb-1"
                  >
                    Department
                  </label>
                  <select
                    id="new-task-dept"
                    value={newDept}
                    onChange={(e) => setNewDept(e.target.value as DepartmentName)}
                    className="w-full px-2.5 py-2 text-xs border border-[#DFDED7] rounded"
                  >
                    {DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="new-task-assignee"
                    className="block text-xs font-medium text-[#202321] mb-1"
                  >
                    Assign Employee
                  </label>
                  <select
                    id="new-task-assignee"
                    value={newAssignee}
                    onChange={(e) => setNewAssignee(e.target.value)}
                    className="w-full px-2.5 py-2 text-xs border border-[#DFDED7] rounded"
                  >
                    {SYNTHETIC_EMPLOYEES.map((emp) => (
                      <option key={emp.id} value={emp.name}>
                        {emp.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="new-task-priority"
                    className="block text-xs font-medium text-[#202321] mb-1"
                  >
                    Priority
                  </label>
                  <select
                    id="new-task-priority"
                    value={newPriority}
                    onChange={(e) =>
                      setNewPriority(e.target.value as OperationPriority)
                    }
                    className="w-full px-2.5 py-2 text-xs border border-[#DFDED7] rounded"
                  >
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Low">Low</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="new-task-due"
                    className="block text-xs font-medium text-[#202321] mb-1"
                  >
                    Due Date
                  </label>
                  <input
                    id="new-task-due"
                    type="date"
                    value={newDueDate}
                    onChange={(e) => setNewDueDate(e.target.value)}
                    className="w-full px-2.5 py-2 text-xs border border-[#DFDED7] rounded"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="new-task-desc"
                  className="block text-xs font-medium text-[#202321] mb-1"
                >
                  Operational Notes
                </label>
                <textarea
                  id="new-task-desc"
                  rows={3}
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  placeholder="Describe expected output or review criteria..."
                  className="w-full px-3 py-2 text-xs border border-[#DFDED7] rounded"
                />
              </div>

              {newTaskError && (
                <p className="text-xs text-[#9E2D24]">{newTaskError}</p>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setCreateModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" variant="primary">
                  Create Task
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DemoShell>
  )
}
