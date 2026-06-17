import React, { useState } from 'react'
import { NavLink } from 'react-router-dom'
import banner from '../json/banner.png'
import man1 from '../json/man1.png'
import man2 from '../json/man2.png'
import man3 from '../json/man3.png'
import man4 from '../json/man4.png'
import w1 from '../json/w1.png'
import w2 from '../json/w2.png'
import w3 from '../json/w3.png'
import w4 from '../json/w4.png'
import mainsho1 from '../json/mainsho1.png'
import mainsho2 from '../json/mainsho2.png'
import mainsho3 from '../json/mainsho3.png'
import mainsho4 from '../json/mainsho4.png'
import mainbag1 from '../json/mainbag1.png'
import mainbag2 from '../json/mainbag2.png'
import mainbag3 from '../json/mainbag3.png'
import mainbag4 from '../json/mainbag4.png'
import { IoMdHeartEmpty } from "react-icons/io";
import { FaHeart } from "react-icons/fa";

export default function Home() {
  const [color, setColor] = useState([])
  function clickColor(index) {
    const nweColor = [...color]
    nweColor[index] = !nweColor[index]
    setColor(nweColor)
  }

  const [colorWoman, setColorWoman] = useState([])
  function clickColorWoman(index) {
    const nweColor = [...colorWoman]
    nweColor[index] = !nweColor[index]
    setColorWoman(nweColor)
  }

  const [colorshoes, setColorShoes] = useState([])
  function clickColorShoes(index) {
    const nweColor = [...colorshoes]
    nweColor[index] = !nweColor[index]
    setColorShoes(nweColor)
  }

  const [colorBag, setColorBag] = useState([])
  function clickColorBag(index) {
    const nweColor = [...colorBag]
    nweColor[index] = !nweColor[index]
    setColorBag(nweColor)
  }

  const image = [
    {
      img: man1,
      price: 16.99,
      name: "Regular Fit Striped Polo Shirt"
    },
     {
      img: man2,
      price: 22.99,
      name: "Oversized Polo Shirt With Zip"
    },
     {
      img: man3,
      price: 17.99,
      name: "Regular Polo Shirt"
    },
     {
      img: man4,
      price: 20.99,
      name: "Sport Life Polo Shirt"
    }
  ]

  const woman = [
    {
      img: w1,
      price: 16.99,
      name: "Regular Fit Striped Polo Shirt"
    },
     {
      img: w2,
      price: 22.99,
      name: "Oversized Polo Shirt With Zip"
    },
     {
      img: w3,
      price: 17.99,
      name: "Regular Polo Shirt"
    },
     {
      img: w4,
      price: 20.99,
      name: "Sport Life Polo Shirt"
    }
  ]

  const shoes = [
    {
      img: mainsho1,
      price: 16.99,
      name: "Streetwear Shoes"
    },
     {
      img: mainsho2,
      price: 22.99,
      name: "Slider Shoes"
    },
     {
      img: mainsho3,
      price: 17.99,
      name: "Unisex Slider Shoes"
    },
     {
      img: mainsho4,
      price: 20.99,
      name: "Slider Shoes"
    }
  ]

  const bags = [
    {
      img: mainbag1,
      price: 16.99,
      name: "Streetwear Shoes"
    },
     {
      img: mainbag2,
      price: 22.99,
      name: "Slider Shoes"
    },
     {
      img: mainbag3,
      price: 17.99,
      name: "Unisex Slider Shoes"
    },
     {
      img: mainbag4,
      price: 20.99,
      name: "Slider Shoes"
    }
  ]
  
  return (
    <>
      <div className='mt-5'>
        <div>
          <h1 className='lg:ms-19 lg:text-[50px] font-bold text-2xl ms-5'>Special Occasion⭐</h1>
          <p className='lg:ms-19 lg:text-2xl font-semibold lg:mb-5 text-lg ms-5 mb-3'>Discount Off 70% All Products</p>
          <img src={banner}
          className='lg:w-full w-[90%] m-auto h-[200px] lg:h-[700px]' alt="" />
        </div>
        <h1 className='lg:ms-19 lg:text-[35px] font-bold text-[22px] ms-5 lg:my-10 my-4'>Up to 80% Off – Summer’s Here!☀️</h1>
        <div className='w-[90%] m-auto mt-3 grid lg:grid-cols-4 grid-cols-2 gap-2 lg:gap-6'>
            {image.map((value, index) =>(
              <div className='shadow-md rounded-md hover:scale-103 lg:hover:scale-104 transition duration-200'>
                <NavLink to={"/man"}>
                  <img src={value.img} className='rounded-t-md' alt="" />
                </NavLink>
                <div className='flex justify-between'>
                  <p className='text-rose-500 ms-3 text-lg mt-2'>US ${value.price}</p>
                  <div className='mt-2 mr-3'>
                    {color[index] ? (<FaHeart className='text-2xl transition duration-200' onClick={() => clickColor(index)} />):
                    (<IoMdHeartEmpty className='text-2xl' onClick={() => clickColor(index)} />)}
                  </div>
                </div>
                <p className='ms-3 text-md mb-3'>
                  <span className='block lg:hidden'>{value.name.substring(0, 17)}...</span>
                  <span className='hidden lg:block'>{value.name}</span>
                </p>
              </div>
            ))}
        </div>
        <h1 className='lg:ms-19 lg:text-[35px] font-bold text-2xl ms-5 lg:my-10 my-4'>
          🔥 New Arrivals 🔥
        </h1>
        <div className='w-[90%] m-auto mt-3 grid lg:grid-cols-4 grid-cols-2 gap-2 lg:gap-6 lg:mt-6'>
            {woman.map((value, index) =>(
              <div className='shadow-md rounded-md overflow-hidden hover:scale-103 lg:hover:scale-104 transition duration-200'>
                <NavLink to={"/woman"}>
                  <img src={value.img} alt="" />
                </NavLink>
                <div className='flex justify-between'>
                  <p className='text-rose-500 ms-3 text-lg mt-2'>US ${value.price}</p>
                  <div className='mt-2 mr-3'>
                    {colorWoman[index] ? (<FaHeart className='text-2xl text-black transition duration-200' onClick={() => clickColorWoman(index)} />):
                    (<IoMdHeartEmpty className='text-2xl' onClick={() => clickColorWoman(index)} />)}
                  </div>
                </div>
                <p className='ms-3 text-md mb-3'>
                  <span className='block lg:hidden'>{value.name.substring(0, 17)}...</span>
                  <span className='hidden lg:block'>{value.name}</span>
                </p>
              </div>
            ))}
        </div>
        <h1 className='lg:ms-19 lg:text-[35px] font-bold text-2xl ms-5 lg:my-10 my-4'>
          New Shoes, Every Day Vibes 👟
        </h1>
        <div className='w-[90%] m-auto mt-3 grid lg:grid-cols-4 grid-cols-2 gap-2 lg:gap-6 lg:mt-6'>
            {shoes.map((value, index) =>(
              <div className='shadow-md rounded-md overflow-hidden hover:scale-103 lg:hover:scale-104 transition duration-200 border border-neutral-400/30'>
                <NavLink to={"/shoes"}>
                  <img src={value.img} alt="" />
                </NavLink>
                <div className='flex justify-between'>
                  <p className='text-rose-500 ms-3 text-lg mt-2'>US ${value.price}</p>
                  <div className='mt-2 mr-3'>
                    {colorshoes[index] ? (<FaHeart className='text-2xl text-black transition duration-200' onClick={() => clickColorShoes(index)} />):
                    (<IoMdHeartEmpty className='text-2xl' onClick={() => clickColorShoes(index)} />)}
                  </div>
                </div>
                <p className='ms-3 text-md mb-3'>
                  <span className='block lg:hidden'>{value.name.substring(0, 17)}...</span>
                  <span className='hidden lg:block'>{value.name}</span>
                </p>
              </div>
            ))}
        </div>
        <h1 className='lg:ms-19 lg:text-[35px] font-bold text-2xl ms-5 lg:my-10 my-4'>
          🔥 New Arrivals 🔥
        </h1>
        <div className='w-[90%] m-auto mt-3 grid lg:grid-cols-4 grid-cols-2 gap-2 lg:gap-6 lg:mt-6'>
            {bags.map((value, index) =>(
              <div className='shadow-md rounded-md overflow-hidden hover:scale-103 lg:hover:scale-104 transition duration-200 border border-neutral-400/30'>
                <NavLink to={"/bag"}>
                  <img src={value.img} alt="" />
                </NavLink>
                <div className='flex justify-between'>
                  <p className='text-rose-500 ms-3 text-lg mt-2'>US ${value.price}</p>
                  <div className='mt-2 mr-3'>
                    {colorBag[index] ? (<FaHeart className='text-2xl text-black transition duration-200' onClick={() => clickColorBag(index)} />):
                    (<IoMdHeartEmpty className='text-2xl' onClick={() => clickColorBag(index)} />)}
                  </div>
                </div>
                <p className='ms-3 text-md mb-3'>
                  <span className='block lg:hidden'>{value.name.substring(0, 17)}...</span>
                  <span className='hidden lg:block'>{value.name}</span>
                </p>
              </div>
            ))}
        </div>
      </div>
    </>
  )
}