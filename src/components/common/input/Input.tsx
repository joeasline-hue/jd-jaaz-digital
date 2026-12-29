
import type { InputHTMLAttributes } from 'react'
import './Input.css'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

const Input = ({
  label,
  error,
  className = '',
  id,
  ...props
}: InputProps) => {
  return (
    <div className="common-input-wrapper">
      {label && (
        <label className="common-input-label" htmlFor={id}>
          {label}
        </label>
      )}

      <input
        id={id}
        className={`common-input ${error ? 'common-input-error' : ''} ${className}`}
        {...props}
      />

      {error && (
        <span className="common-input-error-text">
          {error}
        </span>
      )}
    </div>
  )
}

export default Input
