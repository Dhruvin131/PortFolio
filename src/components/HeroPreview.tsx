import { CheckCircle2, Clock, RotateCcw, AlertCircle } from 'lucide-react'
import { useState } from 'react'
import { StatusBadge } from './StatusBadge'

interface HeroTask {
  id: string
  title: string
  owner: string
  stageIndex: number
  status: 'In Progress' | 'Under Review' | 'Approved' | 'Rework Required'
}

const INITIAL_HERO_TASKS: HeroTask[] = [
  {
    id: 'OPS-108',
    title: 'Supplier invoice batch #42 validation',
    owner: 'Finance Ops',
    stageIndex: 2,
    status: 'Under Review',
  },
  {
    id: 'OPS-109',
    title: 'New distributor onboarding checklist',
    owner: 'Client Intake',
    stageIndex: 1,
    status: 'In Progress',
  },
  {
    id: 'OPS-110',
    title: 'Weekly dispatch reconciliation',
    owner: 'Logistics',
    stageIndex: 2,
    status: 'Under Review',
  },
  {
    id: 'OPS-111',
    title: 'Monthly QA sampling sign-off',
    owner: 'Quality Team',
    stageIndex: 3,
    status: 'Approved',
  },
]

const STAGES = ['Intake', 'Processing', 'Review', 'Approved']

