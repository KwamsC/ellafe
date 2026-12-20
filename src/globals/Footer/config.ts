import type { GlobalConfig } from 'payload'

import { adminOnly } from '@/access/adminOnly'
import { link } from '@/fields/link'
import { revalidateFooter } from './hooks/revalidateFooter'

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: {
    read: () => true,
    update: adminOnly,
  },
  fields: [
    {
      name: 'brandStatement',
      type: 'textarea',
      label: 'Brand statement',
      admin: {
        description: 'Short line shown under the logo. Leave empty to hide.',
      },
    },
    {
      name: 'navItems',
      type: 'array',
      label: 'Navigation',
      fields: [
        link({
          appearances: false,
        }),
      ],
      maxRows: 6,
      admin: {
        initCollapsed: true,
        description: 'Primary footer links such as Shop, Our Story, and Contact.',
        components: {
          RowLabel: '@/globals/Footer/RowLabel#RowLabel',
        },
      },
    },
    {
      name: 'legalItems',
      type: 'array',
      label: 'Legal and service links',
      fields: [
        link({
          appearances: false,
        }),
      ],
      maxRows: 8,
      admin: {
        initCollapsed: true,
        description:
          'Shipping, returns, privacy, and terms. Only add links for pages that exist.',
        components: {
          RowLabel: '@/globals/Footer/RowLabel#RowLabel',
        },
      },
    },
    {
      name: 'socialItems',
      type: 'array',
      label: 'Social links',
      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          options: [
            { label: 'Instagram', value: 'instagram' },
            { label: 'Facebook', value: 'facebook' },
            { label: 'Pinterest', value: 'pinterest' },
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'TikTok', value: 'tiktok' },
          ],
        },
        {
          name: 'url',
          type: 'text',
          required: true,
          label: 'URL',
        },
      ],
      maxRows: 6,
      admin: {
        initCollapsed: true,
        description: 'Optional social profiles. Leave empty to hide.',
      },
    },
  ],
  hooks: {
    afterChange: [revalidateFooter],
  },
}
