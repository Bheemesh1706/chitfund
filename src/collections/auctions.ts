import type { CollectionConfig } from 'payload'
import { authenticatedStaff, auctionDelete, auctionWrite } from '@/access/roles'
import { governanceFields } from '@/fields/governance'
import { governBeforeChange } from '@/hooks/governance'
import { revalidatePublicAfterChange } from '@/hooks/revalidate-public'

export const Auctions: CollectionConfig = {
  slug: 'auctions', access: { create: auctionWrite, read: authenticatedStaff, update: auctionWrite, delete: auctionDelete }, versions: { drafts: true }, hooks: { beforeChange: [governBeforeChange], afterChange: [revalidatePublicAfterChange] }, admin: { useAsTitle: 'stableKey' },
  fields: [
    { name: 'group', type: 'relationship', relationTo: 'groups', required: true }, { name: 'scheduledAt', type: 'date', required: true, index: true },
    // Keep this distinct from Payload's draft `_status` field. `status` would
    // collide in generated PostgreSQL enum names when drafts are enabled.
    { name: 'auctionStatus', type: 'select', required: true, options: ['scheduled', 'in_progress', 'completed', 'postponed', 'cancelled'] },
    { name: 'publicVenueLabel', type: 'text', localized: true }, { name: 'branch', type: 'relationship', relationTo: 'branches' },
    { name: 'lastUpdatedAt', type: 'date', required: true }, { name: 'correctionText', type: 'textarea', localized: true }, { name: 'originalScheduledAt', type: 'date' },
    { name: 'freshnessThresholdMinutes', type: 'number', required: true, defaultValue: 60, min: 1 }, { name: 'verifiedContactAvailable', type: 'checkbox', defaultValue: false }, { name: 'publiclyVisibleUntil', type: 'date' }, ...governanceFields,
  ],
}
