import type { ReactNode } from 'react'

type FormFieldProps = {
  label: string
  children: ReactNode
  icon?: ReactNode
  hint?: string
  className?: string
}

export function FormField({ label, children, icon, hint, className = '' }: FormFieldProps) {
  return (
    <label className={`ui-form-field ${className}`}>
      <span className="ui-form-label">{label}</span>
      <span className="ui-input-shell">{icon}{children}</span>
      {hint && <small className="ui-form-hint">{hint}</small>}
    </label>
  )
}
