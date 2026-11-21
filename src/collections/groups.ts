import type { CollectionConfig } from 'payload'
import { authenticatedStaff, contentDelete, contentWrite } from '@/access/roles'
import { governanceFields } from '@/fields/governance'
import { governBeforeChange } from '@/hooks/governance'
import { revalidatePublicAfterChange } from '@/hooks/revalidate-public'

export const Groups: CollectionConfig = {
  slug: 'groups', access: { create: contentWrite, read: authenticatedStaff, update: contentWrite, delete: contentDelete }, versions: { drafts: true }, hooks: { beforeChange: [governBeforeChange], afterChange: [revalidatePublicAfterChange] }, admin: { useAsTitle: 'publicReference' },
  fields: [{ name: 'publicReference', type: 'text', required: true, unique: true }, { name: 'plan', type: 'relationship', relationTo: 'plans', required: true }, { name: 'publicStatus', type: 'select', required: true, options: ['sample', 'pending'] }, { name: 'displayAttributes', type: 'json' },
    // Open-group notice (D-061). Empty means the group is not shown as an open group. Staff change this in admin; a publisher republishes.
    { name: 'enrollmentStatus', type: 'select', options: [{ label: 'Seats available — call to join', value: 'seats_available' }, { label: 'Full', value: 'full' }], admin: { description: 'Leave empty if this group is not advertised as open. Set to Full when no seats remain.' } },
    { name: 'startsOn', type: 'date', admin: { date: { pickerAppearance: 'monthOnly', displayFormat: 'MMMM yyyy' }, description: 'Month the group starts. Shown publicly as month and year.' } }, ...governanceFields],
}
