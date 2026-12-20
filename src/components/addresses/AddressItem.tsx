'use client'

import React from 'react'
import type { Address } from '@/payload-types'
import { defaultCountries } from '@payloadcms/plugin-ecommerce/client/react'

const countryLabel = (value?: string) => {
  if (!value) return undefined
  const match = defaultCountries.find((country) =>
    typeof country === 'string' ? country === value : country.value === value,
  )
  if (!match) return value
  return typeof match === 'string' ? match : match.label
}

type Props = {
  address: Partial<Omit<Address, 'country'>> & { country?: string }
  actions?: React.ReactNode
  hideActions?: boolean
}

export const AddressItem: React.FC<Props> = ({ address, actions, hideActions = false }) => {
  if (!address) {
    return null
  }

  const locality = [address.postalCode, address.city, address.state].filter(Boolean).join(' ')
  const country = countryLabel(address.country)

  return (
    <div className="flex items-start gap-4">
      <address className="grow not-italic font-sans text-sm leading-6 text-ink">
        <p className="font-medium">
          {address.title && <span>{address.title} </span>}
          {address.firstName} {address.lastName}
        </p>
        {address.company ? <p>{address.company}</p> : null}
        <p>
          {address.addressLine1}
          {address.addressLine2 ? `, ${address.addressLine2}` : ''}
        </p>
        {locality ? <p>{locality}</p> : null}
        {country ? <p>{country}</p> : null}
        {address.phone ? <p>{address.phone}</p> : null}
      </address>

      {!hideActions && actions ? (
        <div className="flex shrink-0 flex-col gap-2">{actions}</div>
      ) : null}
    </div>
  )
}
