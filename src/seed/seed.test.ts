import { describe, expect, it } from 'vitest'
import { createFixtures, createGlobalFixtures, REMOVED_SAMPLE_AUCTION_KEYS } from './fixtures'
import { checkContentPolicy } from '../server/content-policy'
import { seedMockContent, type SeedAdapter } from './seed'
import { createPayloadSeedAdapter } from './payload-adapter'

function memoryAdapter(): { adapter: SeedAdapter; rows: Map<string, { id: string; stableKey: string; data: Record<string, unknown>; upload?: { name: string; mimetype: string; size: number; data: Buffer } }>; globalWrites: string[] } {
  const rows = new Map<string, { id: string; stableKey: string; data: Record<string, unknown>; upload?: { name: string; mimetype: string; size: number; data: Buffer } }>()
  const globalWrites: string[] = []
  return { rows, globalWrites, adapter: {
    async findByStableKey(collection, stableKey) { const row = rows.get(`${collection}:${stableKey}`); return row ? { id: row.id, stableKey: row.stableKey } : null },
    async create(collection, data, upload) { const stableKey = String(data.stableKey); const row = { id: `${collection}-${stableKey}`, stableKey, data, upload }; rows.set(`${collection}:${stableKey}`, row); return row },
    async update(collection, id, data, upload) { const stableKey = String(data.stableKey); const row = { id, stableKey, data, upload }; rows.set(`${collection}:${stableKey}`, row); return row },
    async removeByStableKeys(collection, stableKeys) { let removed = 0; for (const key of stableKeys) if (rows.delete(`${collection}:${key}`)) removed += 1; return removed },
    async updateGlobal(slug) { globalWrites.push(slug) },
  } }
}

