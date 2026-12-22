import type { Block } from 'payload'

import { anchorIdField } from '@/fields/anchorId'

export const LifestyleGallery: Block = {
  slug: 'lifestyleGallery',
  interfaceName: 'LifestyleGalleryBlock',
  labels: {
    plural: 'Lifestyle Galleries',
    singular: 'Lifestyle Gallery',
  },
  fields: [
    anchorIdField,
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Eyebrow',
      defaultValue: 'In good company',
      admin: {
        description: 'Short label above the heading. Shown in small capitals.',
      },
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Heading',
      required: true,
      defaultValue: 'For wherever life takes you.',
    },
    {
      name: 'body',
      type: 'textarea',
      label: 'Body',
      defaultValue: 'Coffee catch-ups. Dinner dates. Weekend escapes. One less thing to think about.',
    },
    {
      name: 'images',
      type: 'array',
      label: 'Images',
      labels: {
        plural: 'Images',
        singular: 'Image',
      },
      minRows: 1,
      maxRows: 5,
      required: true,
      admin: {
        description:
          'The first image is the large editorial photograph. Add one or two supporting images beside it.',
        initCollapsed: false,
      },
      fields: [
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
