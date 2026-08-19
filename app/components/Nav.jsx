import Link from 'next/link'
import React from 'react'

const Nav = () => {
  return (
   <>
   <nav>
<Link href={'/'}>Home</Link>
<Link href={'/store'}>Store</Link>
<Link href={'/products'}>Products</Link>
<Link href={'/main'}>Cards</Link>
   </nav>
   
   </>
  )
}

export default Nav