'use client'

import { AddressForm } from '@/components/forms/AddressForm'
import { AddressItem } from '@/components/addresses/AddressItem'
import { Button } from '@/components/ui/button'
import { Address } from '@/payload-types'
import { useAddresses } from '@payloadcms/plugin-ecommerce/client/react'
import React, { useState } from 'react'

type Props = {
  selectedAddress?: Partial<Address>
  setAddress: React.Dispatch<React.SetStateAction<Partial<Address> | undefined>>
  heading?: string
  description?: string
  disabled?: boolean
  idPrefix?: string
}

export const CheckoutAddresses: React.FC<Props> = ({
  selectedAddress,
  setAddress,
  heading = 'Saved addresses',
  description = 'Choose a delivery address, or add a new one.',
  disabled,
  idPrefix = 'saved-address',
}) => {
  const { addresses } = useAddresses()
  const [showForm, setShowForm] = useState(false)

  if (!addresses || addresses.length === 0) {
    return (
      <AddressForm
        callback={(address) => {
          setAddress(address)
        }}
        defaultCountry="NL"
        disabled={disabled}
        idPrefix={idPrefix}
        showTitle={false}
        submitLabel="Use this address"
      />
    )
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h3 className="font-display text-2xl leading-8 text-ink">{heading}</h3>
        <p className="mt-2 font-sans text-sm text-muted-foreground">{description}</p>
      </div>

      <fieldset className="flex flex-col gap-3" disabled={disabled}>
        <legend className="sr-only">{heading}</legend>
        {addresses.map((address) => {
          const selected = selectedAddress?.id === address.id
          const inputID = `${idPrefix}-${address.id}`

          return (
            <label
              className={`flex cursor-pointer gap-4 border p-4 transition-colors ${
                selected ? 'border-espresso bg-linen' : 'border-subtle bg-paper hover:border-bronze'
              }`}
              htmlFor={inputID}
              key={address.id}
            >
              <input
                checked={selected}
                className="mt-1 size-4 accent-espresso"
                id={inputID}
                name={idPrefix}
                onChange={() => setAddress(address)}
                type="radio"
              />
              <AddressItem address={address} hideActions />
            </label>
          )
        })}
      </fieldset>

      {showForm ? (
        <div className="border border-subtle p-4 md:p-6">
          <AddressForm
            callback={(address) => {
              setAddress(address)
              setShowForm(false)
            }}
            defaultCountry="NL"
            disabled={disabled}
            idPrefix={`${idPrefix}-new`}
            showTitle={false}
            submitLabel="Save and use this address"
          />
          <Button
            className="mt-4"
            disabled={disabled}
            onClick={() => setShowForm(false)}
            type="button"
            variant="ghost"
          >
            Cancel
          </Button>
        </div>
      ) : (
        <Button disabled={disabled} onClick={() => setShowForm(true)} type="button" variant="outline">
          Add a new address
        </Button>
      )}
    </div>
  )
}
