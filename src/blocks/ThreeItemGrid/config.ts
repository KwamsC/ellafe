import type { Block } from 'payload'

import {
  AlignFeature,
  FixedToolbarFeature,
  HeadingFeature,
  InlineToolbarFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

import { anchorIdField } from '@/fields/anchorId'

export const ThreeItemGrid: Block = {
  slug: 'threeItemGrid',
  fields: [
    anchorIdField,
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Eyebrow',
      defaultValue: 'The collection',
      admin: {
        description: 'Short label above the heading. Shown in small capitals.',
      },
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Heading',
      defaultValue: 'Find your finish.',
    },
    {
      name: 'body',
      type: 'textarea',
      label: 'Body',
      defaultValue: 'Three quiet finishes, each made to sit beautifully beside the bag you already love.',
    },
    {
      name: 'ctaLabel',
      type: 'text',
      label: 'Card link label',
      defaultValue: 'View finish',
      admin: {
        description: 'Shown under each product. Leave empty to hide.',
      },
    },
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
        description: 'Optional fallback text above the grid. Used only when Heading is empty.',
        condition: (_, siblingData) => !siblingData?.heading,
      },
    },
    {
      name: 'layout',
      type: 'select',
      label: 'Layout',
      defaultValue: 'equal',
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
      admin: {
        hidden: true,
      },
    },
    {
      name: 'products',
      type: 'relationship',
      admin: {
        isSortable: true,
        description: 'Show one to three products, in the order they should appear.',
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