describe('mock seed', () => {
  const referenceTime = '2026-09-19T04:30:00.000Z'
  it('creates fixed bilingual fixtures with no auction fixtures and never raw placeholders', () => {
    const fixtures = createFixtures(referenceTime)
    expect(fixtures.filter((fixture) => fixture.collection === 'pages')).toHaveLength(16)
    expect(fixtures.filter((fixture) => fixture.collection === 'faqs')).toHaveLength(6)
    expect(fixtures.filter((fixture) => fixture.collection === 'plans')).toHaveLength(10)
    expect(fixtures.filter((fixture) => fixture.collection === 'groups')).toHaveLength(10)
    expect(fixtures.filter((fixture) => fixture.collection === 'auctions')).toHaveLength(0)
    expect(fixtures.every((fixture) => fixture.data.isMock === true && fixture.data.approvedForPreview === true && fixture.data.publicationTarget === 'preview')).toBe(true)
    expect(JSON.stringify(fixtures)).not.toContain('[[PLACEHOLDER:')
  })
  it('upserts by stable key and preserves counts and relationship resolution on a second run', async () => {
    const memory = memoryAdapter()
    const first = await seedMockContent({ appEnv: 'preview', mockSeedEnabled: true, referenceTime, getAdapter: async () => memory.adapter })
    const second = await seedMockContent({ appEnv: 'preview', mockSeedEnabled: true, referenceTime, getAdapter: async () => memory.adapter })
    expect(first.created).toBe(first.totalFixtures)
    expect(second.created).toBe(0)
    expect(second.updated).toBe(first.totalFixtures)
    expect(second.stableKeys).toEqual(first.stableKeys)
    expect(memory.globalWrites).toEqual(['site-settings', 'navigation', 'site-settings', 'navigation'])
    const media = memory.rows.get('media:media:preview-emblem-metadata')
    expect(media?.upload).toMatchObject({ name: 'preview-media-fixture.png', mimetype: 'image/png', size: 70 })
    expect(media?.upload?.data).toBeInstanceOf(Buffer)
    expect(media?.upload?.data.length).toBe(media?.upload?.size)
  })
  it('removes old sample auction rows on reseed and leaves real auctions alone', async () => {
    const memory = memoryAdapter()
    for (const key of REMOVED_SAMPLE_AUCTION_KEYS) await memory.adapter.create('auctions', { stableKey: key }, undefined)
    await memory.adapter.create('auctions', { stableKey: 'auction:owner-entered' }, undefined)
    const result = await seedMockContent({ appEnv: 'preview', mockSeedEnabled: true, referenceTime, getAdapter: async () => memory.adapter })
    expect(result.removed).toBe(8)
    expect([...memory.rows.keys()].filter((key) => key.startsWith('auctions:'))).toEqual(['auctions:auction:owner-entered'])
    expect(result.stableKeys.filter((key) => key.startsWith('auctions:'))).toEqual([])
  })
  it('rejects production before adapter creation', async () => {
    let requestedAdapter = false
    await expect(seedMockContent({ appEnv: 'production', mockSeedEnabled: false, referenceTime, getAdapter: async () => { requestedAdapter = true; throw new Error('must not run') } })).rejects.toThrow('prohibited')
    expect(requestedAdapter).toBe(false)
  })
  it('issues Payload Local API media requests with a valid file on create and repeat update', async () => {
    const calls: Record<string, unknown>[] = []
    const payload = {
      async find() { return { docs: [] } },
      async create(args: Record<string, unknown>) { calls.push(args); return { id: 'media-1', stableKey: 'media:preview-emblem-metadata' } },
      async update(args: Record<string, unknown>) { calls.push(args); return { id: 'media-1', stableKey: 'media:preview-emblem-metadata' } },
      async delete() { return { docs: [] } },
      async updateGlobal() {},
    }
    const fixture = createFixtures(referenceTime).find((item) => item.collection === 'media')!
    const adapter = createPayloadSeedAdapter(payload)
    await adapter.create('media', fixture.data, fixture.upload)
    await adapter.update('media', 'media-1', fixture.data, fixture.upload)
    expect(calls).toHaveLength(4)
    expect(calls.map((call) => call.locale)).toEqual(['en', 'ta', 'en', 'ta'])
    const uploadCalls = calls.filter((call) => call.file)
    expect(uploadCalls).toHaveLength(2)
    for (const call of uploadCalls) {
      expect(call).toMatchObject({ collection: 'media', context: { skipPublicRevalidation: true }, draft: true, locale: 'en', overrideAccess: true, file: { name: 'preview-media-fixture.png', mimetype: 'image/png', size: 70 } })
      const upload = call.file as { data: Buffer; size: number }
      expect(upload.data).toBeInstanceOf(Buffer)
      expect(upload.data.length).toBe(upload.size)
    }
  })

  it('writes localized array values one locale at a time', async () => {
    const calls: Record<string, unknown>[] = []
    const payload = {
      async find() { return { docs: [] } },
      async create(args: Record<string, unknown>) { calls.push(args); return { id: 'branch-1', stableKey: 'branch:thiruverkadu-preview' } },
      async update(args: Record<string, unknown>) { calls.push(args); return { id: 'branch-1', stableKey: 'branch:thiruverkadu-preview' } },
      async delete() { return { docs: [] } },
      async updateGlobal() {},
    }
    const fixture = createFixtures(referenceTime).find((item) => item.collection === 'branches')!
    await createPayloadSeedAdapter(payload).create('branches', fixture.data)
    expect(calls).toHaveLength(2)
    expect(calls[0]).toMatchObject({ locale: 'en', data: { addressLines: [{ line: 'Shop No. 6, Commercial Building' }, { line: 'VGN Temple Town, Sivan Kovil Street' }, { line: 'Thiruverkadu, Chennai – 600077' }] } })
    expect(calls[1]).toMatchObject({ locale: 'ta', data: { addressLines: [{ line: 'கடை எண்.6, வணிக வளாகம்' }, { line: 'VGN டெம்பிள் டவுன், சிவன் கோவில் தெரு' }, { line: 'திருவேற்காடு, சென்னை – 600077' }] } })
  })

  it('applies the owner-confirmed contact, plan-term and privacy facts', () => {
    const fixtures = createFixtures(referenceTime)
    const branch = fixtures.find((item) => item.collection === 'branches')!.data as Record<string, unknown>
    expect(branch).toMatchObject({ phone: '+91 97901 93052', email: 'devikarumariamman.chit@gmail.com', contactStatus: 'verified', directionsStatus: 'available', directionsUrl: 'https://maps.app.goo.gl/WvPpFNKZD6A5xLAB7' })
    expect(JSON.stringify(branch.openingHours)).toContain('Monday to Saturday, 10:00 am to 7:00 pm; closed on Sunday')
    for (const plan of fixtures.filter((item) => item.collection === 'plans')) {
      const data = plan.data as Record<string, { en: string }>
      expect(data.groupSize.en).toBe('20 members per group')
      expect(data.duration.en).toContain('20 months')
      expect(data.commissionCharges.en).toContain('5% of the chit value')
      expect(data.securityEligibility.en).toMatch(/Aadhaar and PAN.*guarantor.*promissory note/)
      expect(data.auctionMethod.en).toMatch(/office and online.*varies by group/)
      expect(data).not.toHaveProperty('latePaymentImplications')
    }
    const publicText = JSON.stringify(fixtures.filter((item) => ['pages', 'plans', 'faqs', 'branches'].includes(item.collection)).map((item) => ({ ...item.data, approvalNotes: undefined, sourceReference: undefined })))
    expect(publicText).not.toMatch(/penalt|Balamurugan|wa\.me|licensed by/i)
  })

  it('opens exactly the ₹1 lakh, ₹3 lakh and ₹20 lakh groups for December 2026 and leaves seven plans with no open group', () => {
    const fixtures = createFixtures(referenceTime)
    const open = fixtures.filter((item) => item.collection === 'groups' && item.data.enrollmentStatus === 'seats_available')
    expect(open.map((item) => item.relationKeys?.plan.stableKey)).toEqual(['plan:sample-1', 'plan:sample-3', 'plan:sample-10'])
    expect(open.every((item) => item.data.startsOn === '2026-11-30T18:30:00.000Z')).toBe(true)
    const plans = fixtures.filter((item) => item.collection === 'plans')
    const closed = plans.filter((item) => JSON.stringify(item.data.summary).includes('No group is open for this plan at present.'))
    expect(closed).toHaveLength(7)
    expect(closed.map((item) => item.stableKey)).not.toEqual(expect.arrayContaining(['plan:sample-1', 'plan:sample-3', 'plan:sample-10']))
    expect(JSON.stringify(plans.map((item) => [item.data.name, item.data.summary, item.data.enquiryContext]))).not.toMatch(/example|உதாரண|Example only/i)
    expect(JSON.stringify(plans.filter((item) => ['plan:sample-1', 'plan:sample-3', 'plan:sample-10'].includes(item.stableKey)).map((item) => item.data.frequency))).toContain('₹1,00,000 monthly')
    expect(JSON.stringify(fixtures.filter((item) => item.collection === 'groups'))).not.toMatch(/seatsLeft|seatCount|seats_left/i)
  })
  it('publishes only the owner-attested trust claims and none of the blocked ones', () => {
    const fixtures = createFixtures(referenceTime)
    const text = JSON.stringify(fixtures.filter((item) => ['pages', 'faqs'].includes(item.collection)).map((item) => item.data))
    expect(text).toContain('Family chit tradition since 2000')
    expect(text).toContain('500+ customers')
    expect(text).not.toMatch(/\bno defaulters?\b|no-defaulter|two weeks|2-week|settlement within|licensed by|is licensed/i)
  })
  it('marks Tamil and legal review approved on every record and global (D-082, D-083) and leaves publisher approval and isMock unchanged', () => {
    const fixtures = createFixtures(referenceTime)
    expect(fixtures.length).toBeGreaterThan(0)
    for (const item of fixtures) {
      expect(item.data.tamilReviewStatus, item.stableKey).toBe('approved')
      expect(item.data.legalReviewStatus, item.stableKey).toBe('approved')
      if (item.collection === 'media') continue
      expect(item.data.publisherApproval, item.stableKey).toBe('pending')
      expect(item.data.isMock, item.stableKey).toBe(true)
    }
    for (const global of createGlobalFixtures()) {
      expect(global.data.tamilReviewStatus, global.slug).toBe('approved')
      expect(global.data.legalReviewStatus, global.slug).toBe('approved')
    }
  })
  it('names the Grievance Officer with company contacts only in the privacy and grievance drafts', () => {
    const legal = createFixtures(referenceTime).filter((item) => item.collection === 'legal-documents')
    for (const kind of ['privacy', 'grievance']) {
      const body = JSON.stringify(legal.find((item) => item.stableKey === `legal:${kind}`)!.data.body)
      expect(body).toContain('Grievance Officer: P Balamurugan')
      expect(body).toContain('+91 97901 93052')
      expect(body).toContain('devikarumariamman.chit@gmail.com')
      expect(body).toContain('குறைதீர் அலுவலர்')
    }
    for (const kind of ['terms', 'accessibility', 'regulatory-disclosures']) expect(JSON.stringify(legal.find((item) => item.stableKey === `legal:${kind}`)!.data.body)).not.toContain('Balamurugan')
  })

  const customerFields: Record<string, readonly string[]> = {
    pages: ['title', 'description', 'blocks'],
    plans: ['name', 'summary', 'frequency', 'duration', 'groupSize', 'auctionMethod', 'commissionCharges', 'securityEligibility', 'enquiryContext'],
    faqs: ['question', 'answer', 'category'],
    branches: ['name', 'locality', 'addressLines', 'openingHours'],
    'legal-documents': ['title', 'body'],
  }
  const customerText = (fixtures: ReturnType<typeof createFixtures>) => Object.entries(customerFields).flatMap(([collection, fields]) => fixtures.filter((item) => item.collection === collection).map((item) => ({ key: item.stableKey, text: JSON.stringify(fields.map((field) => item.data[field])) })))
  it('keeps internal workflow and evidence-status wording out of every customer-facing fixture string, English and Tamil', () => {
    const internal = /owner[- ]supplied|owner draft|\bdraft\b|awaiting|\bawait|pending|publication approval|source-backed|workflow|evidence|attest|confirmed by the owner|verification|\bsample\b|preview|வரைவு|உரிமையாளர் வழங்கிய|நிலுவையில்|மாதிரி உள்ளடக்கம்|முன்னோட்டம்/i
    // The owner-approved sanction sentences (D-080) use the word "pending" about the company's own application; that is public status, not workflow wording.
    const approvedSanctionStatus = /Our application for sanction under the Chit Funds Act, 1982 is pending\.|சீட்டு நிதிச் சட்டம், 1982-ன் கீழ் அனுமதிக்கான எங்கள் விண்ணப்பம் நிலுவையில் உள்ளது\./g
    for (const { key, text } of customerText(createFixtures(referenceTime))) expect(text.replace(approvedSanctionStatus, ''), key).not.toMatch(internal)
  })
  it('keeps the blocked claims off every customer-facing fixture string', () => {
    const blocked = /25 years|more than 25|transparent auction|trusted by|\blicensed\b(?! to)|no defaulters?|two[- ]weeks?|2[- ]week/i
    for (const { key, text } of customerText(createFixtures(referenceTime))) expect(text.replace(/not a chit-fund licence/gi, ''), key).not.toMatch(blocked)
  })
  it('gives all five legal pages a bilingual first draft that stays pending, with markers for unknown facts', () => {
    const legal = createFixtures(referenceTime).filter((item) => item.collection === 'legal-documents')
    expect(legal.map((item) => item.data.kind)).toEqual(['privacy', 'terms', 'grievance', 'accessibility', 'regulatory-disclosures'])
    const markers = (value: string) => value.match(/\[\[(?:CA|Owner) to confirm: [^\]]+\]\]/g) ?? []
    for (const item of legal) {
      const body = item.data.body as { en: string; ta: string }
      expect(item.data.documentStatus, item.stableKey).toBe('pending')
      expect(item.data.publisherApproval, item.stableKey).toBe('pending')
      expect(item.data.tamilReviewStatus, item.stableKey).toBe('approved')
      expect(body.en.length, item.stableKey).toBeGreaterThan(200)
      expect(/[\u0B80-\u0BFF]/.test(body.ta), item.stableKey).toBe(true)
      expect(markers(body.ta), item.stableKey).toEqual(markers(body.en))
      expect(body.en.replace(/\[\[[^\]]*\]\]/g, ''), item.stableKey).not.toContain('[[')
    }
    const body = (kind: string) => (legal.find((item) => item.stableKey === `legal:${kind}`)!.data.body as { en: string }).en
    expect(body('privacy')).toMatch(/Digital Personal Data Protection Act, 2023/)
    expect(body('privacy')).toMatch(/6 months/)
    expect(body('privacy')).toMatch(/access|summary/i)
    expect(body('terms')).toMatch(/indicative/)
    expect(body('terms')).toMatch(/only at our office/)
    expect(body('accessibility')).toMatch(/WCAG\) 2\.1, level AA/)
    expect(body('accessibility')).toContain('reply within 7 working days.')
    expect(body('accessibility')).toContain('Last updated: 28 November 2026')
    const regulatory = body('regulatory-disclosures')
    for (const fact of ['U64990TN2025PTC186839', 'Shop No. 6', 'Chit Funds Act, 1982', '5% of the chit value']) expect(regulatory).toContain(fact)
    expect(regulatory).toContain('Shop No. 6, Commercial Building, VGN Temple Town, Sivan Kovil Street, Thiruverkadu, Chennai – 600077')
    expect(regulatory).toContain('Tamil Nadu Chit Funds Rules, 1984')
    expect(regulatory).toContain('Our application for sanction under the Chit Funds Act, 1982 is pending.')
    expect(regulatory).toContain('Sanction for individual chit groups will be listed here once granted.')
    expect(regulatory).toContain('Sub-Registrar Office, Saidapet, 537 Fanepet, Nandanam, Chennai, Tamil Nadu 600035')
    expect(regulatory).toContain('Date of last review: 27 November 2026')
    // The CIN is a Companies Act registration, not chit sanction or registration.
    expect(regulatory).not.toMatch(/registration (?:no|number)\.?\s*[:\-]?\s*\d/i)
    expect(regulatory).not.toMatch(/registered (?:and )?sanctioned|sanctioned under|licensed/i)
    expect(regulatory.split('## Chit fund registration and sanction')[1]).not.toContain('U64990TN2025PTC186839')
  })

  it('leaves no CA or owner confirmation marker in the legal drafts (D-080, D-084)', () => {
    const legal = createFixtures(referenceTime).filter((item) => item.collection === 'legal-documents')
    for (const item of legal) {
      const body = item.data.body as { en: string; ta: string }
      for (const locale of ['en', 'ta'] as const) expect(body[locale], `${item.stableKey} ${locale}`).not.toContain('CA to confirm')
    }
    for (const item of legal) {
      const body = item.data.body as { en: string; ta: string }
      for (const locale of ['en', 'ta'] as const) expect(body[locale], `${item.stableKey} ${locale}`).not.toMatch(/\[\[|(Owner|CA) to confirm/)
    }
    const production = legal.map((item) => ({ collection: item.collection, stableKey: item.stableKey, data: { ...item.data, isMock: false, publicationTarget: 'production', owner: 'content-owner', sourceReference: 'approved source', publisherApproval: 'approved', tamilReviewStatus: 'approved', legalReviewStatus: 'approved' } }))
    expect(checkContentPolicy(production, 'production', new Date(referenceTime)).filter((issue) => issue.code === 'unresolved-confirmation-marker')).toEqual([])
  })

  it('carries the owner-approved wording in English and Tamil, and the same three last-updated dates', () => {
    const legal = createFixtures(referenceTime).filter((item) => item.collection === 'legal-documents')
    const text = (kind: string, locale: 'en' | 'ta') => (legal.find((item) => item.stableKey === `legal:${kind}`)!.data.body as Record<string, string>)[locale]
    expect(text('privacy', 'en')).toContain('We may share it only when the law requires us to, for example with a court, the Registrar of Chits, or another authority with legal power to ask for it.')
    expect(text('privacy', 'en')).toContain('Your information is stored on secure cloud servers in Singapore.')
    expect(text('privacy', 'en')).toContain('We will reply within 30 days.')
    expect(text('privacy', 'en')).toContain('you may complain to the Data Protection Board of India online through its official website')
    expect(text('terms', 'en')).toContain('Courts in Chennai, Tamil Nadu have exclusive jurisdiction over any dispute about them.')
    expect(text('grievance', 'en')).toContain('We acknowledge every complaint within 2 working days and aim to resolve it within 30 days.')
    expect(text('privacy', 'en')).toContain('Last updated: 27 November 2026')
    expect(text('terms', 'en')).toContain('Last updated: 27 November 2026')
    expect(text('privacy', 'ta')).toContain('27 நவம்பர் 2026')
    expect(text('terms', 'ta')).toContain('27 நவம்பர் 2026')
    expect(text('regulatory-disclosures', 'ta')).toContain('27 நவம்பர் 2026')
    // Company name on the signboard (Tamil) is used, not a translation.
    expect(text('terms', 'ta')).toContain('ஸ்ரீ தேவி கருமாரி அம்மன் சிட் ஃபண்ட்ஸ் பிரைவேட் லிமிடெட்')
  })

  it('seeds the chit-sanction switch off and keeps the December group data in the database (D-081)', () => {
    expect(createGlobalFixtures().find((item) => item.slug === 'site-settings')!.data).toMatchObject({ chitSanctionGranted: false })
    const open = createFixtures(referenceTime).filter((item) => item.collection === 'groups' && item.data.enrollmentStatus === 'seats_available')
    expect(open).toHaveLength(3)
  })
})
