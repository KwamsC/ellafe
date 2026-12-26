import type { GlobalConfig } from 'payload'

import { adminOnly } from '@/access/adminOnly'
import { revalidateHomepageIntro } from './hooks/revalidateHomepageIntro'

export const HomepageIntro: GlobalConfig = {
  slug: 'homepageIntro',
  label: 'Homepage Intro',
  access: {
    read: () => true,
    update: adminOnly,
  },
  fields: [
    {
      name: 'enabled',
      type: 'checkbox',
      label: 'Show cinematic opening',
      defaultValue: true,
      admin: {
        description:
          'Plays once per browser session on the homepage, then dissolves into the existing hero. Turn off to go straight to the page.',
      },
    },
    {
      name: 'video',
      type: 'upload',
      relationTo: 'media',
      label: 'Opening film',
      filterOptions: {
        mimeType: { contains: 'video' },
      },
      admin: {
        description:
          'Optional. Upload a short muted H.264 MP4 in Media, then choose it here. MOV/HEVC files are skipped in favour of the optimized homepage film.',
        condition: (_, siblingData) => siblingData?.enabled !== false,
      },
    },
    {
      name: 'poster',
      type: 'upload',
      relationTo: 'media',
      label: 'Poster image',
      filterOptions: {
        mimeType: { contains: 'image' },
      },
      admin: {
        description: 'Optional still shown while the film loads.',
        condition: (_, siblingData) => siblingData?.enabled !== false,
      },
    },
    {
      name: 'wordmark',
      type: 'text',
      label: 'Wordmark',
      defaultValue: "ELLA'FÉ",
      admin: {
        description: 'Shown over the film. Leave empty to hide.',
        condition: (_, siblingData) => siblingData?.enabled !== false,
      },
    },
    {
      name: 'skipLabel',
      type: 'text',
      label: 'Skip label',
      defaultValue: 'Skip',
      admin: {
        condition: (_, siblingData) => siblingData?.enabled !== false,
      },
    },
  ],
  hooks: {
    afterChange: [revalidateHomepageIntro],
  },
}
