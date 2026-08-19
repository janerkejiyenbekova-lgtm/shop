import React from 'react'
import { fakestore } from '../products'
import Link from 'next/link'







const Products = () => {
  return (
   <>
   <div className="wrap">
    {fakestore.map((el)=>(
     <div className="card" key={el.id}>
    <img src={el.image} alt="" />
    <h1>{el.title}</h1>
    <h3>{el.price}$</h3>
    <h5>{el.category}</h5>
    <Link href={`/products/${el.id}`}>Read more</Link>
     </div>
    ))}
   </div>
   </> 
  )
}

export default Products