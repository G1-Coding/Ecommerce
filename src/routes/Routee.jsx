import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from '../page/Home'
import About from '../page/About'
import Contact from '../page/Contact'
import Man from '../page/Man'
import Woman from '../page/Woman'
import Shoes from '../page/Shoes'
import Bag from '../page/Bag'
import ManDetail from '../page/ManDetail'
import Cart from '../page/Cart'
import SearchProduct from '../page/SearchProduct'
import WomanDetail from '../page/WomanDetail'
import ShoesDetail from '../page/ShoesDetail'
import BagDetail from '../page/BagDetail'
import Hat from '../page/Hat'
import HatDetail from '../page/HatDetail'

export default function Routee() {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/man' element={<Man/>} />
        <Route path='/woman' element={<Woman/>} />
        <Route path='/shoes' element={<Shoes/>} />
        <Route path='/bag' element={<Bag/>} />
        <Route path='/hats' element={<Hat/>} />
        <Route path='/product/:id' element={<ManDetail/>} />
        <Route path='/cart' element={<Cart/>} />
        <Route path='/search' element={<SearchProduct/>} />
        <Route path='/womandetail/:id' element={<WomanDetail/>} />
        <Route path='/shoesdetail/:id' element={<ShoesDetail/>} />
        <Route path='/bagdetail/:id' element={<BagDetail/>} />
        <Route path='/hatdetail/:id' element={<HatDetail/>} />
      </Routes>
    </div>
  )
}
