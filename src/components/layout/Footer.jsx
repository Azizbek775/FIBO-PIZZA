import React from 'react'
import Logo from '../../assets/image/logo.svg'
import Icon from '../../assets/image/icon.svg'

const Footer = () => {
  return (
    <footer className='mt-20 border-t'>
      <div className='container py-8'>
        <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
          <img src={Logo} alt="" />
          <h1 className='text-lg md:text-xl font-bold'>Остались вопросы? А мы всегда на связи:</h1>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mt-8'>
          <div className='space-y-2 font-semibold'>
            <p>Калорийность и состав</p>
            <p>Правовая информация</p>
          </div>
          <div className='md:col-span-2'>
            <div className='grid grid-cols-3 gap-3'>
              <button className='border px-4 py-2 rounded-[13px]'><img src={Icon} alt='' /></button>
              <button className='border px-4 py-2 rounded-[13px]'><img src={Icon} alt='' /></button>
              <button className='border px-4 py-2 rounded-[13px]'><img src={Icon} alt='' /></button>
              <button className='border px-4 py-2 rounded-[13px]'><img src={Icon} alt='' /></button>
              <button className='border px-4 py-2 rounded-[13px]'><img src={Icon} alt='' /></button>
              <button className='border px-4 py-2 rounded-[13px]'><img src={Icon} alt='' /></button>
            </div>
            <div className='mt-4 flex flex-col sm:flex-row gap-3'>
              <button className='border px-6 py-2 rounded-[13px] flex-1 sm:flex-none'><img src={Icon} alt='' /></button>
              <button className='border px-6 py-2 rounded-[13px] flex-1 sm:flex-none'><img src={Icon} alt='' /></button>
              <button className='border px-6 py-2 rounded-[13px] text-[16px] font-semibold'>Написать нам</button>
            </div>
          </div>
        </div>

        <div className='grid grid-cols-2 md:grid-cols-4 gap-4 text-gray-600 mt-8'>
          <p>YouTube</p>
          <p>Facebook</p>
          <p>Instagram</p>
          <p>ВКонтакте</p>
        </div>

        <div className='mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-3'>
          <p className='text-gray-600'>Москва ул. Проспект Вернадского 86В</p>
          <button className='w-full md:w-auto bg-gray-200 py-3 px-6 rounded-3xl font-semibold'>Заказать звонок</button>
          <button className='w-full md:w-auto text-2xl font-bold text-yellow-300'>8 499 391-84-49</button>
        </div>

        <p className='text-sm text-gray-500 mt-6'>YaBao Все права защищены © 2021</p>
      </div>
    </footer>
  )
}

export default Footer