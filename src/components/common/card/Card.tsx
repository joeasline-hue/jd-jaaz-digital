
import type { HTMLAttributes, ReactNode } from 'react'
import './card.css'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
}

const Card = ({
  children,
  className = '',
  ...props
}: CardProps) => {
  return (
    <div
      className={`common-card ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card
