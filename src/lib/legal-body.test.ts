import { describe, expect, it } from 'vitest'
import { parseLegalBody } from './legal-body'

describe('parseLegalBody', () => {
  it('turns headings, bullet runs and paragraphs into nodes without keeping markup', () => {
    expect(parseLegalBody('Intro line.\n\n## Heading\n\nGrievance Officer: A.\n- Phone: 1\n- Email: 2\n\nClosing <b>text</b>.')).toEqual([
      { kind: 'p', text: 'Intro line.' },
      { kind: 'h2', text: 'Heading' },
      { kind: 'p', text: 'Grievance Officer: A.' },
      { kind: 'ul', items: ['Phone: 1', 'Email: 2'] },
      { kind: 'p', text: 'Closing <b>text</b>.' },
    ])
  })
  it('returns nothing for an empty body', () => expect(parseLegalBody('  \n\n ')).toEqual([]))
})

describe('parseLegalBody lists', () => {
  it('keeps two bullet runs separated by a blank line as two lists', () => {
    expect(parseLegalBody('- a\n- b\n\n- c')).toEqual([{ kind: 'ul', items: ['a', 'b'] }, { kind: 'ul', items: ['c'] }])
  })
})
