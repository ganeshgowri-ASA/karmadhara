export type ApprovalStatus = 'New' | 'In Progress' | 'Completed'
export type ApprovalCategory = 'Purchase Order' | 'Travel' | 'Budget' | 'Vendor' | 'Material'

export interface Approval {
  id: string
  subject: string
  category: ApprovalCategory
  sentDate: string
  dueDate: string
  status: ApprovalStatus
  escalated: boolean
  attachments: number
  sender: string
  description: string
  priority: 'Low' | 'Medium' | 'High'
  amount?: string
  department: string
}

export type SortField = 'subject' | 'sentDate' | 'dueDate' | 'status'
export type SortDirection = 'asc' | 'desc'

export interface SortConfig {
  field: SortField
  direction: SortDirection
}
