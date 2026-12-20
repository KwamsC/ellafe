import type { Block } from 'payload'

export const FeaturedProduct: Block = {
  slug: 'featuredProduct',
  interfaceName: 'FeaturedProductBlock',
  labels: {
    plural: 'Featured Products',
    singular: 'Featured Product',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Eyebrow',
      admin: {
        description: 'Optional short label above the product name.',
      },
    },
    {
      name: 'product',
      type: 'relationship',
      relationTo: 'products',
      required: true,
      label: 'Product',
    },
    {
      name: 'imagePosition',
      type: 'select',
      label: 'Image position',
      defaultValue: 'left',
      options: [
        { label: 'Left', value: 'left' },
        { label: 'Right', value: 'right' },
      ],
    },
  ],
}
