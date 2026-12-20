import type { Product } from '@/payload-types'

import { RichText } from '@/components/RichText'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import React from 'react'

export const ProductDetails: React.FC<{ product: Product }> = ({ product }) => {
  if (!product.description) return null

  return (
    <Accordion className="w-full" collapsible defaultValue="details" type="single">
      <AccordionItem className="border-subtle" value="details">
        <AccordionTrigger className="font-sans text-sm tracking-[0.12em] text-ink uppercase hover:no-underline">
          Details
        </AccordionTrigger>
        <AccordionContent>
          <RichText data={product.description} enableGutter={false} />
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
