import React from 'react'
import { razer } from '../data'
import Link from 'next/link'

const Store = () => {
  return (
   <>
  <div className="wrap">
    {razer.map((el)=>(
     <div className="card" key={el._id}>
    <img src={el.image} alt="" />
    <h1>{el.name}</h1>
    <h3>{el.price}$</h3>
    <h5>{el.category}</h5>
    <Link href={`/store/${el._id}`}>Read more</Link>
     </div>
    ))}
  </div>
   </>
  )
}

export default Store