import { Grid } from '@/components/Grid'
import React from 'react'

export default function Loading() {
  return (
    <Grid className="grid-cols-1 gap-10 sm:grid-cols-2 xl:grid-cols-3">
      {Array(6)
        .fill(0)
        .map((_, index) => {
          return <div className="aspect-4/5 animate-pulse bg-linen" key={index} />
        })}
    </Grid>
  )
}
