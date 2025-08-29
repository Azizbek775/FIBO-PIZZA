import React from 'react'
import { useStore } from '../context/StoreContext'

const Cart = () => {
  const { cartItems, incrementQuantity, decrementQuantity, removeFromCart, clearCart } = useStore()

  const parsePrice = (priceStr) => {
    // expects formats like 'от 600 ₽' or '600 ₽'
    const digits = String(priceStr).replace(/[^0-9]/g, '')
    const val = parseInt(digits || '0', 10)
    return isNaN(val) ? 0 : val
  }

  const total = cartItems.reduce((sum, item) => sum + parsePrice(item.price) * (item.quantity || 1), 0)

  if (!cartItems.length) {
    return (
      <section className="container py-8">
        <h2 className="text-2xl font-bold">Корзина пуста</h2>
        <p className="text-gray-500 mt-2">Добавьте товары из каталога</p>
      </section>
    )
  }

  return (
    <section className="container py-8">
      <h2 className="text-2xl font-bold mb-6">Ваша корзина</h2>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="flex items-center gap-4 p-4 border rounded-lg">
              <img src={item.image} alt={item.name} className="w-16 h-16 object-contain" />
              <div className="flex-1">
                <h3 className="font-semibold">{item.name}</h3>
                <p className="text-gray-500 text-sm">{item.price}</p>
              </div>
              <div className="flex items-center gap-2">
                <button className="w-8 h-8 border rounded" onClick={() => decrementQuantity(item.id)}>-</button>
                <span className="w-8 text-center">{item.quantity || 1}</span>
                <button className="w-8 h-8 border rounded" onClick={() => incrementQuantity(item.id)}>+</button>
              </div>
              <button className="ml-4 text-red-500" onClick={() => removeFromCart(item.id)}>Удалить</button>
            </div>
          ))}
        </div>
        <aside className="border rounded-lg p-4 h-fit">
          <div className="flex justify-between font-semibold text-lg">
            <span>Итого</span>
            <span>{total} ₽</span>
          </div>
          <button onClick={clearCart} className="w-full mt-4 bg-gray-200 rounded-lg h-10 font-semibold">Очистить</button>
          <button className="w-full mt-2 bg-yellow-300 text-white rounded-lg h-10 font-semibold">Оформить заказ</button>
        </aside>
      </div>
    </section>
  )
}

export default Cart
