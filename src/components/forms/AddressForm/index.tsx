'use client'
import React, { useCallback, useId } from 'react'
import { useForm } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAddresses } from '@payloadcms/plugin-ecommerce/client/react'
import { defaultCountries as supportedCountries } from '@payloadcms/plugin-ecommerce/client/react'
import { Address, Config } from '@/payload-types'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

import { titles } from './constants'
import { Button } from '@/components/ui/button'
import { deepMergeSimple } from 'payload/shared'
import { FormError } from '@/components/forms/FormError'
import { FormItem } from '@/components/forms/FormItem'

type AddressFormValues = {
  title?: string | null
  firstName?: string | null
  lastName?: string | null
  company?: string | null
  addressLine1?: string | null
  addressLine2?: string | null
  city?: string | null
  state?: string | null
  postalCode?: string | null
  country?: string | null
  phone?: string | null
}

type Props = {
  addressID?: Config['db']['defaultIDType']
  initialData?: Partial<Omit<Address, 'country' | 'id' | 'updatedAt' | 'createdAt'>> & {
    country?: string
  }
  callback?: (data: Partial<Address>) => void
  /**
   * If true, the form will not submit to the API.
   */
  skipSubmission?: boolean
  idPrefix?: string
  submitLabel?: string
  showTitle?: boolean
  defaultCountry?: string
  disabled?: boolean
}

