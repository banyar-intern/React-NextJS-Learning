"use client"

import React, { useState } from 'react'
import Link from 'next/link'

export default function page() {
    const [open ,setOpen] = useState();
  return (
    <div>
        Home {open}
        <Link href="/">Back</Link>
        <input type="text" onChange={(e) => setOpen(e.target.value)} />
    </div>
  )
}
