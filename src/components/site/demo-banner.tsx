export function DemoBanner({ message }: { message?: string }) {
  return <aside className="demo-banner" data-qa="shell-demo-banner" aria-label="Demonstration website notice">
    {message || 'Demonstration website — sample content; no live applications.'}
  </aside>
}