export const AddressForm: React.FC<Props> = ({
  addressID,
  initialData,
  callback,
  skipSubmission,
  idPrefix,
  submitLabel = 'Save address',
  showTitle = true,
  defaultCountry,
  disabled,
}) => {
  const generatedID = useId()
  const prefix = idPrefix || generatedID
  const fieldID = (name: string) => `${prefix}-${name}`
  const errorID = (name: string) => `${prefix}-${name}-error`

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<AddressFormValues>({
    defaultValues: {
      country: defaultCountry,
      ...initialData,
    },
  })

  const { createAddress, updateAddress } = useAddresses()

  const onSubmit = useCallback(
    async (data: AddressFormValues) => {
      const newData = deepMergeSimple(initialData || {}, data)

      if (!skipSubmission) {
        if (addressID) {
          await updateAddress(addressID, newData)
        } else {
          await createAddress(newData)
        }
      }

      if (callback) {
        callback(newData)
      }
    },
    [initialData, skipSubmission, callback, addressID, updateAddress, createAddress],
  )

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <fieldset className="flex flex-col gap-4 mb-8" disabled={disabled || isSubmitting}>
        <legend className="sr-only">Address details</legend>
        <p className="font-sans text-sm text-muted-foreground">Required fields are marked with *</p>

        {showTitle ? (
          <div className="flex flex-col md:flex-row gap-4">
            <FormItem className="md:w-36">
              <Label htmlFor={fieldID('title')}>Title</Label>

              <Select
                {...register('title')}
                onValueChange={(value) => {
                  setValue('title', value, { shouldValidate: true })
                }}
                defaultValue={initialData?.title || ''}
              >
                <SelectTrigger id={fieldID('title')}>
                  <SelectValue placeholder="Title" />
                </SelectTrigger>
                <SelectContent>
                  {titles.map((title) => (
                    <SelectItem key={title} value={title}>
                      {title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.title && <FormError id={errorID('title')} message={errors.title.message} />}
            </FormItem>
          </div>
        ) : null}

        <div className="flex flex-col md:flex-row gap-4">
          <FormItem className="grow">
            <Label htmlFor={fieldID('firstName')}>
              First name<span aria-hidden="true">*</span>
              <span className="sr-only"> required</span>
            </Label>
            <Input
              id={fieldID('firstName')}
              autoComplete="given-name"
              aria-invalid={Boolean(errors.firstName)}
              aria-describedby={errors.firstName ? errorID('firstName') : undefined}
              aria-required="true"
              {...register('firstName', { required: 'First name is required.' })}
            />
            {errors.firstName && (
              <FormError id={errorID('firstName')} message={errors.firstName.message} />
            )}
          </FormItem>

          <FormItem className="grow">
            <Label htmlFor={fieldID('lastName')}>
              Last name<span aria-hidden="true">*</span>
              <span className="sr-only"> required</span>
            </Label>
            <Input
              autoComplete="family-name"
              id={fieldID('lastName')}
              aria-invalid={Boolean(errors.lastName)}
              aria-describedby={errors.lastName ? errorID('lastName') : undefined}
              aria-required="true"
              {...register('lastName', { required: 'Last name is required.' })}
            />
            {errors.lastName && (
              <FormError id={errorID('lastName')} message={errors.lastName.message} />
            )}
          </FormItem>
        </div>

        <FormItem>
          <Label htmlFor={fieldID('company')}>Company (optional)</Label>
          <Input
            id={fieldID('company')}
            autoComplete="organization"
            {...register('company')}
          />
        </FormItem>

        <FormItem>
          <Label htmlFor={fieldID('addressLine1')}>
            Address<span aria-hidden="true">*</span>
            <span className="sr-only"> required</span>
          </Label>
          <Input
            id={fieldID('addressLine1')}
            autoComplete="address-line1"
            aria-invalid={Boolean(errors.addressLine1)}
            aria-describedby={errors.addressLine1 ? errorID('addressLine1') : undefined}
            aria-required="true"
            {...register('addressLine1', { required: 'Address is required.' })}
          />
          {errors.addressLine1 && (
            <FormError id={errorID('addressLine1')} message={errors.addressLine1.message} />
          )}
        </FormItem>

        <FormItem>
          <Label htmlFor={fieldID('addressLine2')}>Apartment, suite, etc. (optional)</Label>
          <Input
            id={fieldID('addressLine2')}
            autoComplete="address-line2"
            {...register('addressLine2')}
          />
        </FormItem>

        <div className="flex flex-col gap-4 md:flex-row">
          <FormItem className="md:w-40">
            <Label htmlFor={fieldID('postalCode')}>
              Postal code<span aria-hidden="true">*</span>
              <span className="sr-only"> required</span>
            </Label>
            <Input
              autoComplete="postal-code"
              id={fieldID('postalCode')}
              aria-invalid={Boolean(errors.postalCode)}
              aria-describedby={errors.postalCode ? errorID('postalCode') : undefined}
              aria-required="true"
              {...register('postalCode', { required: 'Postal code is required.' })}
            />
            {errors.postalCode && (
              <FormError id={errorID('postalCode')} message={errors.postalCode.message} />
            )}
          </FormItem>

          <FormItem className="grow">
            <Label htmlFor={fieldID('city')}>
              City<span aria-hidden="true">*</span>
              <span className="sr-only"> required</span>
            </Label>
            <Input
              id={fieldID('city')}
              autoComplete="address-level2"
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? errorID('city') : undefined}
              aria-required="true"
              {...register('city', { required: 'City is required.' })}
            />
            {errors.city && <FormError id={errorID('city')} message={errors.city.message} />}
          </FormItem>
        </div>

        <FormItem>
          <Label htmlFor={fieldID('state')}>Province / state (optional)</Label>
          <Input
            id={fieldID('state')}
            autoComplete="address-level1"
            {...register('state')}
          />
        </FormItem>

        <FormItem>
          <Label htmlFor={fieldID('country')}>
            Country<span aria-hidden="true">*</span>
            <span className="sr-only"> required</span>
          </Label>

          <Select
            {...register('country', {
              required: 'Country is required.',
            })}
            onValueChange={(value) => {
              setValue('country', value, { shouldValidate: true })
            }}
            required
            defaultValue={initialData?.country || defaultCountry || ''}
          >
            <SelectTrigger
              aria-describedby={errors.country ? errorID('country') : undefined}
              aria-invalid={Boolean(errors.country)}
              aria-required="true"
              className="w-full"
              id={fieldID('country')}
            >
              <SelectValue placeholder="Country" />
            </SelectTrigger>
            <SelectContent>
              {supportedCountries.map((country) => {
                const value = typeof country === 'string' ? country : country.value
                const label =
                  typeof country === 'string'
                    ? country
                    : typeof country.label === 'string'
                      ? country.label
                      : value

                return (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                )
              })}
            </SelectContent>
          </Select>
          {errors.country && <FormError id={errorID('country')} message={errors.country.message} />}
        </FormItem>

        <FormItem>
          <Label htmlFor={fieldID('phone')}>Phone (optional)</Label>
          <Input
            type="tel"
            id={fieldID('phone')}
            autoComplete="tel"
            inputMode="tel"
            {...register('phone')}
          />
        </FormItem>
      </fieldset>

      <Button disabled={disabled || isSubmitting} type="submit">
        {isSubmitting ? 'Saving…' : submitLabel}
      </Button>
    </form>
  )
}
