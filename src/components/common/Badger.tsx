import './badge.css'
interface BadgeProps {
  children: string
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'default'
}

const Badge = ({
  children,
  variant = 'default',
}: BadgeProps) => {
  return (
    <span className={`common-badge common-badge-${variant}`}>
      {children}
    </span>
  )
}

export default Badge
