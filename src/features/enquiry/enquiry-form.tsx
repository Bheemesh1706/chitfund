'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

type Values = { name: string; contactPreference: 'phone' | 'whatsapp'; contactNumber: string; preferredLanguage: 'en'; purpose: 'general' | 'plan-details' | 'auction-information'; budget: string; locality: string; message: string; consent: boolean }
type Notice = { kind: 'rate' | 'spam' | 'unavailable'; body: string }
const initial = (): Values => ({ name: '', contactPreference: 'phone', contactNumber: '', preferredLanguage: 'en', purpose: 'general', budget: '', locality: '', message: '', consent: false })
const label: Record<keyof Values, string> = { name: 'Your name', contactPreference: 'Contact preference', contactNumber: 'Phone or WhatsApp number', preferredLanguage: 'Preferred language', purpose: 'Purpose', budget: 'Budget context (optional)', locality: 'Locality (optional)', message: 'Message (optional)', consent: 'Consent' }

export function EnquiryForm({ plan }: { plan?: { id: string; name: string; stableKey: string } }) {
  const [values, setValues] = useState<Values>(initial)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [notice, setNotice] = useState<Notice | null>(null)
  const [pending, setPending] = useState(false)
  const [success, setSuccess] = useState<{ reference: string; values: Values } | null>(null)
  const summaryRef = useRef<HTMLDivElement>(null)
  const successRef = useRef<HTMLDivElement>(null)
  const formStartedAt = useRef<number | null>(null)
  const consentVersion = 'preview-v1'
  const formId = useId()

  useEffect(() => { if (success) successRef.current?.focus(); else if (Object.keys(errors).length || notice) summaryRef.current?.focus() }, [success, errors, notice])
  const update = <K extends keyof Values>(key: K, value: Values[K]) => setValues((current) => ({ ...current, [key]: value }))
  const markFormStarted = () => { if (formStartedAt.current === null) formStartedAt.current = Date.now() }
  const errorId = (key: string) => `${formId}-${key}-error`
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return
    setPending(true); setErrors({}); setNotice(null)
    const requestId = crypto.randomUUID()
    try {
      // `planId` is the stable public plan key, never an internal Payload ID.
      const response = await fetch('/api/enquiries', { method: 'POST', headers: { 'content-type': 'application/json', 'idempotency-key': requestId }, body: JSON.stringify({ ...values, ...(plan ? { planId: plan.stableKey } : {}), consentVersion, submittedAt: formStartedAt.current ?? Date.now(), website: '' }) })
      const body = await response.json().catch(() => ({})) as { reference?: string; errors?: Record<string, string> }
      if (response.status === 201 && body.reference) { setSuccess({ reference: body.reference, values }); return }
      if (response.status === 422) { setErrors(body.errors ?? { form: 'Please review the highlighted fields.' }); return }
      if (response.status === 429) { setNotice({ kind: 'rate', body: 'Too many attempts were received. Please try again later.' }); return }
      if (response.status === 400 || response.status === 403) { setNotice({ kind: 'spam', body: 'We could not save this enquiry. Please review your details and try again.' }); return }
      setNotice({ kind: 'unavailable', body: 'The preview sink is temporarily unavailable. Please retry; your valid entries are still here.' })
    } catch { setNotice({ kind: 'unavailable', body: 'The preview sink is temporarily unavailable. Please retry; your valid entries are still here.' }) } finally { setPending(false) }
  }
  if (success) return <section className="enquiry-success" aria-live="polite" tabIndex={-1} ref={successRef} data-qa="enquiry-success"><Alert><AlertTitle>Preview enquiry saved</AlertTitle><AlertDescription>Reference: {success.reference}. This preview uses a protected test sink only; no branch message was sent.</AlertDescription></Alert><div className="support-actions"><Button type="button" variant="outline" onClick={() => { setValues(success.values); setSuccess(null) }}>Edit</Button><Button type="button" onClick={() => { setValues(initial()); setSuccess(null); setErrors({}); setNotice(null) }}>Start new</Button></div></section>
  return <form className="enquiry-form" onSubmit={submit} onFocus={markFormStarted} onPointerDown={markFormStarted} noValidate data-qa="enquiry-form"><p className="sample-label">Preview only — submitting does not contact the branch.</p>{plan ? <aside className="context-note" data-qa="enquiry-plan-context">Selected sample plan: {plan.name}. This is not eligibility or a recommendation.</aside> : <p className="support-reason" data-qa="enquiry-no-plan-context">No sample plan is selected.</p>}<div ref={summaryRef} tabIndex={-1} aria-live="assertive">{Object.keys(errors).length ? <Alert data-qa="enquiry-error-summary"><AlertTitle>Please review the form</AlertTitle><AlertDescription>Correct the marked fields and submit again.</AlertDescription></Alert> : null}{notice ? <Alert data-qa={`enquiry-${notice.kind}`}><AlertTitle>{notice.kind === 'unavailable' ? 'Preview temporarily unavailable' : 'Enquiry not saved'}</AlertTitle><AlertDescription>{notice.body}</AlertDescription></Alert> : null}</div><div className="enquiry-fields"><Field label="Your name" error={errors.name} id={`${formId}-name`}><Input id={`${formId}-name`} value={values.name} onChange={(e) => update('name', e.target.value)} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? errorId('name') : undefined} /></Field><Field label="Phone or WhatsApp number" error={errors.contactNumber} id={`${formId}-contactNumber`}><Input id={`${formId}-contactNumber`} inputMode="tel" value={values.contactNumber} onChange={(e) => update('contactNumber', e.target.value)} aria-invalid={Boolean(errors.contactNumber)} aria-describedby={errors.contactNumber ? errorId('contactNumber') : undefined} /></Field><Field label="Contact preference" error={errors.contactPreference} id={`${formId}-contactPreference`}><Select id={`${formId}-contactPreference`} value={values.contactPreference} onChange={(e) => update('contactPreference', e.target.value as Values['contactPreference'])}><option value="phone">Phone</option><option value="whatsapp">WhatsApp</option></Select></Field><Field label="Preferred language" error={errors.preferredLanguage} id={`${formId}-preferredLanguage`}><Select id={`${formId}-preferredLanguage`} value={values.preferredLanguage} onChange={(e) => update('preferredLanguage', e.target.value as Values['preferredLanguage'])}><option value="en">English</option></Select></Field><Field label="Purpose" error={errors.purpose} id={`${formId}-purpose`}><Select id={`${formId}-purpose`} value={values.purpose} onChange={(e) => update('purpose', e.target.value as Values['purpose'])}><option value="general">General information</option><option value="plan-details">Sample plan details</option><option value="auction-information">Auction information</option></Select></Field><Field label="Budget context (optional)" error={errors.budget} id={`${formId}-budget`}><Input id={`${formId}-budget`} value={values.budget} onChange={(e) => update('budget', e.target.value)} /></Field><Field label="Locality (optional)" error={errors.locality} id={`${formId}-locality`}><Input id={`${formId}-locality`} value={values.locality} onChange={(e) => update('locality', e.target.value)} /></Field><Field label="Message (optional)" error={errors.message} id={`${formId}-message`}><Textarea id={`${formId}-message`} value={values.message} onChange={(e) => update('message', e.target.value)} /></Field></div><label className="consent-field"><Input type="checkbox" checked={values.consent} onChange={(e) => update('consent', e.target.checked)} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? errorId('consent') : undefined} /> I consent to saving this preview enquiry in the protected test sink.</label>{errors.consent ? <p id={errorId('consent')} className="field-error">Consent is required.</p> : null}<Button type="submit" disabled={pending} aria-disabled={pending}>{pending ? 'Saving preview enquiry…' : 'Save preview enquiry'}</Button></form>
}

function Field({ label: fieldLabel, error, id, children }: { label: string; error?: string; id: string; children: React.ReactNode }) {
  const key = id.slice(id.lastIndexOf('-') + 1)
  return <div className="field"><Label htmlFor={id}>{fieldLabel}</Label>{children}{error ? <p id={`${id}-error`} className="field-error">Please provide a valid {label[key as keyof typeof label]?.toLocaleLowerCase() ?? 'value'}.</p> : null}</div>
}
