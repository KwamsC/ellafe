import { normalizeHref } from './normalizeHref'

// Helper function to get URL from navigation link
export const getLinkUrl = (link: any) => {
  if (
    link.type === 'reference' &&
    typeof link.reference?.value === 'object' &&
    link.reference.value.slug
  ) {
    if (link.reference?.relationTo === 'pages' && link.reference.value.slug === 'home') {
      return '/'
    }

    return `${link.reference?.relationTo !== 'pages' ? `/${link.reference?.relationTo}` : ''}/${link.reference.value.slug}`
  }
  return normalizeHref(link.url) || '/'
}
