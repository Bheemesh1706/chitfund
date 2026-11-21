import type { PublicLocale } from '@/server/route-registry'

/** Customer labels for the stored plan goal and comfort values. Tamil is unreviewed (see the content ledger). */
const goals = {
  'monthly-savings': { en: 'Monthly savings', ta: 'மாதாந்திர சேமிப்பு' },
  'planned-expense': { en: 'Planned expense', ta: 'திட்டமிட்ட செலவு' },
  general: { en: 'General planning', ta: 'பொதுத் திட்டமிடல்' },
} as const
const comforts = {
  starting: { en: 'Starting', ta: 'தொடக்கம்' },
  regular: { en: 'Regular', ta: 'வழக்கமான' },
  flexible: { en: 'Flexible', ta: 'நெகிழ்வான' },
} as const

export const goalLabel = (goal: string, locale: PublicLocale): string => (goals as Record<string, { en: string; ta: string }>)[goal]?.[locale] ?? goal
export const comfortLabel = (comfort: string, locale: PublicLocale): string => (comforts as Record<string, { en: string; ta: string }>)[comfort]?.[locale] ?? comfort
