import React from 'react'
import { FieldProps } from '../interfaces/FieldProps'

const TextInput = ({ label, value, onChange }: FieldProps) => { //LSP
  return (
    <div>
      <label>{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export default TextInput
