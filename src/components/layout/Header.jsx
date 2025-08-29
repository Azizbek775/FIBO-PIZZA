import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import logo from '../../assets/image/logo.svg'
import { useStore } from '../../context/StoreContext'

const Header = () => {
  const { cartCount } = useStore()
  const [open, setOpen] = useState(false)
  return (
    <header className='sticky top-0 z-20 bg-white/80 backdrop-blur'>
      <nav className='container py-3'>
        <div className='flex justify-between items-center'>
          <Link to='/' className='flex items-center gap-2'>
            <img src={logo} alt="" />
          </Link>
          <div className='hidden md:flex items-center gap-4'>
            <button className='w-[160px] h-[40px] bg-gray-200 text-[14px] font-semibold rounded-3xl text-gray-700'>Заказать звонок</button>
            <a className='text-lg md:text-2xl font-bold text-amber-300' href="#">8 499 391-52-75</a>
          </div>
          <div className='flex items-center gap-3'>
            <Link to='/favorites' className='relative px-3 py-2 rounded hover:bg-gray-100'>❤</Link>
            <Link to='/cart' className='relative bg-yellow-300 px-4 py-2 rounded text-white font-semibold'>
              Cart
              <span className='ml-2 bg-white text-yellow-500 rounded px-2 py-0.5 text-xs align-middle'>{cartCount}</span>
            </Link>
            <button className='md:hidden w-10 h-10 border rounded' onClick={() => setOpen(!open)} aria-label='menu'>☰</button>
          </div>
        </div>

        <div className='mt-4 hidden md:block'>
          <ul className="flex flex-wrap gap-4 font-semibold text-[16px]">
            <li><Link to={'/'}>Home</Link></li>
            <li><Link to={'/pizza'}>Pizza</Link></li>
            <li><Link to={'/pasta'}>Pasta</Link></li>
            <li><Link to={'/soups'}>Soups</Link></li>
            <li><Link to={'/salads'}>Salads</Link></li>
            <li><Link to={'/drinks'}>Drinks</Link></li>
            <li><Link to={'/dessert'}>Desert</Link></li>
            <li><Link to={'/antipasti'}>Antipasti</Link></li>
            <li><Link to={'/promotions'}>Promotions</Link></li>
            <li><Link to={'/contact'}>Contact</Link></li>
          </ul>
        </div>

        {open && (
          <div className='md:hidden mt-3 border rounded-lg p-3'>
            <ul className='grid gap-2 font-semibold text-[16px]'>
              <li><Link to={'/'} onClick={() => setOpen(false)}>Home</Link></li>
              <li><Link to={'/pizza'} onClick={() => setOpen(false)}>Pizza</Link></li>
              <li><Link to={'/pasta'} onClick={() => setOpen(false)}>Pasta</Link></li>
              <li><Link to={'/soups'} onClick={() => setOpen(false)}>Soups</Link></li>
              <li><Link to={'/salads'} onClick={() => setOpen(false)}>Salads</Link></li>
              <li><Link to={'/drinks'} onClick={() => setOpen(false)}>Drinks</Link></li>
              <li><Link to={'/dessert'} onClick={() => setOpen(false)}>Desert</Link></li>
              <li><Link to={'/antipasti'} onClick={() => setOpen(false)}>Antipasti</Link></li>
              <li><Link to={'/promotions'} onClick={() => setOpen(false)}>Promotions</Link></li>
              <li><Link to={'/contact'} onClick={() => setOpen(false)}>Contact</Link></li>
              <li><Link to={'/favorites'} onClick={() => setOpen(false)}>Favorites</Link></li>
              <li><Link to={'/cart'} onClick={() => setOpen(false)}>Cart ({cartCount})</Link></li>
            </ul>
          </div>
        )}

      </nav>

    </header>
  )
}

export default Header