import { razer } from '@/app/data'
import { notFound } from 'next/navigation'
import React from 'react'

const Razer = async ({ params }) => {
  const { _id } = await params
  const razerOne = razer.find((el) => el._id === _id)

  if (!razerOne) {
    return notFound()
  }

  return (
    <div className="detail-wrap">
      <div className="detail-card">
        <div className="detail-img-box">
          <img src={razerOne.image} alt={razerOne.name} />
        </div>

        <div className="detail-info">
          <span className="detail-category">{razerOne.category}</span>
          <h1 className="detail-title">{razerOne.name}</h1>
          <p className="detail-desc">{razerOne.desc}</p>

          <div className="detail-meta">
            <h2 className="detail-price">${razerOne.price}</h2>
            <span className="detail-count">In stock: {razerOne.count}</span>
          </div>

          <button className="detail-btn">Add to Cart</button>
        </div>
      </div>
    </div>
  )
}

export default Razer