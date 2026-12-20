import type { BeforeEmail } from '@payloadcms/plugin-form-builder/types'

import { renderEmail } from './layout'

export const brandFormEmails: BeforeEmail = (emails) => {
  return emails.map((email) => ({
    ...email,
    html: renderEmail({
      bodyHtml: email.html,
      preheader: email.subject,
      title: email.subject || "Message from Ella'Fé",
    }),
  }))
}
