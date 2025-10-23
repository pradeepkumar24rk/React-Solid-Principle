import React from 'react'
import { Linkable } from '../interfaces/Linkable';

type AnchorProps = Linkable & {
  label: string;
}   // ISP

const Anchor = ({ href, label }: AnchorProps) => { //SRP
  return (
    <div>
      <a href={href}>{label}</a>
    </div>
  )
}

export default Anchor
