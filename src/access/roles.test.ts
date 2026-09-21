import { describe, expect, it } from 'vitest'
import { authenticatedStaff, auctionDelete, auctionWrite, contentDelete, contentWrite, governanceWrite, hasAnyRole, hasRole, legalDelete, legalWrite } from './roles'
import { Auctions } from '@/collections/auctions'
import { LegalDocuments } from '@/collections/legal-documents'
import { Pages } from '@/collections/pages'
import { Plans } from '@/collections/plans'
import { Groups } from '@/collections/groups'
import { Branches } from '@/collections/branches'
import { Faqs } from '@/collections/faqs'
import { Media } from '@/collections/media'
import { Navigation } from '@/globals/navigation'
import { SiteSettings } from '@/globals/site-settings'

describe('role predicates', () => {
  it('denies missing and unrelated users by default', () => {
    expect(hasRole(undefined, 'administrator')).toBe(false)
    expect(hasAnyRole({ roles: ['auction_editor'] }, ['legal_reviewer'])).toBe(false)
  })

  it('recognises only explicit staff roles', () => {
    expect(hasRole({ roles: ['reviewer_publisher'] }, 'reviewer_publisher')).toBe(true)
  })

  it('denies unauthenticated Local API-style staff access', () => {
    expect(authenticatedStaff({ req: { user: null } } as never)).toBe(false)
    expect(authenticatedStaff({ req: { user: { roles: ['content_editor'] } } } as never)).toBe(true)
  })

  it('enforces least privilege for auction, legal, and global governance writes', () => {
    const access = (rule: typeof auctionWrite, roles: string[]) => rule({ req: { user: { roles } } } as never)
    expect(access(auctionWrite, ['auction_editor'])).toBe(true)
    expect(access(auctionWrite, ['legal_reviewer'])).toBe(false)
    expect(access(legalWrite, ['legal_reviewer'])).toBe(true)
    expect(access(legalWrite, ['auction_editor'])).toBe(false)
    expect(access(governanceWrite, ['content_editor'])).toBe(false)
    expect(access(governanceWrite, ['reviewer_publisher'])).toBe(true)
    expect((Auctions.access?.create as typeof auctionWrite)({ req: { user: { roles: ['auction_editor'] } } } as never)).toBe(true)
    expect((LegalDocuments.access?.update as typeof legalWrite)({ req: { user: { roles: ['legal_reviewer'] } } } as never)).toBe(true)
    expect((SiteSettings.access?.update as typeof governanceWrite)({ req: { user: { roles: ['content_editor'] } } } as never)).toBe(false)
    expect((Navigation.access?.update as typeof governanceWrite)({ req: { user: { roles: ['reviewer_publisher'] } } } as never)).toBe(true)
  })

  it('keeps every collection edit and deletion boundary least-privilege', () => {
    const access = (rule: typeof contentWrite, roles: string[]) => rule({ req: { user: { roles } } } as never)
    for (const collection of [Pages, Plans, Groups, Branches, Faqs, Media]) {
      expect(access(collection.access?.update as typeof contentWrite, ['auction_editor'])).toBe(false)
      expect(access(collection.access?.delete as typeof contentDelete, ['content_editor'])).toBe(false)
      expect(access(collection.access?.delete as typeof contentDelete, ['reviewer_publisher'])).toBe(true)
    }
    expect(access(Media.access?.create as typeof contentWrite, ['content_editor'])).toBe(true)
    expect(access(Media.access?.delete as typeof contentDelete, ['content_editor'])).toBe(false)
    expect((Media.access?.read as typeof authenticatedStaff)({ req: { user: null } } as never)).toBe(false)
    expect(access(Auctions.access?.update as typeof auctionWrite, ['legal_reviewer'])).toBe(false)
    expect(access(Auctions.access?.delete as typeof auctionDelete, ['auction_editor'])).toBe(false)
    expect(access(LegalDocuments.access?.update as typeof legalWrite, ['auction_editor'])).toBe(false)
    expect(access(LegalDocuments.access?.delete as typeof legalDelete, ['legal_reviewer'])).toBe(false)
  })
})
