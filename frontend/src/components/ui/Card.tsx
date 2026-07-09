import { cn } from '../../utils/cn'

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('card', className)}>
      {children}
    </div>
  )
}

export function CardHeader({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('card-header', className)}>
      {children}
    </div>
  )
}

export function CardBody({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('card-body', className)}>
      {children}
    </div>
  )
}

export function CardFooter({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('card-footer', className)}>
      {children}
    </div>
  )
}