'use client'

import { useMemo, useState } from 'react'
import { Input } from '@/components/ui/input'
import type { PublicFaq } from '@/server/public-support'

export function FaqSearch({ faqs }: { faqs: PublicFaq[] }) {
  const [query, setQuery] = useState('')
  const matches = useMemo(() => {
    const needle = query.trim().toLocaleLowerCase()
    return needle ? faqs.filter((faq) => `${faq.question} ${faq.answer}`.toLocaleLowerCase().includes(needle)) : faqs
  }, [faqs, query])
  return <section data-qa="faq-search"><label className="sr-only" htmlFor="faq-search-input">Search sample questions</label><Input id="faq-search-input" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search sample questions" /><p aria-live="polite" data-qa="faq-match-count">{matches.length} sample questions shown</p><div className="faq-list">{matches.map((faq) => <details className="faq-item" key={faq.id}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div>{matches.length === 0 ? <p className="empty-note">No matching sample questions. Try another search.</p> : null}</section>
}
