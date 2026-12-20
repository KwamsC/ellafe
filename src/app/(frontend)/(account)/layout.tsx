import type { ReactNode } from 'react'

export default function OrderLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-paper pt-32 pb-24">
      <div className="container">
        <div className="flex min-w-0 grow flex-col gap-12">{children}</div>
      </div>
    </div>
  )
}
