import React from 'react'
import { Link } from '@inertiajs/react';
function Navbar() {
  return (
    <>
   <Link href="/">Home</Link>| <Link href= "/About"> about</Link>|
   <Link href="/Contact"> contact</Link>
    </>
  )
}

export default Navbar