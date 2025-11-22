"use client"

import React from 'react'
import { usePathname, useRouter } from 'next/navigation'

const Navbar = () => {

    const pathname = usePathname();
  return (
    <div>
      Navbar
          <div>You are inside {pathname}</div> 
    </div>
  )
}

export default Navbar
