import { notFound } from 'next/navigation'
import Link from 'next/link'
import React from 'react'
import { product } from '@/app/main'


const Products = async ({ params }) => {
  const { _id } = await params
  const fakeapiOne = product.products.find((el) => el._id === _id)

  if (!fakeapiOne) {
    return notFound()
  }

  const { name, description, price, image, category, stock, isActive } = fakeapiOne

  return (
    <div className="detailWrap">
      <div className="detailCard">
        <div className="detailImg">
          <img src={image} alt={name} />
        </div>

        <div className="detailInfo">
          <span className="detailCategory">{category}</span>
          <h1>{name}</h1>
          <p className="detailDesc">{description}</p>

          <div className="detailMeta">
            <h2>{price.toLocaleString()} so'm</h2>
            <span className={`detailStock ${stock > 0 ? 'inStock' : 'outStock'}`}>
              {stock > 0 ? `Omborda: ${stock} dona` : 'Tugagan'}
            </span>
          </div>

          <button disabled={!isActive || stock === 0}>
            Savatga qo'shish
          </button>

          <Link href="/store" className="backLink">← Ortga</Link>
        </div>
      </div>
    </div>
  )
}

export default Products