export function HeroPreview() {
  const [tasks, setTasks] = useState<HeroTask[]>(INITIAL_HERO_TASKS)
  const [selectedId, setSelectedId] = useState<string>('OPS-108')

  const selectedTask = tasks.find((t) => t.id === selectedId) ?? tasks[0]
  const reviewQueue = tasks.filter((t) => t.status === 'Under Review')
  const reworkCount = tasks.filter((t) => t.status === 'Rework Required').length
  const approvedCount = tasks.filter((t) => t.status === 'Approved').length
  const activeCount = tasks.filter((t) => t.status !== 'Approved').length

  const updateTaskStatus = (id: string, status: HeroTask['status'], stageIndex: number) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, status, stageIndex } : task))
    )
  }

  return (
    <div
      className="bg-white border border-[#DFDED7] rounded-md shadow-sm overflow-hidden"
      aria-label="Interactive operations interface preview"
    >
      {/* Window Header */}
      <div className="bg-[#202321] text-[#F5F2EA] px-4 py-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-2 h-2 rounded-full bg-[#315BEA] shrink-0" />
          <span className="text-xs font-medium truncate">
            Operations Control Workspace
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[10px] font-mono text-[#B7B9B2] hidden sm:inline">
            Illustrative sample data
          </span>
          <button
            type="button"
            onClick={() => {
              setTasks(INITIAL_HERO_TASKS)
              setSelectedId('OPS-108')
            }}
            className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-[#2E322F] text-[#DEDCD4] hover:text-white cursor-pointer"
            title="Reset preview"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        </div>
      </div>

      {/* Live Status Indicator + Operations Summary */}
      <div className="p-4 border-b border-[#DFDED7] bg-[#FAF8F3]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#73766F]">
            Operations Summary (Illustrative)
          </span>
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-0.5 rounded border ${
              reworkCount > 0
                ? 'bg-[#FAEAEA] text-[#9E2D24] border-[#E8C1BD]'
                : 'bg-[#E5F1EA] text-[#1E633E] border-[#BBDAC7]'
            }`}
          >
            {reworkCount > 0 ? (
              <>
                <AlertCircle className="w-3.5 h-3.5" />
                Status: Exception Flagged ({reworkCount})
              </>
            ) : (
              <>
                <CheckCircle2 className="w-3.5 h-3.5" />
                Status: Workflow Active
              </>
            )}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <div className="bg-white border border-[#DFDED7] rounded p-2.5">
            <div className="text-[11px] text-[#73766F]">Active Items</div>
            <div className="text-lg font-semibold text-[#202321] tabular-nums mt-0.5">
              {activeCount}
            </div>
          </div>
          <div className="bg-white border border-[#DFDED7] rounded p-2.5">
            <div className="text-[11px] text-[#73766F]">Review Queue</div>
            <div className="text-lg font-semibold text-[#315BEA] tabular-nums mt-0.5">
              {reviewQueue.length}
            </div>
          </div>
          <div className="bg-white border border-[#DFDED7] rounded p-2.5">
            <div className="text-[11px] text-[#73766F]">Approved</div>
            <div className="text-lg font-semibold text-[#1E633E] tabular-nums mt-0.5">
              {approvedCount}
            </div>
          </div>
        </div>
      </div>

      {/* Workflow Progress Indicator for selected record */}
      <div className="px-4 py-3 border-b border-[#DFDED7] bg-white">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[11px] font-mono text-[#73766F]">
            WORKFLOW STAGE — {selectedTask.id}
          </span>
          <StatusBadge status={selectedTask.status} />
        </div>
        <div className="grid grid-cols-4 gap-1.5">
          {STAGES.map((stage, idx) => {
            const active = idx === selectedTask.stageIndex
            const completed = idx < selectedTask.stageIndex
            return (
              <div key={stage} className="space-y-1">
                <div
                  className={`h-1.5 rounded-sm transition-colors ${
                    active
                      ? selectedTask.status === 'Rework Required'
                        ? 'bg-[#B9382C]'
                        : 'bg-[#315BEA]'
                      : completed
                        ? 'bg-[#202321]'
                        : 'bg-[#DFDED7]'
                  }`}
                />
                <div
                  className={`text-[11px] truncate ${
                    active ? 'font-semibold text-[#202321]' : 'text-[#73766F]'
                  }`}
                >
                  {stage}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Task List & Interactive Review Queue */}
      <div className="grid grid-cols-1 sm:grid-cols-12 divide-y sm:divide-y-0 sm:divide-x divide-[#DFDED7]">
        {/* Task List */}
        <div className="sm:col-span-7 p-3.5">
          <div className="text-[11px] font-mono uppercase tracking-wider text-[#73766F] mb-2">
            Task List (Click to inspect)
          </div>
          <div className="space-y-1.5">
            {tasks.map((task) => {
              const isSelected = task.id === selectedTask.id
              return (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => setSelectedId(task.id)}
                  className={`w-full text-left px-2.5 py-2 rounded border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                    isSelected
                      ? 'bg-[#DCE5FF]/45 border-[#315BEA]'
                      : 'bg-white border-[#DFDED7] hover:bg-[#FAF8F3]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-[#202321] truncate">
                      {task.title}
                    </div>
                    <div className="text-[11px] font-mono text-[#73766F]">
                      {task.id} · {task.owner}
                    </div>
                  </div>
                  <StatusBadge status={task.status} />
                </button>
              )
            })}
          </div>
        </div>

        {/* Review Queue */}
        <div className="sm:col-span-5 p-3.5 bg-[#FAF8F3]/60 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#73766F]">
                Review Queue
              </span>
              <Clock className="w-3.5 h-3.5 text-[#73766F]" />
            </div>

            {reviewQueue.length === 0 ? (
              <div className="p-3 bg-white border border-[#DFDED7] rounded text-xs text-[#73766F]">
                All submitted items have been reviewed. Click Reset to test again.
              </div>
            ) : (
              <div className="space-y-2">
                {reviewQueue.map((item) => (
                  <div
                    key={item.id}
                    className="p-2.5 bg-white border border-[#DFDED7] rounded space-y-2"
                  >
                    <div>
                      <div className="text-[11px] font-mono text-[#73766F]">
                        {item.id}
                      </div>
                      <div className="text-xs font-medium text-[#202321] leading-snug">
                        {item.title}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateTaskStatus(item.id, 'Approved', 3)}
                        className="flex-1 px-2 py-1 text-[11px] font-medium rounded bg-[#315BEA] text-white hover:bg-[#2448C7] cursor-pointer"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => updateTaskStatus(item.id, 'Rework Required', 1)}
                        className="flex-1 px-2 py-1 text-[11px] font-medium rounded border border-[#DFDED7] bg-white text-[#202321] hover:border-[#9E2D24] hover:text-[#9E2D24] cursor-pointer"
                      >
                        Rework
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {selectedTask.status === 'In Progress' && (
            <div className="mt-3 pt-2.5 border-t border-[#DFDED7]">
              <button
                type="button"
                onClick={() => updateTaskStatus(selectedTask.id, 'Under Review', 2)}
                className="w-full px-2.5 py-1.5 text-xs font-medium rounded bg-[#202321] text-white hover:bg-[#323734] cursor-pointer"
              >
                Submit {selectedTask.id} for Review
              </button>
            </div>
          )}

          {selectedTask.status === 'Rework Required' && (
            <div className="mt-3 pt-2.5 border-t border-[#DFDED7]">
              <button
                type="button"
                onClick={() => updateTaskStatus(selectedTask.id, 'In Progress', 1)}
                className="w-full px-2.5 py-1.5 text-xs font-medium rounded bg-[#315BEA] text-white hover:bg-[#2448C7] cursor-pointer"
              >
                Resume {selectedTask.id}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
