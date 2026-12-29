
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import './Button.css'

type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'danger'
  | 'offer'
  | 'glow'
  | 'gradient'
  | 'outline'
interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  children: ReactNode
}

const Button = ({
  variant = 'primary',
  children,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) => {
  return (
    <button
      type={type}
      className={`common-btn common-btn-${variant} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
