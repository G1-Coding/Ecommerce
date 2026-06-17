import React, { useEffect, useState } from 'react'
import { manData } from '../api/fetchapi'
import { discount } from '../components/method'
import { NavLink } from 'react-router-dom'
import { IoMdHeart } from "react-icons/io";
import { IoMdHeartEmpty } from "react-icons/io";
import SkeletonCard from '../layout/SkeletonCard';

export default function Man() {
    const [man, setMan] = useState([])
    const [colorHeart, setColorHeart] = useState([])
    const [loading, setLoading] = useState(true)
    function clickHeart(index) {
      const nweColor = [...colorHeart]
            nweColor[index] = !nweColor[index]
            setColorHeart(nweColor)
    }
    useEffect(() =>{
        manData().then(data =>{
            setTimeout(() => {
              setMan(data)
              setLoading(false)
            },500)
        })
    },[])
    if(loading) {
      return(
        <div className='grid grid-cols-1 lg:grid-cols-4 w-[90%] m-auto gap-6 mt-10'>
          {
            [...Array(4)].map((_, index) => (
              <SkeletonCard key={index}/>
            ))
          }
        </div>
      )
    }
  return (
      <div className='grid grid-cols-2 gap-2 md:grid-cols-2 lg:grid-cols-4 lg:gap-6 w-[90%] m-auto lg:mt-10 mt-5'>
        {man.map((value, index) =>(
          <div key={value.id} className='shadow rounded-md overflow-hidden pb-3 border border-neutral-300/50 group'>
            <NavLink to={`/product/${value.id}`}>
              <img src={value.image.img} className='w-[350px] transition-transform duration-300 group-hover:scale-107' alt="" />
            </NavLink>
              <div className='flex gap-[10px] ms-2 lg:ms-3 mt-2'>
                <p className='text-lg text-rose-500 font-semibold'>US ${discount(value.price).toFixed(2)}</p>
                <p className='text-sm mt-1 text-neutral-500 line-through'>US ${value.price}</p>
              </div>
              <div className='flex justify-between mx-3 items-center'>
                <h1 className='block lg:hidden'>{value.name.substring(0, 10)}...</h1>
                <h1 className='hidden lg:block'>{value.name}</h1>
                <div>
                  {colorHeart[index] ? (<IoMdHeart className='text-2xl text-red-500 transition duration-200' onClick={() => clickHeart(index)} />) : 
                    (<IoMdHeartEmpty className='text-2xl transition duration-200' onClick={() => clickHeart(index)} />)}
                </div>
              </div>
          </div>
        ))}
      </div>
  )
}
