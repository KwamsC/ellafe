import type { Block } from 'payload'

import { anchorIdField } from '@/fields/anchorId'
import { link } from '@/fields/link'

export const WhatsIncluded: Block = {
  slug: 'whatsIncluded',
  interfaceName: 'WhatsIncludedBlock',
  labels: {
    plural: "What's Included",
    singular: "What's Included",
  },
  fields: [
    anchorIdField,
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Eyebrow',
      defaultValue: 'In the box',
      admin: {
        description: 'Short label above the heading. Shown in small capitals.',
      },
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Heading',
      required: true,
      defaultValue: "It's all in the details.",
    },
    {
      name: 'body',
      type: 'textarea',
      label: 'Body',
      defaultValue: 'Your handbag hook, protective pouch, microfibre cloth and instruction card.',
    },
    {
      name: 'media',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Image',
    },
    {
      name: 'items',
      type: 'array',
      label: 'Included items',
      labels: {
        plural: 'Items',
        singular: 'Item',
      },
      minRows: 1,
      maxRows: 6,
      required: true,
      admin: {
        initCollapsed: false,
      },
      defaultValue: [
        {
          title: 'Handbag hook',
          body: 'The piece that gives your bag a place of its own.',
        },
        {
          title: 'Protective pouch',
          body: 'A soft home for the hook between evenings out.',
        },
        {
          title: 'Microfibre cloth',
          body: 'A small cloth to keep the finish quietly polished.',
        },
        {
          title: 'Instruction card',
          body: 'A simple guide, so the first clip feels effortless.',
        },
      ],
      fields: [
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
      ],
    },
    {
      name: 'enableLink',
      type: 'checkbox',
      label: 'Show button',
      defaultValue: false,
    },
    link({
      appearances: false,
      overrides: {
        admin: {
          condition: (_, siblingData) => Boolean(siblingData?.enableLink),
        },
      },
    }),
  ],
}
