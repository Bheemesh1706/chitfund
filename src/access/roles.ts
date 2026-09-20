import type { Access } from 'payload'

export const STAFF_ROLES = ['administrator', 'content_editor', 'auction_editor', 'reviewer_publisher', 'legal_reviewer'] as const
export type StaffRole = (typeof STAFF_ROLES)[number]
export type StaffUser = { id?: string | number; roles?: readonly StaffRole[] }

export function hasRole(user: unknown, role: StaffRole): boolean {
  return Boolean(user && typeof user === 'object' && Array.isArray((user as StaffUser).roles) && (user as StaffUser).roles?.includes(role))
}

export function hasAnyRole(user: unknown, roles: readonly StaffRole[]): boolean {
  return roles.some((role) => hasRole(user, role))
}

export const authenticatedStaff: Access = ({ req }) => hasAnyRole(req.user, STAFF_ROLES)
export const staffRead: Access = ({ req }) => hasAnyRole(req.user, STAFF_ROLES)
export const contentWrite: Access = ({ req }) => hasAnyRole(req.user, ['administrator', 'content_editor', 'reviewer_publisher'])
/** Deletion is deliberately narrower than editorial writes. */
export const contentDelete: Access = ({ req }) => hasAnyRole(req.user, ['administrator', 'reviewer_publisher'])
export const governanceWrite: Access = ({ req }) => hasAnyRole(req.user, ['administrator', 'reviewer_publisher'])
export const auctionWrite: Access = ({ req }) => hasAnyRole(req.user, ['administrator', 'auction_editor', 'reviewer_publisher'])
export const auctionDelete: Access = ({ req }) => hasAnyRole(req.user, ['administrator', 'reviewer_publisher'])
export const legalWrite: Access = ({ req }) => hasAnyRole(req.user, ['administrator', 'legal_reviewer', 'reviewer_publisher'])
export const legalDelete: Access = ({ req }) => hasAnyRole(req.user, ['administrator', 'reviewer_publisher'])
