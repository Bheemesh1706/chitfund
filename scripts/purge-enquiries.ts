/** Deletes enquiries older than 6 months (D-058). Run on a schedule in production: `pnpm enquiries:purge`. */
async function main() {
  const [{ default: config }, { getPayload }, { purgeExpiredEnquiries }] = await Promise.all([
    import(`${process.cwd()}/src/payload.config.ts`), import('payload'), import(`${process.cwd()}/src/server/enquiry-retention.ts`),
  ])
  const payload = await getPayload({ config })
  try {
    const result = await purgeExpiredEnquiries(payload as never)
    console.info(JSON.stringify({ event: 'enquiry_purge_completed', ...result }))
    if (result.failed) throw new Error(`${result.failed} expired enquiries could not be deleted`)
  } finally {
    await payload.destroy()
  }
}

try {
  await main()
  process.exit(0)
} catch (error) {
  console.error(error instanceof Error ? error.message : 'enquiry purge failed')
  process.exit(1)
}
