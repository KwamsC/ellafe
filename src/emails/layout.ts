export function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

type EmailLayoutArgs = {
  bodyHtml: string
  cta?: {
    href: string
    label: string
  }
  footnote?: string
  preheader: string
  title: string
}

const fontLink =
  'https://fonts.googleapis.com/css2?family=Instrument+Sans:wght@500&family=Inter:wght@400;500&family=Italiana&display=swap'

const serif = "'Italiana', Georgia, 'Times New Roman', serif"
const sans = "'Inter', Arial, Helvetica, sans-serif"
const control = "'Instrument Sans', Arial, Helvetica, sans-serif"

export function renderEmail({
  bodyHtml,
  cta,
  footnote,
  preheader,
  title,
}: EmailLayoutArgs): string {
  const button = cta
    ? `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:28px 0 8px;">
        <tr>
          <td bgcolor="#482d10" style="border-radius:999px;background:#482d10;">
            <a href="${escapeHtml(cta.href)}" style="display:inline-block;padding:14px 28px;font-family:${control};font-size:16px;font-weight:500;line-height:24px;color:#ffffff;text-decoration:none;border-radius:999px;">${escapeHtml(cta.label)}</a>
          </td>
        </tr>
      </table>`
    : ''

  const note = footnote
    ? `<p style="margin:24px 0 0;font-family:${sans};font-size:13px;line-height:20px;color:#70665c;">${footnote}</p>`
    : ''

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <link rel="stylesheet" href="${fontLink}" />
    <title>${escapeHtml(title)}</title>
  </head>
  <body style="margin:0;padding:0;background:#f8f6f2;">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(preheader)}</div>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f8f6f2;">
      <tr>
        <td align="center" style="padding:32px 16px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;background:#ffffff;">
            <tr>
              <td align="center" bgcolor="#482d10" style="background:#482d10;padding:32px 32px 28px;">
                <p style="margin:0;font-family:${serif};font-size:28px;line-height:32px;letter-spacing:0.18em;color:#f8f6f2;">ELLA’FÉ</p>
                <p style="margin:10px 0 0;font-family:${sans};font-size:11px;line-height:16px;letter-spacing:0.22em;text-transform:uppercase;color:#c4b7a8;">Elevating every detail</p>
              </td>
            </tr>
            <tr>
              <td style="padding:40px 32px 36px;background:#ffffff;">
                <h1 style="margin:0 0 16px;font-family:${serif};font-size:32px;line-height:38px;font-weight:400;color:#241e18;">${escapeHtml(title)}</h1>
                <div style="font-family:${sans};font-size:16px;line-height:26px;color:#241e18;">
                  ${bodyHtml}
                </div>
                ${button}
                ${note}
              </td>
            </tr>
            <tr>
              <td align="center" bgcolor="#ede7df" style="background:#ede7df;padding:20px 32px;">
                <p style="margin:0;font-family:${sans};font-size:12px;line-height:18px;letter-spacing:0.08em;text-transform:uppercase;color:#70665c;">Ella’Fé · Luxury hooks and storage</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`
}
