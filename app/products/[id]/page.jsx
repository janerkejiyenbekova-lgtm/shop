
import { fakestore } from '@/app/products'
import { notFound } from 'next/navigation'
import React from 'react'




  
const Clothes = async ({params}) => {
    const { id } = await params
  const fakestoreOne = fakestore.find((el) => el.id === id)

  if (!fakestore) {
    return notFound()
  }
  return (
   <>
   <div className="clothes">
   <img src={fakestoreOne.image} alt={fakestoreOne.title} />

   </div>
   </>
  )
}

export default Clothes