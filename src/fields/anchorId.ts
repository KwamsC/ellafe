import type { Field } from 'payload'

export const anchorIdField: Field = {
  name: 'anchorId',
  type: 'text',
  label: 'Anchor ID',
  admin: {
    description:
      'Optional. Lets header or button links jump to this section, for example how-it-works. Use lowercase letters, numbers and hyphens.',
  },
  validate: (value: unknown) => {
    if (!value) return true
    if (typeof value !== 'string') return 'Enter a valid anchor ID.'
    return /^[a-z][a-z0-9-]*$/.test(value) || 'Use lowercase letters, numbers and hyphens.'
  },
}
