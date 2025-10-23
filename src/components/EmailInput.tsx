import React from 'react'
import { FieldProps } from '../interfaces/FieldProps'

const EmailInput = ({ label, value, onChange }: FieldProps) => { // LSP
  return (
    <div>
      <label>{label}</label>
      <input
        type="email"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export default EmailInput
