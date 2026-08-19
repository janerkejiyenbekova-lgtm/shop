import React from 'react'
import Link from 'next/link'
import { product } from '../main'


const Main = () => {
  const list = product.products

  return (
  <>
  <div className="wrap">
    {list.map((el)=>(
     <div className="card" key={el._id}>
    <img src={el.image} alt="" />
    <h1>{el.name}</h1>
    <h3>{el.price}$</h3>
    <h5>{el.category}</h5>
    <p>{el.description}</p>
    <Link href={`/store/${el._id}`}>Read more</Link>
     </div>
    ))}
  </div>
  
  </>
  )
}

export default Main