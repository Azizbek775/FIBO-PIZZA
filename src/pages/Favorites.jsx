import React, { useMemo } from 'react'
import { useStore } from '../context/StoreContext'
import { pizzaData } from '../assets/data'

const Favorites = () => {
  const { favoriteIds, addToCart, toggleFavorite, isFavorite } = useStore()

  const allProducts = useMemo(() => {
    // In absence of a unified dataset, use pizzaData as demo source
    return pizzaData
  }, [])

  const favorites = allProducts.filter((p) => favoriteIds.includes(p.id))

  if (!favorites.length) {
    return (
      <section className="container py-8">
        <h2 className="text-2xl font-bold">Избранное пусто</h2>
        <p className="text-gray-500 mt-2">Добавьте товары в избранное</p>
      </section>
    )
  }

  return (
    <section className="container py-8">
      <h2 className="text-2xl font-bold mb-6">Избранное</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {favorites.map((product) => (
          <div key={product.id} className="border rounded-lg p-3">
            <img src={product.image} alt={product.name} className="w-full h-auto" />
            <h3 className="font-semibold mt-2">{product.name}</h3>
            <p className="text-sm text-gray-500">{product.price}</p>
            <div className="flex items-center gap-2 mt-3">
              <button className="flex-1 bg-yellow-300 text-white h-9 rounded" onClick={() => addToCart(product)}>В корзину</button>
              <button className="w-9 h-9 rounded bg-gray-100" onClick={() => toggleFavorite(product.id)}>{isFavorite(product.id) ? '❤' : '♡'}</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Favorites


