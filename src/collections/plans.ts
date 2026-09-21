import type { CollectionConfig } from 'payload'
import { authenticatedStaff, contentDelete, contentWrite } from '@/access/roles'
import { governanceFields } from '@/fields/governance'
import { governBeforeChange } from '@/hooks/governance'
import { revalidatePublicAfterChange } from '@/hooks/revalidate-public'

export const Plans: CollectionConfig = {
  slug: 'plans', access: { create: contentWrite, read: authenticatedStaff, update: contentWrite, delete: contentDelete },
  versions: { drafts: true }, hooks: { beforeChange: [governBeforeChange], afterChange: [revalidatePublicAfterChange] }, admin: { useAsTitle: 'stableKey' },
  fields: [
    { name: 'name', type: 'text', required: true, localized: true },
    { name: 'goal', type: 'select', required: true, options: ['monthly-savings', 'planned-expense', 'general'] },
    { name: 'comfort', type: 'select', options: ['starting', 'regular', 'flexible'] },
    { name: 'summary', type: 'textarea', localized: true },
    { name: 'sampleStatus', type: 'select', required: true, defaultValue: 'sample', options: ['sample', 'pending'] },
    { name: 'frequency', type: 'text', localized: true }, { name: 'duration', type: 'text', localized: true },
    { name: 'groupSize', type: 'text', localized: true }, { name: 'auctionMethod', type: 'textarea', localized: true },
    { name: 'commissionCharges', type: 'textarea', localized: true }, { name: 'securityEligibility', type: 'textarea', localized: true },
    { name: 'latePaymentImplications', type: 'textarea', localized: true }, { name: 'agreementParticulars', type: 'textarea', localized: true },
    { name: 'enquiryContext', type: 'textarea', localized: true },
    ...governanceFields,
  ],
}
