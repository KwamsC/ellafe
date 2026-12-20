import { getServerSideURL } from '@/utilities/getURL'

import { escapeHtml, renderEmail } from './layout'

export function forgotPasswordSubject(): string {
  return "Reset your Ella'Fé password"
}

export function forgotPasswordHTML(token: string): string {
  const resetURL = `${getServerSideURL()}/reset-password?token=${encodeURIComponent(token)}`

  return renderEmail({
    bodyHtml: `
      <p style="margin:0 0 16px;">We received a request to reset the password for your Ella’Fé account.</p>
      <p style="margin:0;">The link expires in one hour. If you did not ask for this, you can ignore this email and your password will stay the same.</p>
    `,
    cta: {
      href: resetURL,
      label: 'Reset password',
    },
    footnote: `Or copy this link into your browser:<br /><a href="${escapeHtml(resetURL)}" style="color:#482d10;">${escapeHtml(resetURL)}</a>`,
    preheader: 'Use this link to choose a new password. It expires in one hour.',
    title: 'Reset your password',
  })
}
