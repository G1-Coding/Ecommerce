import React, { useContext, useEffect, useState } from 'react'
import { data, useParams } from 'react-router-dom'
import { getWomanData } from '../api/fetchapi'
import { addToCart, discount } from '../components/method'
import GlobalMethod, { Methods } from '../hook/GlobalMethod'
import { GiClockwork } from "react-icons/gi";
import { BsCreditCard } from "react-icons/bs";
import { MdWifiCalling3 } from "react-icons/md";
function Home() {
//  ==========use UseContext==========
  const {count, add, minus} = useContext(Methods)
  return(
    <div className='flex gap-2 text-gray-700'>
      <button className='px-4 py-2 w-15 rounded-md bg-gray-300' onClick={minus}>-</button>
      <button className='px-4 py-2 w-15 rounded-md bg-gray-300'>{count}</button>
      <button className='px-4 py-2 w-15 rounded-md bg-gray-300' onClick={add}>+</button>
    </div>
  )

}

export default function WomanDetail() {
    const { id } = useParams()
    const [womanData, setWomanData] = useState(null)
    const [mainImg, setMainImg] = useState("")
    const [color, setColor] = useState("")
    const [size, setSize] = useState("")
    const colors = ['bg-black', 'bg-rose-500', 'bg-gray-500', 'bg-blue-500', 'bg-pink-500', 'bg-sky-400']
    const sizes = ['S', 'M', 'L', 'XL', 'XXL']
    
    useEffect(() =>{
        getWomanData(id).then(data => {
            setWomanData(data)
            setMainImg(data.image.img)
        })
    },[id])
    if(!womanData) return <p>Not Found</p>
    const images = [
        womanData.image.img,
        womanData.image.img1,
        womanData.image.img2,
        womanData.image.img3,
        womanData.image.img4,
    ]
  return (
    <div className='grid grid-cols-1 lg:grid-cols-2 w-[90%] m-auto mt-3'>
    
        {/* thumbnails */}
        <div className='flex gap-3'>
          <div className='flex flex-col gap-3'>
            {images.map((img, i) => (
              <img
                key={i}
                src={img}
                onClick={() => setMainImg(img)}
                className={`w-[200px] lg:w-[80px] cursor-pointer transition ${mainImg === img ? "ring-2 ring-amber-500" : ""}`}
                alt=""
              />
            ))}
            </div>
    
            <div className=''>
              <img src={mainImg} className='sm:h-[400px] lg:h-[600px] shadow-md border border-gray-500/30' />
            </div>
        </div>
    
        {/* details */}
        <div>
          <div className='flex gap-3 mt-3'>
            <div className='text-lg text-rose-500'>US ${discount(womanData.price).toFixed(2)}</div>
            <div className='text-sm text-gray-500 mt-1 line-through'>${womanData.price}</div>
          </div>
          <h1 className='text-xl mt-3'>
            Regular <span className='text-gray-500'>{womanData.name}</span>
          </h1>
          <p className='text-lg mt-3'>Select Colors</p>
          <div className='flex gap-1.5 mt-1'>
            {colors.map((value, index) =>(
                <div className={`w-10 h-10 rounded-md cursor-pointer transition hover:scale-110 ${value} 
                      ${color === value ? value === 'bg-black' ? 'ring-2 ring-green-500' : 'ring-2 ring-green-500' : ''}`}
                      key={index}
                      onClick={() => setColor(value)}
                ></div>
            ))}
          </div>
          <p className='text-lg mt-4'>Size</p>
          <div className='flex gap-1.5 text-center text-gray-700 mt-1 cursor-pointer'>
            {sizes.map((s, index) =>(
              <div key={index}
                   onClick={() => setSize(s)}
                   className={`px-3 py-1 w-15 rounded-sm transition hover:bg-gray-400 ${size === s ? 'ring-2 ring-green-500 bg-gray-300' : 'bg-gray-300'}`}

                >{s}</div>
              ))}
            </div>
            <p className='text-lg mt-4'>Quantity</p>
            <div className='mt-1'>
              <GlobalMethod>
                <Home/>
              </GlobalMethod>
            </div>
            <div className='mt-7'>
              <button className='w-[350px] lg:w-[80%] px-3 py-2 bg-black text-white font-semibold rounded-md cursor-pointer hover:bg-[#007f73] transition-all'
               onClick={() => addToCart(womanData)}>
                Add To Cart
              </button>
            </div>
            <div className='bg-gray-200 mt-7 lg:w-[80%] sm:w-full rounded-md overflow-hidden'>
            <div className='flex justify-between border-b-[1px] border-gray-500 pb-1 p-5 hover:bg-gray-300 transition-all duration-200'>
              <div>
                <div className='flex gap-2'>
                  <div>
                    <GiClockwork className='text-[28px] mt-[10px]'/>
                  </div>
                  <div className='text-lg text-neutral-600'>
                    <p>Fast Delivery</p>
                    <p className='text-sm'>From 1-3 days</p>
                  </div>
                </div>
                <div className='flex gap-2 mt-8'>
                  <div>
                    <BsCreditCard className='text-[28px] mt-[10px]'/>
                  </div>
                  <div className='text-lg text-neutral-600'>
                    <p>Easy Payment</p>
                    <p className='text-sm'>Money forms</p>
                  </div>
                </div>
              </div>
              <div className='flex gap-2'>
                <div>
                  <MdWifiCalling3 className='text-[28px] mt-[10px]'/>
                </div>
                <div className='text-lg text-neutral-600'>
                  <p>Support Hotline</p>
                  <p className='text-sm'>(+855) 011 12 134</p>
                </div>
              </div>
            </div>
            <div className='border-b-[1px] border-gray-500 text-lg text-neutral-600 pb-1 hover:bg-gray-300 transition-all duration-200'>
              <p className='ms-2 p-3'>Model info</p>
            </div>
            <div className='border-b-[1px] border-gray-500 text-lg text-neutral-600 pb-1 hover:bg-gray-300 transition-all duration-200'>
              <p className='ms-2 p-3'>Product Details</p>
            </div>
            <div className='border-b-[1px] border-gray-500 text-lg text-neutral-600 pb-1 hover:bg-gray-300 transition-all duration-200'>
              <p className='ms-2 p-3'>Size Guide</p>
            </div>
            <div className='border-b-[1px] border-gray-500 text-lg text-neutral-600 pb-1 hover:bg-gray-300 transition-all duration-200'>
              <p className='ms-2 p-3'>Online exchange Policy</p>
            </div>
          </div>
        </div>
    </div>
  )
}
