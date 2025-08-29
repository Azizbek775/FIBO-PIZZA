import React from 'react'
import { useStore } from '../../../context/StoreContext'

const ProductCard = ({product}) => {
  const { addToCart, toggleFavorite, isFavorite } = useStore()

  const favorite = isFavorite(product.id)

  return (
    <div key={product.id} className="w-[256px] h-[468px] flex flex-col">
      <div className="relative">
        <img src={product.image} alt="pizza" className="w-full h-auto" />
        <button onClick={() => toggleFavorite(product.id)} aria-label="favorite" className={`absolute top-2 right-2 w-9 h-9 rounded-full flex items-center justify-center ${favorite ? 'bg-red-500 text-white' : 'bg-white text-gray-500'} shadow`}>
          {favorite ? '❤' : '♡'}
        </button>
      </div>
      <h3 className="text-gray-500 font-extrabold text-2xl leading-7 mt-3">{product.name}</h3>
      <p className="text-gray-400 font-medium text-[13px] leading-[19px] mt-2 flex-1">
        {product.description}
      </p>
      <div className="flex items-center gap-7 mt-4">
        <h3 className="font-bold text-2xl leading-[19px]">{product.price}</h3>
        <button onClick={() => addToCart(product)} className="w-32 h-9 bg-yellow-300 text-white rounded-[8px] font-bold text-[13px]">
          В корзину
        </button>
      </div>
    </div>
  )
}

export default ProductCard