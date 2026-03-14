import React from 'react'

function Navbar() {
  return (
    <div className='flex justify-between items-center px-12 p-4 text-sm font-bold'>
      <div>
        <h1 className='text-gray-700 font-bold text-xl px-1 hover:cursor-pointer'> KingsLuxCars</h1>
      </div>

      <div className='hidden lg:inline'>
        <ul className='flex justify-center hover:cursor-pointer'>
          <li className="py-1 px-3 hover:rounded hover:bg-black/10">Model X</li>
          <li className="py-1 px-3 hover:rounded hover:bg-black/10">Electric Cars </li>
          <li className="py-1 px-3 hover:rounded hover:bg-black/10">Fast Cars</li>
          <li className="py-1 px-3 hover:rounded hover:bg-black/10">Model X</li>
          <li className="py-1 px-3 hover:rounded hover:bg-black/10">Solar Roof</li>
          <li className="py-1 px-3 hover:rounded hover:bg-black/10">Solar Panel</li>
        </ul>
      </div>

      <div className='hidden lg:inline'>
        <ul className='flex justify-center hover:cursor-pointer'>
          <li className="py-1 px-3 hover:rounded hover:bg-black/10">Shop</li>
          <li className="py-1 px-3 hover:rounded hover:bg-black/10">Account</li>
          <li className="py-1 px-3 hover:rounded hover:bg-black/10">Menu</li>
        </ul>
      </div>
      <div className='lg:hidden'>
          <button className='inline-flex items-center rounded-md py-2 px-4 text-sm font-medium bg-black/10 shadow-sm hover:cursor-pointer'>Menu</button>
      </div>
    </div>
  )
}

export default Navbar
