import React from 'react'
import { Clickable } from '../interfaces/Clickable';

type ButtonProps = {    
  label: string;
} & Clickable // ISP

const Button = ({ label, onClick }: ButtonProps) => {  // SRP
  return (
    <div>
      <button type="button" onClick={onClick}>
        {label}
      </button>
    </div>
  )
}

export default Button
