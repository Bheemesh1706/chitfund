export type LegalNode = { kind: 'h2' | 'p'; text: string } | { kind: 'ul'; items: string[] }

/** Parses a legal body: `## ` heading, consecutive `- ` lines make a list (a blank line ends it), any other line is a paragraph. Plain text only. */
export function parseLegalBody(body: string): LegalNode[] {
  const nodes: LegalNode[] = []
  let list: string[] | null = null
  for (const raw of body.split('\n')) {
    const line = raw.trim()
    if (line.startsWith('- ')) {
      if (!list) { list = []; nodes.push({ kind: 'ul', items: list }) }
      list.push(line.slice(2))
      continue
    }
    list = null
    if (line.startsWith('## ')) nodes.push({ kind: 'h2', text: line.slice(3) })
    else if (line) nodes.push({ kind: 'p', text: line })
  }
  return nodes
}
