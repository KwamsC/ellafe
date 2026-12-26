// @vitest-environment jsdom
import { FormBlock } from '@/blocks/Form/Component'
import { Reveal } from '@/components/Reveal'
import type { Product } from '@/payload-types'
import { getProductImage } from '@/utilities/productMedia'
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import React from 'react'
import { renderToString } from 'react-dom/server'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('next/navigation', () => ({ useRouter: () => ({ push: vi.fn() }) }))

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

describe('Reveal', () => {
  it('shows server-rendered content to visitors who prefer reduced motion', async () => {
    vi.stubGlobal('matchMedia', () => ({ addEventListener: vi.fn(), matches: true }))
    const element = <Reveal>Hello</Reveal>
    const container = document.body.appendChild(document.createElement('div'))
    container.innerHTML = renderToString(element)
    expect((container.firstChild as HTMLElement).style.opacity).toBe('0')

    render(element, { container, hydrate: true })

    await waitFor(() => expect((container.firstChild as HTMLElement).style.opacity).toBe('1'))
  })
})

describe('form checkboxes', () => {
  it('blocks an unticked required box, then sends Yes and No', async () => {
    vi.stubGlobal('ResizeObserver', class { disconnect() {} observe() {} unobserve() {} })
    const fetch = vi.fn(async (_url: string, _init: RequestInit) => Response.json({}))
    vi.stubGlobal('fetch', fetch)
    const checkbox = { blockType: 'checkbox', defaultValue: false, required: false }
    const form = {
      id: 1,
      confirmationType: 'redirect',
      fields: [
        { ...checkbox, label: 'News', name: 'news' },
        { ...checkbox, label: 'Terms', name: 'terms', required: true },
      ],
      submitButtonLabel: 'Send',
    }
    render(<FormBlock enableIntro={false} form={form as never} />)

    fireEvent.click(screen.getByText('Send'))
    await screen.findByText('This field is required')
    expect(fetch).not.toHaveBeenCalled()

    fireEvent.click(screen.getByLabelText(/Terms/))
    fireEvent.click(screen.getByText('Send'))
    await waitFor(() => expect(fetch).toHaveBeenCalled())
    expect(JSON.parse(fetch.mock.calls[0][1].body as string).submissionData).toEqual([
      { field: 'news', value: 'No' },
      { field: 'terms', value: 'Yes' },
    ])
  })
})

describe('getProductImage', () => {
  it('skips a gallery image whose photo was deleted', () => {
    const photo = { id: 2, url: '/photo.webp' }
    const product = { gallery: [{ image: null }, { image: photo }] } as unknown as Product

    expect(getProductImage(product)).toBe(photo)
  })
})
