import type { BaseResponseWithPagination, PaginatedRequest } from './common'

export interface FilterListTicket extends PaginatedRequest {
  status?: string | null
  search?: string | null
  type?: string | null
}

export interface Ticket {
  id: string
  ticketId: string
  email: string
  ticketType: string
  description: string
  customerName: string
  status: string
  adminNote: string
  createdAt: string
  updatedAt: string
  supportBy: string
  metadata: any | null
  supportByUser: {
    fullName: string
    email: string
    id: string
  }
}

export interface UpdateStatus {
  status: string
  adminNote?: string | null
}

export type ListTicketResponse = BaseResponseWithPagination<Ticket[]>
