import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  label: string
  href: string
  icon: LucideIcon
}

export interface SessionUser {
  id: string
  email: string
  name: string
}

export interface SessionPayload {
  user: SessionUser
  exp: number
}

// ─── Enums / Union Types ───

export type DonorSource = 'website' | 'manual' | 'import'

export type DriveStatus = 'ACTIVE' | 'COMPLETED' | 'PLANNED'

export type PaymentMethod =
  | 'bank_transfer'
  | 'upi'
  | 'cash'
  | 'cheque'
  | 'razorpay'

export type DonationSource = 'webhook' | 'cron' | 'manual'

export type DonationStatus = 'completed' | 'pending' | 'failed'

// ─── Embedded Objects ───

export interface Address {
  line1: string
  line2?: string
  city: string
  state: string
  pincode: string
  country: string
}

export interface Transaction {
  gatewayId?: string
  gatewayOrderId?: string
  method?: string
  bank?: string
  vpa?: string
  fee?: number
  tax?: number
  status?: string
}

// ─── Donor ───

export interface Donor {
  _id: string
  donorCode: string
  firstName: string
  lastName: string
  fullName: string
  email: string
  phone: string
  address?: Address
  panNumber?: string
  aadhaarNumber?: string
  dateOfBirth?: string
  source: DonorSource
  notes?: string
  tags: string[]
  totalDonationAmount: number
  totalDonationCount: number
  firstDonationAt?: string
  lastDonationAt?: string
  createdBy?: string
  createdAt: string
  updatedAt: string
}

// ─── Drive (Campaign) ───

export interface Drive {
  _id: string
  driveCode: string
  title: string
  description?: string
  status: DriveStatus
  startDate?: string
  endDate?: string
  targetAmount?: number
  allocatedAmount: number
  disbursedAmount: number
  lockedAmount: number
  createdBy?: string
  createdAt: string
  updatedAt: string
}

// ─── Donation ───

export interface Donation {
  _id: string
  donationNumber: string
  donorId: string
  driveId: string
  amount: number
  currency: string
  date: string
  paymentMethod: PaymentMethod
  source: DonationSource
  status: DonationStatus
  transaction?: Transaction
  receiptNumber?: string
  remarks?: string
  receiptGenerated: boolean
  certificateGenerated: boolean
  emailSent: boolean
  emailSentAt?: string
  emailStatus?: string
  metadata?: Record<string, unknown>
  createdBy?: string
  createdAt: string
  updatedAt: string
}

// ─── Filter / Display helpers ───

export interface DonationFilters {
  query: string
  dateFrom: string | null
  dateTo: string | null
  status: DonationStatus | 'all'
  paymentMethod: PaymentMethod | 'all'
  source: DonationSource | 'all'
  driveId: string | 'all'
}

export interface DonorFilters {
  query: string
  source: DonorSource | 'all'
  tag: string | 'all'
  sortBy: 'amount_desc' | 'amount_asc' | 'count_desc' | 'recent' | 'name_asc'
}

export interface DonationRow extends Donation {
  donorName: string
  donorEmail: string
  driveTitle: string
}

// ─── Roles (backend: helpchess-backend /v1/roles) ───

export type RoleStatus = 'active' | 'inactive'

export interface Role {
  _id: string
  name: string
  code: string
  description?: string
  permissions: string[]
  status: RoleStatus
  createdAt: string
  updatedAt: string
}

export type PermissionCode = 'users.read' | 'users.write' | 'notes' | 'viewer'

// ─── User (backend: helpchess-backend /v1/users, /v1/me) ───

export type UserStatus = 'active' | 'inactive' | 'suspended'

export interface UserRoleRef {
  _id: string
  name: string
  code: string
  permissions: string[]
  status: string
}

export interface User {
  _id: string
  firstName: string
  lastName: string
  fullName: string
  email: string
  roleId: UserRoleRef
  status: UserStatus
  lastLoginAt?: string
  createdBy?: string
  updatedBy?: string
  isDeleted: boolean
  createdAt: string
  updatedAt: string
}

export interface CreateUserPayload {
  firstName: string
  lastName: string
  email: string
  password: string
  roleId: string
  status?: UserStatus
}

export interface UpdateUserPayload {
  firstName?: string
  lastName?: string
  email?: string
  password?: string
  roleId?: string
  status?: UserStatus
}

export interface HealthzResponse {
  status: string
}

export interface Paginated<T> {
  items: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

