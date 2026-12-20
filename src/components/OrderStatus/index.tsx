import { OrderStatus as StatusOptions } from '@/payload-types'
import { cn } from '@/utilities/cn'

type Props = {
  status: StatusOptions
  className?: string
}

export const OrderStatus: React.FC<Props> = ({ status, className }) => {
  return (
    <div
      className={cn(
        'w-fit font-sans text-xs tracking-[0.12em] text-muted-foreground uppercase',
        className,
        {
          'text-espresso': status === 'processing',
          'text-success': status === 'completed',
        },
      )}
    >
      {status}
    </div>
  )
}
