import React from 'react'
import { BsCart4 } from "react-icons/bs";

export default function About() {
  return (
    <div>
      <div className='lg:h-screen bg-pink-100/70 p-10 flex flex-col lg:flex-row gap-10 lg:gap-0 justify-evenly items-center'>
        <div className='font-semibold text-pink-500 font-serif flex flex-col'>
          <p className='text-4xl lg:text-6xl'>Top Products</p>
          <p className='text-3xl ms-2 my-3'>Recommend</p>
          <p className='text-3xl ms-2'>In Our Website</p>
          <p className='text-xl text-pink-300 font-normal ms-2 mt-3 tracking-[10px]'>Support Local Everything</p>
          <button className='px-3 py-2 bg-gray-500 text-white rounded-md w-[200px] text-sm font-normal mt-4 hover:bg-gray-700 transition-all flex gap-1 justify-center'>
            <BsCart4 className='text-lg' />
            <div>Buy Now</div>
          </button>
        </div>
        <div className='flex gap-5'>
          <div className='flex items-center'>
            <img src="https://www.shutterstock.com/image-photo/flat-lay-fashion-woman-clothing-260nw-2658621497.jpg"
            className='rounded-full w-[200px] h-[200px] lg:w-[300px] lg:h-[300px]' alt="" />
          </div>
          <div className='flex flex-col gap-5 justify-center'>
            <img src="https://www.moderngentlemanmagazine.com/wp-content/uploads/2024/07/Neutral-Tone-Ensemble-Korean-Outfit-650x782.jpg"
            className='rounded-full w-[100px] h-[100px]' alt="" />
            <img src="https://rukminim2.flixcart.com/image/480/640/xif0q/shoe/7/d/4/6-195-40-asteroid-black-original-imah7byzffjfevkg.jpeg?q=90"
            className='rounded-full w-[100px] h-[100px]' alt="" />
            <img src="https://backend.yoogiscloset.com/media/catalog/product/5/9/593197_01.jpg?quality=80&bg-color=255,255,255&fit=bounds&height=840&width=630"
            className='rounded-full w-[100px] h-[100px]' alt="" />
          </div>
        </div>
      </div>
    </div>
  )
}
