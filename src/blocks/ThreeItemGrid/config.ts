import type { Block } from 'payload'

import {
  AlignFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

export const ThreeItemGrid: Block = {
  slug: 'threeItemGrid',
  fields: [
    {
      name: 'text',
      type: 'richText',
      label: 'Text',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            HeadingFeature({ enabledHeadingSizes: ['h1', 'h2', 'h3', 'h4'] }),
            AlignFeature(),
            FixedToolbarFeature(),
            InlineToolbarFeature(),
          ]
        },
      }),
      admin: {
        description: 'Optional text above the grid. Use headings, paragraphs, and alignment.',
      },
    },
    {
      name: 'layout',
      type: 'select',
      label: 'Layout',
      defaultValue: 'featuredLeft',
      options: [
        {
          label: 'Featured left',
          value: 'featuredLeft',
        },
        {
          label: 'Featured right',
          value: 'featuredRight',
        },
        {
          label: 'Equal columns',
          value: 'equal',
        },
      ],
    },
    {
      name: 'products',
      type: 'relationship',
      admin: {
        isSortable: true,
        description: 'Show one to three products. A single product uses a featured layout.',
      },
      hasMany: true,
      label: 'Products to show',
      maxRows: 3,
      minRows: 1,
      relationTo: 'products',
    },
  ],
  interfaceName: 'ThreeItemGridBlock',
  labels: {
    plural: 'Three Item Grids',
    singular: 'Three Item Grid',
  },
}
