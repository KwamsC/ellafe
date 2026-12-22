import type { Block } from 'payload'

import { anchorIdField } from '@/fields/anchorId'

export const HowItWorks: Block = {
  slug: 'howItWorks',
  interfaceName: 'HowItWorksBlock',
  labels: {
    plural: 'How It Works',
    singular: 'How It Works',
  },
  fields: [
    anchorIdField,
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Eyebrow',
      defaultValue: 'How it works',
      admin: {
        description: 'Short label above the heading. Shown in small capitals.',
      },
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Heading',
      required: true,
      defaultValue: 'Where does your bag go?',
    },
    {
      name: 'body',
      type: 'textarea',
      label: 'Body',
      defaultValue: "The floor? The chair beside you? Your lap? There's a better place for it.",
    },
    {
      name: 'steps',
      type: 'array',
      label: 'Steps',
      labels: {
        plural: 'Steps',
        singular: 'Step',
      },
      minRows: 2,
      maxRows: 5,
      required: true,
      admin: {
        description:
          'Two to five steps. On desktop the image changes as the visitor scrolls or taps a step. On mobile, visitors tap each step.',
        initCollapsed: false,
      },
      defaultValue: [
        {
          kicker: '01',
          title: 'Off the floor.',
          body: 'The floor, the spare chair, your lap. None of them were made for a handbag.',
        },
        {
          kicker: '02',
          title: 'By your side.',
          body: 'Clip the hook to the table edge. Your bag stays close, clean and within reach.',
        },
        {
          kicker: '03',
          title: 'Just where it belongs.',
          body: 'Take a seat. The rest of the evening can have your full attention.',
        },
      ],
      fields: [
        {
          name: 'kicker',
          type: 'text',
          label: 'Step label',
          admin: {
            description: 'Optional short label such as 01.',
          },
        },
        {
          name: 'title',
          type: 'text',
          label: 'Title',
          required: true,
        },
        {
          name: 'body',
          type: 'textarea',
          label: 'Body',
        },
        {
          name: 'media',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: 'Image',
        },
      ],
    },
  ],
}
