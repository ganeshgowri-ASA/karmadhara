import { useState, useMemo } from 'react'
import {
  Plus,
  RefreshCw,
  SlidersHorizontal,
  PanelRightOpen,
  PanelRightClose,
  Paperclip,
  AlertTriangle,
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  X,
  Calendar,
  User,
  Building2,
  Tag,
  DollarSign,
  Clock,
} from 'lucide-react'
import { mockApprovals } from './mockData'
import type { Approval, ApprovalStatus, SortConfig, SortField } from './types'

const STATUS_COLORS: Record<ApprovalStatus, string> = {
  New: 'bg-blue-100 text-blue-700 border border-blue-200',
  'In Progress': 'bg-amber-100 text-amber-700 border border-amber-200',
  Completed: 'bg-green-100 text-green-700 border border-green-200',
}

const STATUS_DOT: Record<ApprovalStatus, string> = {
  New: 'bg-blue-500',
  'In Progress': 'bg-amber-500',
  Completed: 'bg-green-500',
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

function formatDateTime(iso: string) {
  return new Date(iso).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

function isDueSoon(dueDate: string) {
  const due = new Date(dueDate).getTime()
  const now = Date.now()
  return due - now < 48 * 60 * 60 * 1000 && due > now
}

function isOverdue(dueDate: string) {
  return new Date(dueDate).getTime() < Date.now()
}

function SortIcon({ field, sortConfig }: { field: SortField; sortConfig: SortConfig }) {
  if (sortConfig.field !== field) return <ChevronsUpDown size={12} className="text-gray-400 ml-1 inline" />
  return sortConfig.direction === 'asc' ? (
    <ChevronUp size={12} className="text-blue-600 ml-1 inline" />
  ) : (
    <ChevronDown size={12} className="text-blue-600 ml-1 inline" />
  )
}

export default function ApprovalsPage() {
  const [statusFilter, setStatusFilter] = useState<string>('active')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [sortConfig, setSortConfig] = useState<SortConfig>({ field: 'sentDate', direction: 'desc' })
  const [selectedApproval, setSelectedApproval] = useState<Approval | null>(null)
  const [showPreview, setShowPreview] = useState(true)
  const [showAdvancedFilter, setShowAdvancedFilter] = useState(false)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [showCreateModal, setShowCreateModal] = useState(false)

  const handleSort = (field: SortField) => {
    setSortConfig((prev) =>
      prev.field === field
        ? { field, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
        : { field, direction: field === 'dueDate' ? 'asc' : 'desc' },
    )
  }

  const filteredAndSorted = useMemo(() => {
    let data = [...mockApprovals]

    // Status filter
    if (statusFilter === 'active') {
      data = data.filter((a) => a.status === 'New' || a.status === 'In Progress')
    } else if (statusFilter === 'new') {
      data = data.filter((a) => a.status === 'New')
    } else if (statusFilter === 'inprogress') {
      data = data.filter((a) => a.status === 'In Progress')
    } else if (statusFilter === 'completed') {
      data = data.filter((a) => a.status === 'Completed')
    }

    // Category filter
    if (categoryFilter !== 'all') {
      data = data.filter((a) => a.category.toLowerCase().replace(/\s/g, '') === categoryFilter)
    }

    // Sort
    data.sort((a, b) => {
      let aVal: string | number = ''
      let bVal: string | number = ''
      if (sortConfig.field === 'sentDate') {
        aVal = new Date(a.sentDate).getTime()
        bVal = new Date(b.sentDate).getTime()
      } else if (sortConfig.field === 'dueDate') {
        aVal = new Date(a.dueDate).getTime()
        bVal = new Date(b.dueDate).getTime()
      } else if (sortConfig.field === 'subject') {
        aVal = a.subject
        bVal = b.subject
      } else if (sortConfig.field === 'status') {
        aVal = a.status
        bVal = b.status
      }
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1
      return 0
    })

    return data
  }, [statusFilter, categoryFilter, sortConfig])

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 1000)
  }

  const handleRowClick = (approval: Approval) => {
    setSelectedApproval(approval)
    if (!showPreview) setShowPreview(true)
  }

  return (
    <div className="flex flex-col h-full" style={{ minHeight: 'calc(100vh - 48px)' }}>
      {/* Page Header */}
      <div className="bg-[#1b6ef3] px-6 py-4 flex items-center justify-between shadow-sm">
        <div>
          <h1 className="text-white text-xl font-semibold tracking-tight">My Approvals</h1>
          <p className="text-blue-200 text-xs mt-0.5">Universal Worklist — Pending Actions</p>
        </div>
        <div className="text-blue-100 text-xs">
          {filteredAndSorted.length} task{filteredAndSorted.length !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white border-b border-gray-200 px-4 py-2 flex items-center gap-2 flex-wrap shadow-sm">
        {/* Filters */}
        <div className="flex items-center gap-2 flex-1 flex-wrap">
          {/* Status Dropdown */}
          <div className="flex items-center gap-1.5">
            <label className="text-xs text-gray-500 whitespace-nowrap">Status:</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="text-xs border border-gray-300 rounded px-2 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent cursor-pointer min-w-[180px]"
            >
              <option value="active">New and In Progress Tasks</option>
              <option value="new">New Tasks Only</option>
              <option value="inprogress">In Progress Tasks</option>
              <option value="completed">Completed Tasks</option>
              <option value="all">All Tasks</option>
            </select>
          </div>

          {/* Category Dropdown */}
          <div className="flex items-center gap-1.5">
            <label className="text-xs text-gray-500 whitespace-nowrap">Category:</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="text-xs border border-gray-300 rounded px-2 py-1.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent cursor-pointer min-w-[130px]"
            >
              <option value="all">All</option>
              <option value="purchaseorder">Purchase Order</option>
              <option value="travel">Travel</option>
              <option value="budget">Budget</option>
              <option value="vendor">Vendor</option>
              <option value="material">Material</option>
            </select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Create Task */}
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white text-xs px-3 py-1.5 rounded font-medium transition-colors shadow-sm"
          >
            <Plus size={14} />
            Create Task
          </button>

          {/* Refresh */}
          <button
            onClick={handleRefresh}
            title="Refresh"
            className="flex items-center gap-1.5 border border-gray-300 bg-white hover:bg-gray-50 text-gray-600 text-xs px-2.5 py-1.5 rounded transition-colors"
          >
            <RefreshCw size={14} className={isRefreshing ? 'animate-spin' : ''} />
            <span className="hidden sm:inline">Refresh</span>
          </button>

          {/* Advanced Filter Toggle */}
          <button
            onClick={() => setShowAdvancedFilter((v) => !v)}
            title="Advanced Filter"
            className={`flex items-center gap-1.5 border text-xs px-2.5 py-1.5 rounded transition-colors ${
              showAdvancedFilter
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-300 bg-white hover:bg-gray-50 text-gray-600'
            }`}
          >
            <SlidersHorizontal size={14} />
            <span className="hidden sm:inline">Advanced Filter</span>
          </button>

          {/* Preview Pane Toggle */}
          <button
            onClick={() => setShowPreview((v) => !v)}
            title={showPreview ? 'Hide Preview Pane' : 'Show Preview Pane'}
            className={`flex items-center gap-1.5 border text-xs px-2.5 py-1.5 rounded transition-colors ${
              showPreview
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-300 bg-white hover:bg-gray-50 text-gray-600'
            }`}
          >
            {showPreview ? <PanelRightClose size={14} /> : <PanelRightOpen size={14} />}
            <span className="hidden sm:inline">Preview</span>
          </button>
        </div>
      </div>

      {/* Advanced Filter Panel */}
      {showAdvancedFilter && (
        <div className="bg-blue-50 border-b border-blue-200 px-4 py-3">
          <div className="flex items-center gap-4 flex-wrap">
            <span className="text-xs font-medium text-blue-700">Advanced Filters</span>
            <div className="flex items-center gap-1.5">
              <label className="text-xs text-gray-600">Priority:</label>
              <select className="text-xs border border-gray-300 rounded px-2 py-1 bg-white focus:outline-none focus:ring-1 focus:ring-blue-400">
                <option>All Priorities</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>
            <div className="flex items-center gap-1.5">
              <label className="text-xs text-gray-600">Escalated:</label>
              <select className="text-xs border border-gray-300 rounded px-2 py-1 bg-white focus:outline-none focus:ring-1 focus:ring-blue-400">
                <option>All</option>
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>
            <div className="flex items-center gap-1.5">
              <label className="text-xs text-gray-600">Department:</label>
              <select className="text-xs border border-gray-300 rounded px-2 py-1 bg-white focus:outline-none focus:ring-1 focus:ring-blue-400">
                <option>All Departments</option>
                <option>IT Infrastructure</option>
                <option>Finance & Accounts</option>
                <option>Procurement</option>
                <option>Manufacturing</option>
              </select>
            </div>
            <button
              onClick={() => setShowAdvancedFilter(false)}
              className="ml-auto text-xs text-blue-600 hover:text-blue-800 underline"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Table Area */}
        <div className={`flex-1 overflow-auto ${showPreview && selectedApproval ? 'min-w-0' : ''}`}>
          <table className="w-full border-collapse bg-white text-xs">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200 sticky top-0 z-10">
                <th
                  className="text-left px-4 py-3 font-semibold text-gray-600 cursor-pointer hover:bg-gray-100 select-none min-w-[200px]"
                  onClick={() => handleSort('subject')}
                >
                  Subject
                  <SortIcon field="subject" sortConfig={sortConfig} />
                </th>
                <th className="text-center px-3 py-3 font-semibold text-gray-600 w-16">
                  <span title="Escalated"><AlertTriangle size={13} className="inline text-gray-500" /></span>
                </th>
                <th
                  className="text-left px-4 py-3 font-semibold text-gray-600 cursor-pointer hover:bg-gray-100 select-none whitespace-nowrap"
                  onClick={() => handleSort('sentDate')}
                >
                  Sent Date
                  <SortIcon field="sentDate" sortConfig={sortConfig} />
                </th>
                <th className="text-center px-3 py-3 font-semibold text-gray-600 w-16">
                  <span title="Attachments"><Paperclip size={13} className="inline text-gray-500" /></span>
                </th>
                <th
                  className="text-left px-4 py-3 font-semibold text-gray-600 cursor-pointer hover:bg-gray-100 select-none whitespace-nowrap"
                  onClick={() => handleSort('dueDate')}
                >
                  Due Date
                  <SortIcon field="dueDate" sortConfig={sortConfig} />
                </th>
                <th
                  className="text-left px-4 py-3 font-semibold text-gray-600 cursor-pointer hover:bg-gray-100 select-none"
                  onClick={() => handleSort('status')}
                >
                  Status
                  <SortIcon field="status" sortConfig={sortConfig} />
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredAndSorted.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-gray-400">
                    <div className="flex flex-col items-center gap-2">
                      <SlidersHorizontal size={32} className="text-gray-300" />
                      <span>No approval tasks found for the selected filters.</span>
                    </div>
                  </td>
                </tr>
              ) : (
                filteredAndSorted.map((approval) => {
                  const isSelected = selectedApproval?.id === approval.id
                  const dueSoon = isDueSoon(approval.dueDate)
                  const overdue = isOverdue(approval.dueDate) && approval.status !== 'Completed'

                  return (
                    <tr
                      key={approval.id}
                      onClick={() => handleRowClick(approval)}
                      className={`border-b border-gray-100 cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-blue-50 border-l-2 border-l-blue-500'
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      {/* Subject */}
                      <td className="px-4 py-3">
                        <div className="font-medium text-gray-800 truncate max-w-xs" title={approval.subject}>
                          {approval.subject}
                        </div>
                        <div className="text-gray-400 text-[11px] mt-0.5">
                          {approval.id} · {approval.category} · <span className="text-gray-500">{approval.sender}</span>
                        </div>
                      </td>

                      {/* Escalated */}
                      <td className="px-3 py-3 text-center">
                        {approval.escalated ? (
                          <span title="Escalated">
                            <AlertTriangle size={15} className="inline text-red-500" />
                          </span>
                        ) : (
                          <span className="text-gray-200">—</span>
                        )}
                      </td>

                      {/* Sent Date */}
                      <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                        {formatDate(approval.sentDate)}
                      </td>

                      {/* Attachments */}
                      <td className="px-3 py-3 text-center">
                        {approval.attachments > 0 ? (
                          <span className="inline-flex items-center gap-1 text-gray-500">
                            <Paperclip size={12} />
                            <span className="text-[11px]">{approval.attachments}</span>
                          </span>
                        ) : (
                          <span className="text-gray-200">—</span>
                        )}
                      </td>

                      {/* Due Date */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={
                            overdue
                              ? 'text-red-600 font-medium'
                              : dueSoon
                              ? 'text-amber-600 font-medium'
                              : 'text-gray-600'
                          }
                          title={overdue ? 'Overdue' : dueSoon ? 'Due soon' : ''}
                        >
                          {formatDate(approval.dueDate)}
                        </span>
                        {overdue && approval.status !== 'Completed' && (
                          <span className="ml-1 text-[10px] text-red-500 font-semibold">(Overdue)</span>
                        )}
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium ${STATUS_COLORS[approval.status]}`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[approval.status]}`} />
                          {approval.status}
                        </span>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Preview Pane */}
        {showPreview && selectedApproval && (
          <PreviewPane
            approval={selectedApproval}
            onClose={() => setSelectedApproval(null)}
          />
        )}

        {/* Empty Preview Placeholder */}
        {showPreview && !selectedApproval && (
          <div className="w-80 border-l border-gray-200 bg-gray-50 flex flex-col items-center justify-center text-gray-400 gap-3 shrink-0">
            <PanelRightOpen size={32} className="text-gray-300" />
            <p className="text-xs text-center px-4">Click on a row to view the task details here</p>
          </div>
        )}
      </div>

      {/* Create Task Modal */}
      {showCreateModal && (
        <CreateTaskModal onClose={() => setShowCreateModal(false)} />
      )}
    </div>
  )
}

function PreviewPane({ approval, onClose }: { approval: Approval; onClose: () => void }) {
  const overdue = isOverdue(approval.dueDate) && approval.status !== 'Completed'

  return (
    <div className="w-96 border-l border-gray-200 bg-white flex flex-col shrink-0 overflow-hidden">
      {/* Preview Header */}
      <div className="bg-gray-50 border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-medium ${STATUS_COLORS[approval.status]}`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${STATUS_DOT[approval.status]}`} />
            {approval.status}
          </span>
          {approval.escalated && (
            <span className="inline-flex items-center gap-1 text-red-500 text-[11px] font-medium">
              <AlertTriangle size={12} />
              Escalated
            </span>
          )}
        </div>
        <button
          onClick={onClose}
          className="p-1 rounded hover:bg-gray-200 text-gray-500 transition-colors"
        >
          <X size={14} />
        </button>
      </div>

      {/* Preview Content */}
      <div className="flex-1 overflow-y-auto">
        {/* Title Section */}
        <div className="px-4 py-4 border-b border-gray-100">
          <h2 className="text-sm font-semibold text-gray-800 leading-snug">{approval.subject}</h2>
          <p className="text-[11px] text-gray-400 mt-1">
            {approval.id} · {approval.category}
          </p>
        </div>

        {/* Details Grid */}
        <div className="px-4 py-3 border-b border-gray-100 space-y-3">
          <DetailRow
            icon={<User size={13} className="text-gray-400" />}
            label="Requested By"
            value={approval.sender}
          />
          <DetailRow
            icon={<Building2 size={13} className="text-gray-400" />}
            label="Department"
            value={approval.department}
          />
          <DetailRow
            icon={<Tag size={13} className="text-gray-400" />}
            label="Category"
            value={approval.category}
          />
          {approval.amount && (
            <DetailRow
              icon={<DollarSign size={13} className="text-gray-400" />}
              label="Amount"
              value={approval.amount}
            />
          )}
          <DetailRow
            icon={<Clock size={13} className="text-gray-400" />}
            label="Sent Date"
            value={formatDateTime(approval.sentDate)}
          />
          <DetailRow
            icon={<Calendar size={13} className={overdue ? 'text-red-400' : 'text-gray-400'} />}
            label="Due Date"
            value={
              <span className={overdue ? 'text-red-600 font-medium' : ''}>
                {formatDateTime(approval.dueDate)}
                {overdue && <span className="ml-1 text-[10px] text-red-500">(Overdue)</span>}
              </span>
            }
          />
          <DetailRow
            icon={<Paperclip size={13} className="text-gray-400" />}
            label="Attachments"
            value={
              approval.attachments > 0 ? (
                <span className="text-blue-600">{approval.attachments} file{approval.attachments > 1 ? 's' : ''} attached</span>
              ) : (
                'No attachments'
              )
            }
          />
        </div>

        {/* Priority Badge */}
        <div className="px-4 py-3 border-b border-gray-100">
          <span className="text-[11px] text-gray-500 uppercase tracking-wide font-medium">Priority</span>
          <div className="mt-1.5">
            <span
              className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                approval.priority === 'High'
                  ? 'bg-red-100 text-red-700'
                  : approval.priority === 'Medium'
                  ? 'bg-amber-100 text-amber-700'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              {approval.priority}
            </span>
          </div>
        </div>

        {/* Description */}
        <div className="px-4 py-3 border-b border-gray-100">
          <span className="text-[11px] text-gray-500 uppercase tracking-wide font-medium">Description</span>
          <p className="mt-1.5 text-xs text-gray-600 leading-relaxed">{approval.description}</p>
        </div>
      </div>

      {/* Action Footer */}
      {approval.status !== 'Completed' && (
        <div className="px-4 py-3 border-t border-gray-200 bg-gray-50 flex gap-2">
          <button className="flex-1 bg-green-600 hover:bg-green-700 text-white text-xs py-2 rounded font-medium transition-colors">
            Approve
          </button>
          <button className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-xs py-2 rounded font-medium transition-colors">
            Reject
          </button>
          <button className="px-3 bg-white hover:bg-gray-100 text-gray-600 border border-gray-300 text-xs py-2 rounded transition-colors">
            Forward
          </button>
        </div>
      )}
    </div>
  )
}

function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: React.ReactNode
}) {
  return (
    <div className="flex items-start gap-2">
      <span className="mt-0.5 shrink-0">{icon}</span>
      <div className="min-w-0 flex-1">
        <span className="text-[11px] text-gray-400 block">{label}</span>
        <span className="text-xs text-gray-700 block">{value}</span>
      </div>
    </div>
  )
}

function CreateTaskModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-4">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <h2 className="text-sm font-semibold text-gray-800">Create New Task</h2>
          <button onClick={onClose} className="p-1 rounded hover:bg-gray-100 text-gray-500">
            <X size={16} />
          </button>
        </div>
        <div className="px-5 py-4 space-y-3">
          <div>
            <label className="text-xs font-medium text-gray-600 block mb-1">Subject *</label>
            <input
              type="text"
              className="w-full border border-gray-300 rounded px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Enter task subject"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Category</label>
              <select className="w-full border border-gray-300 rounded px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-400">
                <option>Purchase Order</option>
                <option>Travel</option>
                <option>Budget</option>
                <option>Vendor</option>
                <option>Material</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Priority</label>
              <select className="w-full border border-gray-300 rounded px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-400">
                <option>Medium</option>
                <option>High</option>
                <option>Low</option>
              </select>
            </div>
          </div>
          <div>
            <label className="text-xs font-medium text-gray-600 block mb-1">Due Date</label>
            <input
              type="date"
              className="w-full border border-gray-300 rounded px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>
          <div>
            <label className="text-xs font-medium text-gray-600 block mb-1">Description</label>
            <textarea
              rows={3}
              className="w-full border border-gray-300 rounded px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none"
              placeholder="Enter task description"
            />
          </div>
        </div>
        <div className="px-5 py-3 border-t border-gray-200 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs border border-gray-300 rounded text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button className="px-4 py-2 text-xs bg-green-600 hover:bg-green-700 text-white rounded font-medium transition-colors">
            Create Task
          </button>
        </div>
      </div>
    </div>
  )
}
