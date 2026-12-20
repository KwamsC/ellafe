type LexicalNode = {
  text?: string
  children?: LexicalNode[]
  root?: LexicalNode
}

const walk = (node?: LexicalNode | null): string => {
  if (!node) return ''
  if (typeof node.text === 'string') return node.text
  if (Array.isArray(node.children)) return node.children.map(walk).filter(Boolean).join(' ')
  if (node.root) return walk(node.root)
  return ''
}

export const lexicalPlainText = (value: unknown): string => {
  if (!value) return ''
  if (typeof value === 'string') return value
  if (typeof value !== 'object') return ''
  return walk(value as LexicalNode).replace(/\s+/g, ' ').trim()
}
