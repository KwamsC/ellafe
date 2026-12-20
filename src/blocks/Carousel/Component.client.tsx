'use client'
import type { Product } from '@/payload-types'

import { ProductGridItem } from '@/components/ProductGridItem'
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel'
import React from 'react'

export const CarouselClient: React.FC<{ products: Product[] }> = ({ products }) => {
  if (!products?.length) return null

  return (
    <div className="container">
      <Carousel className="w-full" opts={{ align: 'start', loop: products.length > 2 }}>
        <CarouselContent>
          {products.map((product) => (
            <CarouselItem className="basis-[80%] sm:basis-1/2 lg:basis-1/3" key={product.id}>
              <ProductGridItem product={product} />
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  )
}
