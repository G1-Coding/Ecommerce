import React, { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { FcSearch } from "react-icons/fc";

export default function SubNavbar() {
  const [keyWord, setKeyWord] = useState("")
  const navigate = useNavigate()
  const handleSearch = (e) => {
  const value = e.target.value
  setKeyWord(value)
  }
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      if (keyWord.trim() !== "") {
        navigate("/search", { state: keyWord })
      }
    }
  }

  return (
    <div className='bg-[#007f73] text-white px-4 py-3 relative z-30'>
      <div className='flex flex-col lg:flex-row lg:items-center lg:justify-center gap-10 lg:gap-20 text-lg font-semibold'>
        <div className='flex gap-5 lg:gap-6 text-md lg:text-xl font-semibold justify-center lg:justify-start'>
          <NavLink className={({ isActive }) => isActive ? 'text-yellow-500 underline' : 'hover:text-yellow-300'} to={"/man"}>Men</NavLink>
          <NavLink className={({ isActive }) => isActive ? 'text-yellow-500 underline' : 'hover:text-yellow-300'} to={"/woman"}>Women</NavLink>
          <NavLink className={({ isActive }) => isActive ? 'text-yellow-500 underline' : 'hover:text-yellow-300'} to={"/bag"}>Bags</NavLink>
          <NavLink className={({ isActive }) => isActive ? 'text-yellow-500 underline' : 'hover:text-yellow-300'} to={"/shoes"}>Shoes</NavLink>
          <NavLink className={({ isActive }) => isActive ? 'text-yellow-500 underline' : 'hover:text-yellow-300'} to={"/hats"}>Accessories</NavLink>
        </div>
        <div className='flex justify-center lg:justify-end'>
          <div className='relative w-full max-w-[250px] lg:max-w-xs'>
            <FcSearch className='absolute left-3 top-1/2 -translate-y-1/2 text-[20px]' />
            <input className='w-full border border-white text-white ps-8 py-[3px] rounded-lg outline-0 bg-transparent'
              type="search"
              placeholder='Search...'
              value={keyWord}
              onChange={handleSearch}
              onKeyDown={handleKeyDown}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
