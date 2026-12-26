import type { CheckboxField } from '@payloadcms/plugin-form-builder/types'
import type { FieldErrorsImpl } from 'react-hook-form'

import { Controller, useFormContext } from 'react-hook-form'

import { Checkbox as CheckboxUi } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import React from 'react'

import { Error } from '../Error'
import { Width } from '../Width'

export const Checkbox: React.FC<
  CheckboxField & {
    errors: Partial<FieldErrorsImpl>
  }
> = ({ name, defaultValue, errors, label, required, width }) => {
  const { control } = useFormContext()

  return (
    <Width width={width}>
      <div className="flex items-center gap-2">
        <Controller
          control={control}
          defaultValue={Boolean(defaultValue)}
          name={name}
          render={({ field: { onChange, value, ...field } }) => (
            <CheckboxUi
              {...field}
              aria-invalid={Boolean(errors[name])}
              checked={value}
              id={name}
              onCheckedChange={onChange}
            />
          )}
          rules={{ required }}
        />
        <Label htmlFor={name}>
          {required && (
            <span className="required">
              * <span className="sr-only">(required)</span>
            </span>
          )}
          {label}
        </Label>
      </div>
      {errors[name] && <Error name={name} />}
    </Width>
  )
}
